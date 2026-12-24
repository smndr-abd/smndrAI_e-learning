import Link from "next/link";
import { LegalPage } from "@/lib/legal";
import { getSettings } from "@/lib/settings";

export default async function PrivacyPage() {
  const s = await getSettings();
  const name = s.business_name;

  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" showDate>
      <p>
        This page explains what personal information {name} (&quot;I&quot;, &quot;me&quot;) collects on this website, why, and what
        choices you have.
      </p>

      <h2>What I collect</h2>
      <ul>
        <li><b>Account details:</b> your name and email address. Your password is handled by the login service and I never see it.</li>
        <li><b>Learning data:</b> which course you joined, lessons you completed, and your quiz and coding-lab attempts and scores.</li>
        <li><b>Payment notes:</b> when you pay me directly, a short note such as the date or reference, so I can match the payment to you. Card and bank details are not stored on this site.</li>
        <li><b>Waitlist:</b> your email address, if you join the waitlist.</li>
        <li><b>Messages:</b> anything you send me by email or Telegram.</li>
      </ul>

      <h2>Why I use it</h2>
      <ul>
        <li>To run your account and give you access to the course.</li>
        <li>To grade quizzes, track progress and help you when you are stuck.</li>
        <li>To confirm payments and answer your questions.</li>
        <li>To tell you about the course launch, if you joined the waitlist.</li>
        <li>To keep the site secure and working.</li>
      </ul>

      <h2>Who else handles your data</h2>
      <p>I use trusted services to run the site. They process data on my behalf:</p>
      <ul>
        <li><b>Supabase</b> for the database, login and file storage.</li>
        <li><b>Vercel</b> for hosting the website.</li>
        <li><b>YouTube or Vimeo</b>, when a lesson video is shown. They have their own privacy policies, and they may set their own cookies when you play a video.</li>
      </ul>
      <p>I do not sell your personal information.</p>

      <h2>Cookies</h2>
      <p>
        This site uses only the cookies needed to keep you logged in. It does not use advertising cookies. If I add
        analytics later, I will update this page.
      </p>

      <h2>How long I keep it</h2>
      <p>
        I keep your account and learning data while your account is open. Waitlist emails are kept until you ask to be
        removed or the launch is over. You can ask me to delete your data at any time.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see the data I hold about you, correct it, or delete it, and you can ask me to stop emailing you.
        Depending on where you live, you may have more rights. Contact me using the details on the{" "}
        <Link href="/contact">Contact page</Link>.
      </p>

      <h2>Children</h2>
      <p>This site is not meant for children under 16. If you think a child has signed up, tell me and I will remove the account.</p>

      <h2>Security</h2>
      <p>
        I protect your data with access controls and encrypted connections. No system is perfectly secure, so use a unique
        password and do not share your login.
      </p>

      <h2>Changes</h2>
      <p>If I change this policy, the date at the top will change.</p>
    </LegalPage>
  );
}
