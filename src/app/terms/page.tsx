import { SITE_URL, SUPPORT_EMAIL } from "@/lib/config";
export const metadata = { title: "Terms of Use · Couple Court connector" };
export default function Terms() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p>Effective December 8, 2026 · Couple Court: AI Judge connector (MCP) · Contact: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
      <h2>Entertainment only</h2>
      <p>Verdicts are AI-generated jokes. They are not legal advice, relationship advice, counseling, or a real ruling, and no one is actually &ldquo;guilty&rdquo; of anything. Don&apos;t make real decisions based on them.</p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Use it only for petty, low-stakes disagreements between consenting, real or fictional people.</li>
        <li>Don&apos;t submit unlawful, hateful, harassing, sexual, or abusive content, other people&apos;s private information, or anything involving violence or self-harm.</li>
        <li>Don&apos;t abuse or overload the service. Requests are rate limited and may be blocked.</li>
      </ul>
      <h2>Shared verdict pages</h2>
      <p>Each verdict creates an unlisted shareable page. You are responsible for what you submit and share.</p>
      <h2>No warranty</h2>
      <p>The connector is provided free and as-is, without warranties. We may change or discontinue it at any time. To the fullest extent allowed by law, Rawbales is not liable for damages from using it.</p>
      <p>App and site terms: <a href={`${SITE_URL}/terms`}>getcouplescourt.com/terms</a>. <a href="/">Back</a> · <a href="/privacy">Privacy</a></p>
    </>
  );
}
