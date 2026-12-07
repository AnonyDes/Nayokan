// Save-progress helpers for the multi-step application forms (W-06 / W-21).
// Client-side only for now: answers live in localStorage on this device.
// Pure so the (de)serialisation rules are unit-tested; the React hook lives in
// src/ui/components/use-saved-progress.ts.

export const PROGRESS_VERSION = 1;
const MAX_FIELDS = 60;
const MAX_VALUE = 20_000;

export interface SavedProgress {
  v: number;
  savedAt: string;
  values: Record<string, string>;
}

/** Keep only plain, non-empty string answers whose keys are not excluded. */
export function filterAnswers(
  values: Record<string, unknown>,
  exclude: readonly string[],
): Record<string, string> {
  const out: Record<string, string> = {};
  let count = 0;
  for (const [key, value] of Object.entries(values)) {
    if (count >= MAX_FIELDS) break;
    if (exclude.includes(key) || typeof value !== "string" || value === "") continue;
    out[key] = value.slice(0, MAX_VALUE);
    count++;
  }
  return out;
}

/** JSON to store, or null when there is nothing worth saving. */
export function serialiseProgress(
  values: Record<string, unknown>,
  exclude: readonly string[],
  now: Date = new Date(),
): string | null {
  const answers = filterAnswers(values, exclude);
  if (!Object.keys(answers).length) return null;
  const saved: SavedProgress = { v: PROGRESS_VERSION, savedAt: now.toISOString(), values: answers };
  return JSON.stringify(saved);
}

/** Parse stored JSON back into answers. Excluded keys (consents) are never restored. */
export function parseProgress(raw: string | null | undefined, exclude: readonly string[]): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const { v, values } = parsed as Partial<SavedProgress>;
    if (v !== PROGRESS_VERSION || !values || typeof values !== "object") return {};
    return filterAnswers(values as Record<string, unknown>, exclude);
  } catch {
    return {};
  }
}
