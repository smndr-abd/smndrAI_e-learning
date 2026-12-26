import { joinWaitlist } from "@/app/waitlist/actions";

// Drop this on any page: <WaitlistForm />
export default function WaitlistForm({ compact = false }: { compact?: boolean }) {
  return (
    <form action={joinWaitlist} className="card">
      {!compact && <h3>Get notified when the course opens</h3>}
      <p className="muted">
        Leave your email and I will write to you about the course launch. No spam, and you can ask to be removed at any time.
      </p>
      {/* honeypot: hidden from people, bots fill it in */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="row" style={{ alignItems: "flex-start" }}>
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@domain.com"
          style={{ flex: 1, minWidth: 220, margin: 0 }}
        />
        <button className="btn" type="submit">Notify me</button>
      </div>
    </form>
  );
}
