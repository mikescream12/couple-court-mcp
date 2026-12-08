import { APP_STORE_URL, DISCLAIMER, SITE_URL } from "./config";
import { needsSafety, SAFETY_MESSAGE } from "./safety";

export type JudgeInput = {
  person_a_name: string; person_a_side: string; person_b_name: string; person_b_side: string;
  topic?: string; case_type?: string;
};
export type JudgeResult =
  | { status: "verdict"; case_title: string; person_a_name: string; person_b_name: string; fault_percent_a: number; fault_percent_b: number;
      more_at_fault: string; ruling: string[]; sentence_a: string; sentence_b: string; peace_deal: string; iou: string;
      judge: string; verdict_url: string | null; site_url: string; app_store_url: string; disclaimer: string }
  | { status: "adjourned"; message: string; disclaimer: string; site_url: string; app_store_url: string }
  | { status: "error"; message: string; disclaimer: string; site_url: string; app_store_url: string };

const base = { site_url: SITE_URL, app_store_url: APP_STORE_URL, disclaimer: DISCLAIMER };
// Extra output guard for the public connector: retry if the model slips in insensitive or slur-like terms.
const BAD_OUTPUT = /\b(eskimo|gypsy|gypsies|retard\w*|spastic|tranny|fag\w*|n[i1]gg\w*|chink\w*|spic\b|kike|wetback|midget|cripple\w*|psycho(path)?s?|slut\w*|whore\w*|bitch\w*|f+u+c+k+\w*|shit\w*|asshole|dick(head)?|cunt|bastard|crazy ex|suicid\w*|kill yourself|rape\w*)\b/i;
const outputText = (v: Record<string, unknown>) => [v.caseTitle, ...(Array.isArray(v.reasoning) ? v.reasoning : []), v.sentenceA, v.sentenceB, v.peaceDeal, v.iou].join(" ");
const clean = (s: string, n: number) => s.replace(/\s+/g, " ").trim().slice(0, n);

export async function judgeArgument(inp: JudgeInput): Promise<JudgeResult> {
  const nameA = clean(inp.person_a_name, 30), nameB = clean(inp.person_b_name, 30);
  const topic = inp.topic ? clean(inp.topic, 100) : "";
  const sideA = (topic ? `(Topic: ${topic}) ` : "") + clean(inp.person_a_side, 800);
  const sideB = (topic ? `(Topic: ${topic}) ` : "") + clean(inp.person_b_side, 800);
  if (needsSafety(`${nameA} ${nameB} ${sideA} ${sideB}`)) return { status: "adjourned", message: SAFETY_MESSAGE, ...base };
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let res: Response | null = null; let v: any = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(`${SITE_URL}/api/verdict`, {
        method: "POST",
        headers: { "content-type": "application/json", "user-agent": "CoupleCourtMCP/1.0 (+https://mcp.getcouplescourt.com)" },
        body: JSON.stringify({ caseType: inp.case_type || "couple", judge: "tv", nameA, nameB, sideA, sideB, spicy: false, unfiltered: false }),
        signal: AbortSignal.timeout(18_000),
      });
      if (res.status === 429) return { status: "error", message: "The court is overbooked right now. Please try again in a few minutes.", ...base };
      if (res.status === 402) return { status: "error", message: "The court's free docket is full for now. You can keep going in the Couple Court app on the App Store.", ...base };
      v = await res.json().catch(() => null);
      if (!res.ok || !v || v.kind === "safety") break;
      if (!BAD_OUTPUT.test(outputText(v))) break;
      v = null; // regenerate
    }
    if (!res || !res.ok || !v) return { status: "error", message: "The judge stepped out for a moment. Please try again.", ...base };
    if (v.kind === "safety") return { status: "adjourned", message: SAFETY_MESSAGE, ...base };
    const a = Math.round(Number(v.faultA)), b = 100 - a;
    return {
      status: "verdict", case_title: String(v.caseTitle ?? "The Case"), person_a_name: nameA, person_b_name: nameB,
      fault_percent_a: a, fault_percent_b: b, more_at_fault: a === b ? "tie" : a > b ? nameA : nameB,
      ruling: Array.isArray(v.reasoning) ? v.reasoning.map(String) : [], sentence_a: String(v.sentenceA ?? ""), sentence_b: String(v.sentenceB ?? ""),
      peace_deal: String(v.peaceDeal ?? ""), iou: String(v.iou ?? ""), judge: "tv",
      verdict_url: v.id ? `${SITE_URL}/v/${v.id}` : null, ...base,
    };
  } catch {
    return { status: "error", message: "The judge couldn't be reached. Please try again shortly.", ...base };
  }
}

export function verdictText(r: JudgeResult): string {
  if (r.status !== "verdict") return `${r.message}\n\n${r.disclaimer}`;
  return [
    `⚖️ ${r.case_title}`,
    `Fault: ${r.person_a_name} ${r.fault_percent_a}% · ${r.person_b_name} ${r.fault_percent_b}%`,
    "",
    ...r.ruling.map((l) => `• ${l}`),
    "",
    `Sentence for ${r.person_a_name}: ${r.sentence_a}`,
    `Sentence for ${r.person_b_name}: ${r.sentence_b}`,
    `Peace deal: ${r.peace_deal}`,
    `IOU: ${r.iou}`,
    "",
    r.verdict_url ? `Shareable verdict card: ${r.verdict_url}` : "",
    `Get Couple Court: AI Judge on the App Store: ${r.app_store_url}`,
    `More: ${r.site_url}`,
    "",
    r.disclaimer,
  ].filter((l, i, arr) => l !== "" || arr[i - 1] !== "").join("\n");
}
