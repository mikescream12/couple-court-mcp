import { SITE_URL, SUPPORT_EMAIL } from "@/lib/config";
export const metadata = { title: "Privacy Policy · Couple Court connector" };
export default function Privacy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>Effective December 8, 2026 · Couple Court: AI Judge connector (MCP) · Contact: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
      <p>This policy covers the Couple Court MCP connector at mcp.getcouplescourt.com. The Couple Court app and website are covered by the <a href={`${SITE_URL}/privacy`}>main Couple Court privacy policy</a>.</p>
      <h2>What the connector receives</h2>
      <ul>
        <li>The text your AI assistant sends to the <code>judge_argument</code> tool: two names or nicknames, each side&apos;s story, and an optional topic and case type.</li>
        <li>Your IP address and standard request metadata, used only for rate limiting and abuse prevention in short-lived server memory and host logs.</li>
      </ul>
      <h2>What we do with it</h2>
      <ul>
        <li>The text is sent to Couple Court&apos;s verdict service (getcouplescourt.com), which uses an AI provider (OpenAI) to write the verdict. It is not used for advertising and is not sold or shared for advertising.</li>
        <li>Each verdict creates an unlisted, shareable verdict page (getcouplescourt.com/v/&lt;id&gt;) that contains the names, case title and verdict. Anyone with the link can view it. Do not submit private or sensitive information.</li>
        <li>There are no accounts, no sign-in, no cookies set by the connector, and no tracking.</li>
      </ul>
      <h2>Retention and deletion</h2>
      <p>Verdict pages are kept until deleted. Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the verdict link to request deletion. Request logs are kept briefly by our host.</p>
      <h2>Not for serious matters</h2>
      <p>Couple Court is entertainment only. It is not legal or relationship advice. Do not submit anything about abuse, safety, self-harm or real legal disputes; such requests are declined.</p>
      <p>Children: the connector is not directed to children under 13.</p>
      <p><a href="/">Back</a> · <a href="/terms">Terms</a></p>
    </>
  );
}
