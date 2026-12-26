import Link from "next/link";
import WaitlistForm from "./WaitlistForm";

export default function WaitlistPage({
  searchParams,
}: {
  searchParams: { joined?: string; error?: string };
}) {
  return (
    <div style={{ maxWidth: 620 }}>
      <div className="eyebrow">Early access</div>
      <h1 className="glitch" data-text="Join the waitlist">Join the waitlist</h1>

      {searchParams.joined ? (
        <>
          <div className="notice ok">You are on the list. Watch your inbox for the launch announcement.</div>
          <p className="muted">
            Meanwhile you can look at the <Link href="/">course outline</Link> or read the <Link href="/faq">FAQ</Link>.
          </p>
        </>
      ) : (
        <>
          {searchParams.error && <div className="notice error">{searchParams.error}</div>}
          <p className="muted">
            A 9-month, project-based path from Python to production AI agents. Be the first to know when new lessons and
            enrollment open.
          </p>
          <WaitlistForm compact />
          <p className="file-meta">
            We store your email only to contact you about this course. See the <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </>
      )}
    </div>
  );
}
