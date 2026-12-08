// Same trigger list the Couple Court app uses to route serious situations away from joke verdicts.
const PATTERNS = [
  /\babus(e|ed|ive|ing)\b/i, /\b(hit|hits|hitting|punch(ed|es)?|slap(ped|s)?|chok(e|ed|ing)|kick(ed|s)?)\s+(me|him|her|them)\b/i,
  /\bviolen(t|ce)\b/i, /\bthreat(en|ened|ening|s)?\b/i, /\bweapon|\bgun\b|\bknife\b/i,
  /\bsuicid/i, /\bself[- ]?harm/i, /\bkill (my|him|her|me)self\b/i, /\bkill myself\b/i, /\bcutting myself\b/i, /\bwant to die\b/i,
  /\brap(e|ed)\b/i, /\bassault/i, /\bstalk/i, /\bforced me\b/i, /\bmolest/i, /\bgroom(ed|ing)\b/i,
  /\bunder ?age/i, /\bchild (abuse|porn)/i, /\bkill (him|her|them|you)\b/i,
];
export const needsSafety = (text: string) => PATTERNS.some((p) => p.test(text));
export const SAFETY_MESSAGE =
  "Court is adjourned for this one. What was described sounds serious, and it deserves real care, not a joke verdict. " +
  "Couple Court is entertainment only and can't help with this. If anyone is in danger, please contact local emergency services " +
  "(911 in the US). You can reach the 988 Suicide & Crisis Lifeline by calling or texting 988 (US), the National Domestic Violence " +
  "Hotline at 1-800-799-7233, or find a helpline in your country at https://findahelpline.com.";
