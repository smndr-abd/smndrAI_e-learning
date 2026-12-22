import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteWaitlistEntry } from "@/app/admin/manage-actions";

export default async function WaitlistAdmin({
  searchParams,
}: {
  searchParams: { ok?: string; error?: string };
}) {
  await requireAdmin();
  const admin = createAdminClient();
  const { data: rows } = await admin
    .from("waitlist")
    .select("id, email, source, created_at")
    .order("created_at", { ascending: false });

  return (
    <>
      <p className="crumb"><Link href="/admin">&larr; Course manager</Link></p>
      <div className="eyebrow">Waitlist</div>
      <h1 className="glitch" data-text="Waitlist">Waitlist</h1>

      <div className="stats">
        <div className="stat"><b>{(rows ?? []).length}</b><span>People waiting</span></div>
      </div>
      <p>
        <a className="btn secondary" href="/admin/waitlist/export">Download CSV</a>
      </p>
      <p className="muted">
        Share your waitlist page: <b>/waitlist</b>. These are people who asked to hear from you, so only email them about the
        course, and include a way to opt out.
      </p>

      {searchParams.ok && <div className="notice ok">{searchParams.ok}</div>}
      {searchParams.error && <div className="notice error">{searchParams.error}</div>}

      {(rows ?? []).length === 0 ? (
        <p className="muted">Nobody has joined yet.</p>
      ) : (
        <div className="card table-wrap">
          <table className="table">
            <thead><tr><th>Email</th><th>Joined</th><th></th></tr></thead>
            <tbody>
              {(rows ?? []).map((r: any) => (
                <tr key={r.id}>
                  <td>{r.email}</td>
                  <td>{String(r.created_at).slice(0, 10)}</td>
                  <td>
                    <form action={deleteWaitlistEntry}>
                      <input type="hidden" name="id" value={r.id} />
                      <button className="btn link" type="submit">Remove</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
