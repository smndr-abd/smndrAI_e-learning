import { requireAdmin } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";

// Spreadsheet-safe cell (quotes doubled; formulas neutralized).
function cell(v: string | null | undefined) {
  let s = v ?? "";
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin.from("waitlist").select("email, source, created_at").order("created_at");

  const rows = [["Email", "Source", "Joined"].map(cell).join(",")];
  for (const r of data ?? []) {
    rows.push([r.email, r.source, String(r.created_at).slice(0, 16).replace("T", " ")].map(cell).join(","));
  }
  return new Response("\uFEFF" + rows.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="waitlist.csv"',
      "Cache-Control": "no-store",
    },
  });
}
