"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// A student says "I paid, please give me access". Nothing is unlocked here:
// the instructor checks the payment and approves it in /admin/access.
export async function requestAccess(formData: FormData) {
  const courseId = String(formData.get("courseId") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const admin = createAdminClient();
  const { data: course } = await admin
    .from("courses")
    .select("is_published, price_cents")
    .eq("id", courseId)
    .maybeSingle();
  if (!course || !course.is_published) redirect(`/courses/${slug}`);

  const { data: already } = await admin
    .from("enrollments")
    .select("course_id")
    .eq("user_id", user.id)
    .eq("course_id", courseId)
    .maybeSingle();
  if (already) redirect(`/courses/${slug}`);

  // The database allows only one pending request per student and course,
  // so a double click is harmless (the duplicate is simply ignored).
  await admin.from("access_requests").insert({ user_id: user.id, course_id: courseId, note: note || null });

  revalidatePath(`/courses/${slug}`);
  redirect(`/courses/${slug}?requested=1`);
}
