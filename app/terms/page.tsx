import Link from "next/link";
import { LegalPage } from "@/lib/legal";
import { getSettings } from "@/lib/settings";

export default async function TermsPage() {
  const s = await getSettings();
  const name = s.business_name;

  return (
    <LegalPage eyebrow="Legal" title="Terms of Use" showDate>
      <p>
        These terms apply when you use this website and the courses on it, which are run by {name} (&quot;I&quot;, &quot;me&quot;).
        By creating an account or enrolling, you agree to them.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>Give accurate information and keep your password private.</li>
        <li>An account is for one person. Do not share your login or give others access to paid material.</li>
        <li>You are responsible for what happens under your account.</li>
      </ul>

      <h2>Access and payment</h2>
      <p>
        Free courses are available once you enroll. Paid courses are unlocked after I confirm your payment, using the
        instructions shown on the course page. The price shown on the course page when you pay is the price you owe.
        Refunds are covered by the <Link href="/refunds">Refund Policy</Link>.
      </p>

      <h2>What you may do with the content</h2>
      <p>
        The lessons, videos, quizzes, files and code examples are protected by copyright and belong to me or my licensors.
        You get a personal, non-transferable licence to use them for your own learning. You may not copy, resell, publish,
        record or share them, or let others use them through your account.
      </p>

      <h2>Fair use of the site</h2>
      <ul>
        <li>Do not try to break, overload or get around the site&apos;s security or access limits.</li>
        <li>Do not collect other people&apos;s data, or scrape the content.</li>
        <li>Do not cheat on quizzes or use automated tools to answer them.</li>
        <li>Be respectful in any message you send me.</li>
      </ul>
      <p>I may suspend or close an account that breaks these rules.</p>

      <h2>No guarantees</h2>
      <p>
        The course is for education. I work hard to keep it accurate and available, but I cannot promise that it is free of
        errors, always online, or that it will lead to a job, a salary or any other result. The software and services
        mentioned in lessons belong to other companies and may change.
      </p>

      <h2>Limits of my responsibility</h2>
      <p>
        To the extent the law allows, I am not responsible for indirect or consequential losses arising from using the site.
        Nothing in these terms limits rights that the law gives you and cannot be limited.
      </p>

      <h2>Changes</h2>
      <p>
        I may update the site, the courses and these terms. The date at the top shows the latest version. If you keep using
        the site after a change, you accept the new terms.
      </p>

      {s.country && (
        <>
          <h2>Governing law</h2>
          <p>These terms are governed by the law of {s.country}.</p>
        </>
      )}

      <h2>Contact</h2>
      <p>Questions about these terms? See the <Link href="/contact">Contact page</Link>.</p>
    </LegalPage>
  );
}
