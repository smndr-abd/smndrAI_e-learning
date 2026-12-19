import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { listUsers } from "@/lib/users";
import { formatPrice } from "@/lib/format";
import { grantAccess, revokeAccess, approveRequest, rejectRequest } from "@/app/admin/manage-actions";

export default async function AccessPage({
  searchParams,
}: {
  searchParams: { ok?: string; error?: string };
}) {
  await requireAdmin();
  const admin = createAdminClient();

  const [{ data: courses }, { data: enrollments }, { data: requests }, users] = await Promise.all([
    admin.from("courses").select("id, title, price_cents, currency").order("created_at"),
    admin.from("enrollments").select("user_id, course_id, payment_ref, purchased_at").order("purchased_at", { ascending: false }),
    admin
      .from("access_requests")
      .select("id, user_id, course_id, note, created_at")
      .eq("status", "pending")
      .order("created_at"),
    listUsers(),
  ]);

  const emailOf = new Map(users.map((u) => [u.id, u.email]));
  const courseOf = new Map((courses ?? []).map((c: any) => [c.id, c]));

  return (
    <>
      <p className="crumb"><Link href="/admin">&larr; Course manager</Link></p>
      <div className="eyebrow">Manual payments</div>
      <h1 className="glitch" data-text="Access & payments">Access &amp; payments</h1>
      <p className="muted">
        Students pay you directly (bank transfer, local payment, cash). You confirm it here and unlock the course.
        There is no automatic email yet, so tell the student yourself once they have access.
      </p>

      {searchParams.ok && <div className="notice ok">{searchParams.ok}</div>}
      {searchParams.error && <div className="notice error">{searchParams.error}</div>}

      <h2>Waiting for approval</h2>
      {(requests ?? []).length === 0 ? (
        <p className="muted">No pending requests.</p>
      ) : (
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr><th>Student</th><th>Course</th><th>Their note</th><th>Asked</th><th></th></tr>
            </thead>
            <tbody>
              {(requests ?? []).map((r: any) => (
                <tr key={r.id}>
                  <td>{emailOf.get(r.user_id) ?? r.user_id.slice(0, 8)}</td>
                  <td>{courseOf.get(r.course_id)?.title ?? ""}</td>
                  <td>{r.note || <span className="muted">-</span>}</td>
                  <td>{String(r.created_at).slice(0, 10)}</td>
                  <td>
                    <div className="row">
                      <form action={approveRequest}>
                        <input type="hidden" name="id" value={r.id} />
                        <button className="btn" type="submit">Approve</button>
                      </form>
                      <form action={rejectRequest}>
                        <input type="hidden" name="id" value={r.id} />
                        <button className="btn link" type="submit">Reject</button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="muted">Approve only after you have seen the money arrive.</p>

      <h2>Grant access by email</h2>
      <form action={grantAccess} className="card">
        <label>
          // Student email (they must have signed up already)
          <input name="email" type="email" required placeholder="student@example.com" list="known-emails" autoComplete="off" />
        </label>
        <datalist id="known-emails">
          {users.map((u) => <option key={u.id} value={u.email} />)}
        </datalist>

        <label>
          // Course
          <select name="courseId" required>
            {(courses ?? []).map((c: any) => (
              <option key={c.id} value={c.id}>{c.title} ({formatPrice(c.price_cents, c.currency)})</option>
            ))}
          </select>
        </label>

        <label>
          // Payment note (shown only to you: method, date, amount)
          <input name="note" type="text" maxLength={300} placeholder="e.g. bank transfer 21 Nov, 500 000 UZS" />
        </label>

        <button className="btn" type="submit">Grant access</button>
      </form>

      <h2>Everyone with access</h2>
      {(enrollments ?? []).length === 0 ? (
        <p className="muted">Nobody is enrolled yet.</p>
      ) : (
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr><th>Student</th><th>Course</th><th>Payment note</th><th>Since</th><th></th></tr>
            </thead>
            <tbody>
              {(enrollments ?? []).map((e: any) => (
                <tr key={`${e.user_id}|${e.course_id}`}>
                  <td>
                    <Link href={`/admin/students/${e.user_id}`}>{emailOf.get(e.user_id) ?? e.user_id.slice(0, 8)}</Link>
                  </td>
                  <td>{courseOf.get(e.course_id)?.title ?? ""}</td>
                  <td>{e.payment_ref || <span className="muted">-</span>}</td>
                  <td>{String(e.purchased_at).slice(0, 10)}</td>
                  <td>
                    <form action={revokeAccess} className="row">
                      <input type="hidden" name="userId" value={e.user_id} />
                      <input type="hidden" name="courseId" value={e.course_id} />
                      <label className="check" style={{ margin: 0 }}>
                        <input name="confirm" type="checkbox" required />
                        sure
                      </label>
                      <button className="btn link" type="submit">Remove access</button>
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
