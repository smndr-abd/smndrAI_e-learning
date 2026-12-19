import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { updateCourse } from "@/app/admin/manage-actions";

export default async function EditCourse({
  params,
  searchParams,
}: {
  params: { courseId: string };
  searchParams: { ok?: string; error?: string };
}) {
  await requireAdmin();
  const admin = createAdminClient();
  const { data: course } = await admin
    .from("courses")
    .select("id, slug, title, description, price_cents, currency, is_published")
    .eq("id", params.courseId)
    .maybeSingle();
  if (!course) notFound();

  const price = course.price_cents / 100;

  return (
    <>
      <p className="crumb"><Link href="/admin">&larr; Course manager</Link></p>
      <div className="eyebrow">Course settings</div>
      <h1>{course.title}</h1>

      {searchParams.ok && <div className="notice ok">{searchParams.ok}</div>}
      {searchParams.error && <div className="notice error">{searchParams.error}</div>}

      <form action={updateCourse} className="card">
        <input type="hidden" name="id" value={course.id} />

        <label>
          // Title
          <input name="title" type="text" defaultValue={course.title} required />
        </label>

        <label>
          // Description
          <textarea name="description" rows={4} defaultValue={course.description ?? ""} />
        </label>

        <div className="row" style={{ alignItems: "flex-start" }}>
          <label style={{ flex: 1, minWidth: 180 }}>
            // Price (0 = free)
            <input name="price" type="text" inputMode="decimal" defaultValue={String(price)} required />
          </label>
          <label style={{ width: 140 }}>
            // Currency
            <input name="currency" type="text" maxLength={3} defaultValue={course.currency ?? "USD"} required style={{ textTransform: "uppercase" }} />
          </label>
        </div>
        <p className="muted">
          Type the price the way people say it, for example 49 or 500000. Use a 3-letter code such as USD, EUR, UZS or KRW.
          If the price is above 0, students see your payment instructions and a &quot;request access&quot; button instead of &quot;Enroll for free&quot;.
          If you set it to 0, anyone can enroll for free.
        </p>

        <label className="check">
          <input name="is_published" type="checkbox" defaultChecked={course.is_published} />
          Published (visible to visitors)
        </label>

        <div className="row">
          <button className="btn" type="submit">Save course</button>
          <Link className="btn secondary" href={`/courses/${course.slug}`}>View as student</Link>
        </div>
      </form>
    </>
  );
}
