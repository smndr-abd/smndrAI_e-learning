import Link from "next/link";
import { LegalPage } from "@/lib/legal";
import { getSettings, refundDays } from "@/lib/settings";

export default async function RefundsPage() {
  const s = await getSettings();
  const days = refundDays(s);

  return (
    <LegalPage eyebrow="Legal" title="Refund Policy" showDate>
      {days > 0 ? (
        <>
          <p>
            I want you to be happy with what you paid for. If the course is not right for you, you can ask for a refund
            within <b>{days} days</b> of getting access.
          </p>

          <h2>How to ask</h2>
          <ul>
            <li>Write to me using the <Link href="/contact">Contact page</Link>, from the email you signed up with.</li>
            <li>Say you would like a refund. You do not need to give a long explanation, but feedback helps me improve.</li>
          </ul>

          <h2>What happens next</h2>
          <ul>
            <li>I will confirm by message, and send the money back the same way you paid me, as soon as I can.</li>
            <li>Your access to the paid material is removed when the refund is made.</li>
          </ul>

          <h2>After {days} days</h2>
          <p>
            Payments are not refundable after this period, except where the law says otherwise. This does not affect any rights
            you have under the law where you live.
          </p>
        </>
      ) : (
        <>
          <p>
            Payments for this course are not refundable, except where the law says otherwise. Please read the course outline,
            try the free preview lessons, and ask me any questions before you pay.
          </p>
          <p>This does not affect any rights you have under the law where you live.</p>
        </>
      )}

      <h2>Problems with access</h2>
      <p>If you paid and cannot get in, or something is broken, contact me first. I will fix it or refund you.</p>
    </LegalPage>
  );
}
