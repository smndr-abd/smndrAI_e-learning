import { createAdminClient } from "@/lib/supabase/admin";

export type AppUser = { id: string; email: string };

// All registered users (id + email). Server only: needs the admin key.
export async function listUsers(): Promise<AppUser[]> {
  const admin = createAdminClient();
  const out: AppUser[] = [];
  for (let page = 1; page <= 10; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error || !data) break;
    out.push(...data.users.map((u) => ({ id: u.id, email: u.email ?? "" })));
    if (data.users.length < 1000) break;
  }
  return out;
}

export async function findUserByEmail(email: string) {
  const wanted = email.trim().toLowerCase();
  if (!wanted) return null;
  return (await listUsers()).find((u) => u.email.toLowerCase() === wanted) ?? null;
}
