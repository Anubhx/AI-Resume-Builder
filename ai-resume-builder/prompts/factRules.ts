/** Shared by every prompt. A resume is a factual document, so the model may reword but never add. */
export const FACT_RULES = `
FACT RULES (these override every other instruction):
- Use only facts found in the candidate's own information.
- Never add or estimate a number, percentage, amount, team size or result. Keep the figures the candidate gave exactly as they are.
- If a bullet has no figure, describe the work clearly without one.
- Never add a job, employer, date, degree, certification, skill or tool the candidate did not mention.
- If a detail is missing or marked "Not provided", leave it out. Do not write a placeholder.
`.trim();
