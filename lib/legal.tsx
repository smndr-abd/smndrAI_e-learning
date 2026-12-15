import { LEGAL_UPDATED } from "@/lib/settings";

// Shared page frame for About, FAQ, Terms, Privacy and Refunds.
export function LegalPage({
  eyebrow,
  title,
  showDate = false,
  children,
}: {
  eyebrow: string;
  title: string;
  showDate?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="glitch" data-text={title}>{title}</h1>
      {showDate && <p className="muted">Last updated: {LEGAL_UPDATED}</p>}
      <div className="prose">{children}</div>
    </>
  );
}
