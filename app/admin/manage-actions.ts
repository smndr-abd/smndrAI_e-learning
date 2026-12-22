"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { findUserByEmail } from "@/lib/users";
import { SETTING_FIELDS } from "@/lib/settings";

function back(path: string, kind: "ok" | "error", text: string): never {
  redirect(`${path}?${kind}=${encodeURIComponent(text)}`);
}

// ---------- Access (manual payments) ----------

export async function grantAccess(formData: FormData) {
  await requireAdmin();
  const email = String(formData.get("email") ?? "").trim();
  const courseId = String(formData.get("courseId") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 300);

  const user = await findUserByEmail(email);
  if (!user) {
    back("/admin/access", "error", `No account found for ${email || "that email"}. Ask the student to sign up on the site first.`);
  }

  const admin = createAdminClient();
  const { error } = await admin
    .from("enrollments")
    .upsert({ user_id: user.id, course_id: courseId, payment_ref: note || "granted by admin" });
  if (error) back("/admin/access", "error", error.message);

  // If this student had a pending request, mark it done.
  await admin
    .from("access_requests")
    .update({ status: "approved", resolved_at: new Date().toISOString() })
    .eq("user_id", user.id)
    .eq("course_id", courseId)
    .eq("status", "pending");

  revalidatePath("/", "layout");
  back("/admin/access", "ok", `Access granted to ${user.email}.`);
}

export async function revokeAccess(formData: FormData) {
  await requireAdmin();
  if (formData.get("confirm") !== "on") back("/admin/access", "error", "Tick the box to confirm.");
  const userId = String(formData.get("userId") ?? "");
  const courseId = String(formData.get("courseId") ?? "");

  const admin = createAdminClient();
  await admin.from("enrollments").delete().eq("user_id", userId).eq("course_id", courseId);

  revalidatePath("/", "layout");
  back("/admin/access", "ok", "Access removed. The student's progress and scores are kept.");
}

export async function approveRequest(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");

  const admin = createAdminClient();
  const { data: req } = await admin
    .from("access_requests")
    .select("id, user_id, course_id, note")
    .eq("id", id)
    .maybeSingle();
  if (!req) back("/admin/access", "error", "Request not found.");

  const { error } = await admin.from("enrollments").upsert({
    user_id: req.user_id,
    course_id: req.course_id,
    payment_ref: req.note ? `request: ${String(req.note).slice(0, 280)}` : "approved request",
  });
  if (error) back("/admin/access", "error", error.message);

  await admin
    .from("access_requests")
    .update({ status: "approved", resolved_at: new Date().toISOString() })
    .eq("id", id);

  revalidatePath("/", "layout");
  back("/admin/access", "ok", "Request approved. The student now has access.");
}

export async function rejectRequest(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const admin = createAdminClient();
  await admin
    .from("access_requests")
    .update({ status: "rejected", resolved_at: new Date().toISOString() })
    .eq("id", id);
  revalidatePath("/admin/access");
  back("/admin/access", "ok", "Request rejected.");
}

// ---------- Course name and price ----------

export async function updateCourse(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const path = `/admin/courses/${id}`;

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(String(formData.get("price") ?? "0").replace(/[\s,]/g, ""));
  const currency = String(formData.get("currency") ?? "USD").trim().toUpperCase();
  const published = formData.get("is_published") === "on";

  if (!title) back(path, "error", "The course needs a title.");
  if (!Number.isFinite(price) || price < 0 || price > 100000000) back(path, "error", "Enter a valid price (0 means free).");
  if (!/^[A-Z]{3}$/.test(currency)) back(path, "error", "Currency must be 3 letters, like USD or UZS.");

  const admin = createAdminClient();
  const { error } = await admin
    .from("courses")
    .update({ title, description, price_cents: Math.round(price * 100), currency, is_published: published })
    .eq("id", id);
  if (error) back(path, "error", error.message);

  revalidatePath("/", "layout");
  back(path, "ok", "Course saved. The live site is updated.");
}

// ---------- Site settings ----------

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const rows = SETTING_FIELDS.map((f) => {
    let value = String(formData.get(f.key) ?? "").trim().slice(0, 5000);
    if (f.key === "refund_days") {
      const n = parseInt(value, 10);
      value = String(Number.isFinite(n) ? Math.max(0, Math.min(365, n)) : 7);
    }
    return { key: f.key, value, updated_at: new Date().toISOString() };
  });

  const admin = createAdminClient();
  const { error } = await admin.from("site_settings").upsert(rows);
  if (error) back("/admin/settings", "error", error.message);

  revalidatePath("/", "layout");
  back("/admin/settings", "ok", "Settings saved.");
}

// ---------- Waitlist ----------

export async function deleteWaitlistEntry(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const admin = createAdminClient();
  await admin.from("waitlist").delete().eq("id", id);
  revalidatePath("/admin/waitlist");
  back("/admin/waitlist", "ok", "Removed from the waitlist.");
}
