import Link from "next/link";
import { LegalPage } from "@/lib/legal";
import { getSettings, telegramUrl } from "@/lib/settings";

export default async function ContactPage() {
  const s = await getSettings();
  const tg = telegramUrl(s.contact_telegram);

  return (
    <LegalPage eyebrow="Contact" title="Contact">
      <p>Questions about the course, payments or your account? Write to me.</p>

      {s.contact_email || tg ? (
        <ul>
          {s.contact_email && (
            <li>Email: <a href={`mailto:${s.contact_email}`}>{s.contact_email}</a></li>
          )}
          {tg && (
            <li>Telegram: <a href={tg} target="_blank" rel="noopener noreferrer">{s.contact_telegram}</a></li>
          )}
        </ul>
      ) : (
        <div className="notice warn">Contact details have not been added yet. (Admin: open Settings and fill them in.)</div>
      )}

      <p>I usually reply within a few days. For payment questions, include the email you signed up with.</p>
      <p className="muted">See also the <Link href="/faq">FAQ</Link>.</p>
    </LegalPage>
  );
}
