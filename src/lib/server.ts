import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { APP_STORE_URL, CASE_TYPES, DISCLAIMER, LIMITS, MCP_ORIGIN, SERVER_NAME, SERVER_VERSION, SITE_URL, SUPPORT_EMAIL } from "./config";
import { judgeArgument, verdictText } from "./judge";
import { checkRate } from "./ratelimit";

export function buildServer(ip: string) {
  const server = new McpServer(
    { name: SERVER_NAME, version: SERVER_VERSION, title: SERVER_NAME, websiteUrl: MCP_ORIGIN } as ConstructorParameters<typeof McpServer>[0],
    { instructions: `Couple Court: AI Judge is a comedy entertainment tool. Use judge_argument when a user wants a playful, fictional verdict on a petty, low-stakes disagreement (dishes, thermostat, who ate the leftovers). Always show the user the fault percentages, the funny sentence, the verdict link and the disclaimer. Never present results as legal or relationship advice, and do not use it for serious situations (abuse, safety, self-harm, real legal disputes).` },
  );

  server.registerTool(
    "judge_argument",
    {
      title: "Judge an argument (for fun)",
      description:
        "Hands a petty, low-stakes disagreement to Couple Court's AI judge and returns a funny, fictional verdict: fault percentages for each person, a short ruling by the TV Judge, a silly harmless sentence for each side, a peace deal, an IOU, and a shareable verdict-card link on getcouplescourt.com plus the App Store link. ENTERTAINMENT ONLY: not legal or relationship advice. Do not use for serious situations (abuse, violence, self-harm, real legal disputes); those are declined with a gentle message. Creates an unlisted, shareable verdict page. Free, no sign-in.",
      inputSchema: {
        person_a_name: z.string().min(1).max(LIMITS.name).describe("First person's name or nickname (max 30 chars)."),
        person_a_side: z.string().min(5).max(LIMITS.side).describe("First person's side of the argument, in their own words (max 800 chars)."),
        person_b_name: z.string().min(1).max(LIMITS.name).describe("Second person's name or nickname (max 30 chars)."),
        person_b_side: z.string().min(5).max(LIMITS.side).describe("Second person's side of the argument, in their own words (max 800 chars)."),
        topic: z.string().max(LIMITS.topic).optional().describe("Optional short topic, e.g. 'the thermostat' or 'who ate the leftovers'."),
        case_type: z.enum(CASE_TYPES).optional().describe("Optional relationship type: couple (default), roommate, sibling, groupchat, or fantasy."),
      },
      outputSchema: {
        status: z.enum(["verdict", "adjourned", "error"]).describe("verdict = normal result; adjourned = declined because the topic sounds serious; error = try again."),
        case_title: z.string().optional(), person_a_name: z.string().optional(), person_b_name: z.string().optional(),
        fault_percent_a: z.number().optional(), fault_percent_b: z.number().optional(), more_at_fault: z.string().optional(),
        ruling: z.array(z.string()).optional(), sentence_a: z.string().optional(), sentence_b: z.string().optional(),
        peace_deal: z.string().optional(), iou: z.string().optional(), judge: z.string().optional(),
        verdict_url: z.string().nullable().optional().describe("Shareable verdict card page."),
        message: z.string().optional(), site_url: z.string(), app_store_url: z.string(), disclaimer: z.string(),
      },
      annotations: { title: "Judge an argument (for fun)", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    },
    async (args) => {
      const rl = checkRate(ip);
      if (!rl.ok) {
        const out = { status: "error" as const, message: `${rl.reason} Try again in about ${rl.retryAfterSec}s.`, site_url: SITE_URL, app_store_url: APP_STORE_URL, disclaimer: DISCLAIMER };
        return { content: [{ type: "text" as const, text: `${out.message}\n\n${DISCLAIMER}` }], structuredContent: out, isError: true };
      }
      const r = await judgeArgument(args);
      return { content: [{ type: "text" as const, text: verdictText(r) }], structuredContent: r as unknown as Record<string, unknown>, isError: r.status === "error" };
    },
  );

  server.registerTool(
    "get_app_info",
    {
      title: "About Couple Court: AI Judge",
      description: "Returns a description of the Couple Court: AI Judge iPhone app (both sides submit an argument, an AI judge returns fault percentages, a funny sentence and a shareable verdict card), plus links to the App Store, website, privacy policy, terms and support contact. Read-only, no side effects.",
      inputSchema: {},
      outputSchema: {
        name: z.string(), tagline: z.string(), description: z.string(), app_store_url: z.string(), website_url: z.string(),
        privacy_url: z.string(), terms_url: z.string(), support_email: z.string(), connector_url: z.string(), disclaimer: z.string(),
      },
      annotations: { title: "About Couple Court: AI Judge", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    },
    async () => {
      const out = {
        name: SERVER_NAME,
        tagline: "Both sides. One AI judge. Zero mercy.",
        description: "Couple Court is a comedy app for petty disagreements. Each side tells their story, and an AI judge (like the classic TV judge) returns fault percentages, a funny harmless sentence, a peace deal and a shareable verdict card. Free to start on iPhone. Entertainment only: not legal or relationship advice.",
        app_store_url: APP_STORE_URL, website_url: SITE_URL, privacy_url: `${MCP_ORIGIN}/privacy`, terms_url: `${MCP_ORIGIN}/terms`,
        support_email: SUPPORT_EMAIL, connector_url: `${MCP_ORIGIN}/mcp`, disclaimer: DISCLAIMER,
      };
      return { content: [{ type: "text" as const, text: `${out.name}: ${out.tagline}\n${out.description}\n\nApp Store: ${out.app_store_url}\nWebsite: ${out.website_url}\nSupport: ${out.support_email}\n\n${DISCLAIMER}` }], structuredContent: out };
    },
  );
  return server;
}
