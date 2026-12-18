import Link from "next/link";
import { LegalPage } from "@/lib/legal";
import { getSettings } from "@/lib/settings";

export default async function AboutPage() {
  const s = await getSettings();
  const paragraphs = (s.about_text || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <LegalPage eyebrow="About" title={`About ${s.business_name}`}>
      {paragraphs.length > 0 ? (
        paragraphs.map((p, i) => <p key={i}>{p}</p>)
      ) : (
        <p className="muted">The instructor has not written an About text yet.</p>
      )}

      <h2>What is inside</h2>
      <ul>
        <li><b>Phase 1:</b> Python, async code, APIs with FastAPI, Git and the command line</li>
        <li><b>Phase 2:</b> How language models work, prompting, structured outputs and evaluation</li>
        <li><b>Phase 3:</b> Retrieval-augmented generation (RAG) and vector databases</li>
        <li><b>Phase 4:</b> Agents, the Model Context Protocol (MCP) and deploying to production</li>
      </ul>
      <p>
        Every phase has a checkpoint quiz and a coding lab. You also build three portfolio projects: a private RAG
        assistant, an agent that uses MCP tools, and a production API with automated evaluation.
      </p>

      <div className="row">
        <Link className="btn" href="/">See the course</Link>
        <Link className="btn secondary" href="/waitlist">Join the waitlist</Link>
        <Link className="btn secondary" href="/contact">Contact</Link>
      </div>
    </LegalPage>
  );
}
