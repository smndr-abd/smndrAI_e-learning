"use server";

import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function joinWaitlist(formData: FormData) {
  // Hidden "website" field: real people leave it empty, simple bots fill it in.
  if (String(formData.get("website") ?? "").trim() !== "") redirect("/waitlist?joined=1");

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    redirect(`/waitlist?error=${encodeURIComponent("Please enter a valid email address.")}`);
  }

  const admin = createAdminClient();
  const { error } = await admin.from("waitlist").insert({ email, source: "website" });

  // 23505 = already on the list. We show the same success message either way,
  // so nobody can use this form to check who is signed up.
  if (error && error.code !== "23505") {
    redirect(`/waitlist?error=${encodeURIComponent("Something went wrong. Please try again in a moment.")}`);
  }
  redirect("/waitlist?joined=1");
}
