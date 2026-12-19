import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { getSettings, SETTING_FIELDS, LEGAL_UPDATED } from "@/lib/settings";
import { saveSettings } from "@/app/admin/manage-actions";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: { ok?: string; error?: string };
}) {
  await requireAdmin();
  const settings = await getSettings();

  return (
    <>
      <p className="crumb"><Link href="/admin">&larr; Course manager</Link></p>
      <div className="eyebrow">Site settings</div>
      <h1 className="glitch" data-text="Settings">Settings</h1>
      <p className="muted">
        These texts appear on your public pages (About, Contact, Terms, Privacy, Refunds) and on paid courses.
      </p>
      <div className="notice warn">
        The Terms, Privacy and Refund pages are plain-language templates, not legal advice. Before you charge money,
        read them, adjust them to how you really work, and have them checked for your country. Last template update: {LEGAL_UPDATED}.
      </div>

      {searchParams.ok && <div className="notice ok">{searchParams.ok}</div>}
      {searchParams.error && <div className="notice error">{searchParams.error}</div>}

      <form action={saveSettings} className="card">
        {SETTING_FIELDS.map((f) => (
          <div key={f.key}>
            <label>
              // {f.label}
              {f.multiline ? (
                <textarea name={f.key} rows={5} defaultValue={settings[f.key]} />
              ) : (
                <input name={f.key} type="text" defaultValue={settings[f.key]} />
              )}
            </label>
            <p className="file-meta" style={{ marginTop: -8, marginBottom: 18 }}>{f.hint}</p>
          </div>
        ))}
        <button className="btn" type="submit">Save settings</button>
      </form>
    </>
  );
}
