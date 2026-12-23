import Link from "next/link";
import { LegalPage } from "@/lib/legal";
import { getSettings, refundDays } from "@/lib/settings";

export default async function FaqPage() {
  const s = await getSettings();
  const days = refundDays(s);

  return (
    <LegalPage eyebrow="Questions" title="FAQ">
      <h2>Who is this course for?</h2>
      <p>
        People who want to become AI engineers: students, developers and career changers. You should be comfortable
        learning to code. Phase 1 teaches the Python and web basics you need.
      </p>

      <h2>How long does it take?</h2>
      <p>About 9 months of part-time study, in four phases. You can go faster or slower, because the lessons are always available.</p>

      <h2>What do I need?</h2>
      <p>A laptop, a stable internet connection, and a free account for the tools we use. Nothing expensive is required to start.</p>

      <h2>How do I get access?</h2>
      <p>
        Free courses: log in and click &quot;Enroll for free&quot;. Paid courses: follow the payment instructions on the course
        page, then click &quot;I have paid, request access&quot;. Access is unlocked once the payment is confirmed.
      </p>

      <h2>How do the quizzes work?</h2>
      <p>
        Each phase has a checkpoint quiz and a coding lab. You pass with 80% or more. If you score 50-79% you can retry
        immediately with a small penalty, and below 50% you review the lessons and retry after a short wait. A perfect
        score always passes.
      </p>

      <h2>Can I download the materials?</h2>
      <p>Yes. Lessons can include files such as slides and PDFs. Download links are private and expire quickly, so reload the lesson if one stops working.</p>

      <h2>Is there a refund?</h2>
      <p>
        {days > 0
          ? `Yes. You can ask for a refund within ${days} days of getting access. `
          : "Refunds are not offered, except where the law requires them. "}
        Read the full <Link href="/refunds">Refund Policy</Link>.
      </p>

      <h2>Will this guarantee me a job?</h2>
      <p>
        No. Nobody can honestly promise that. The course gives you skills and portfolio projects, and what you do with
        them is up to you.
      </p>

      <h2>What happens to my data?</h2>
      <p>I keep only what is needed to run the course. See the <Link href="/privacy">Privacy Policy</Link>.</p>

      <h2>I still have a question</h2>
      <p>Write to me on the <Link href="/contact">Contact page</Link>, or <Link href="/waitlist">join the waitlist</Link> to hear about updates.</p>
    </LegalPage>
  );
}
