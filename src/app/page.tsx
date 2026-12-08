import { APP_STORE_URL, DISCLAIMER, MCP_ORIGIN, SITE_URL, SUPPORT_EMAIL } from "@/lib/config";

export default function Home() {
  const url = `${MCP_ORIGIN}/mcp`;
  return (
    <>
      <span className="pill">Free · No sign-in · Entertainment only</span>
      <h1>⚖️ Couple Court: AI Judge connector</h1>
      <p>Let your AI assistant settle petty arguments with <a href={SITE_URL}>Couple Court</a>&apos;s AI judge. Give it both sides and get fault percentages, a funny harmless sentence, a peace deal and a shareable verdict card.</p>
      <p><strong>{DISCLAIMER}</strong></p>

      <h2>Server URL</h2>
      <pre>{url}</pre>
      <p>Remote MCP server, Streamable HTTP transport, stateless, no authentication. Also available at <code>{MCP_ORIGIN}/api/mcp</code>.</p>

      <h2>Tools</h2>
      <div className="card"><strong><code>judge_argument</code></strong><br />Inputs: <code>person_a_name</code>, <code>person_a_side</code>, <code>person_b_name</code>, <code>person_b_side</code>, optional <code>topic</code> and <code>case_type</code> (couple, roommate, sibling, groupchat, fantasy).<br />Returns fault percentages, a short ruling, a sentence for each side, a peace deal, an IOU, a shareable verdict link and the App Store link. Creates an unlisted verdict page on getcouplescourt.com.</div>
      <div className="card"><strong><code>get_app_info</code></strong><br />Read-only description of the Couple Court: AI Judge iPhone app with links.</div>

      <h2>Example prompts</h2>
      <ul>
        <li>&ldquo;Ask Couple Court to judge this: Sam says Alex never loads the dishwasher. Alex says Sam re-loads it the &lsquo;right&rsquo; way afterwards.&rdquo;</li>
        <li>&ldquo;Use Couple Court for a roommate case. Maya wants the thermostat at 68, Jordan wants 74.&rdquo;</li>
        <li>&ldquo;Settle a roommate dispute with Couple Court: Ana says Leo ate her leftovers, Leo says he thought they were shared.&rdquo;</li>
        <li>&ldquo;Who&apos;s more at fault: Priya, who set the GPS route, or Arjun, who ignored it? Get a Couple Court verdict.&rdquo;</li>
      </ul>

      <h2>Add it</h2>
      <ul>
        <li><strong>Cursor / Claude / any MCP client:</strong> add a remote server with URL <code>{url}</code> (no auth).</li>
        <li><strong>Inspector check:</strong> <code>npx @modelcontextprotocol/inspector --cli {url} --method tools/list</code></li>
      </ul>

      <h2>Safety</h2>
      <p>Only for petty, low-stakes disagreements. Inputs about abuse, violence, self-harm or similar are declined with a gentle message and support resources. Requests are rate limited and length capped. Hateful or abusive content is not accepted, and no paid or unfiltered modes are exposed through this connector.</p>

      <h2>Get the app</h2>
      <p><a href={APP_STORE_URL}>Couple Court: AI Judge on the App Store</a> · <a href={SITE_URL}>getcouplescourt.com</a></p>

      <footer>
        <a href="/privacy">Privacy policy</a> · <a href="/terms">Terms</a> · Support: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> · Operated by Rawbales
      </footer>
    </>
  );
}
