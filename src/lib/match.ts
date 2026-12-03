/**
 * Answer matching for THE VAULT.
 *
 * - normalize(): lowercases, strips accents, punctuation, spaces and the
 *   articles "the", "a", "an", so "The Czech Republic" == "czechrepublic".
 * - Aliases from the data file count as the same answer.
 * - Plurals: a trailing "s"/"es" on the guess is forgiven.
 * - Word forms: guesses that share a root with exactly one answer count
 *   ("swim", "swimmer" → Swimming; "ski" → Skiing; "archer" → Archery).
 * - 1-typo tolerance: guesses of 4+ letters that are one edit (insert, delete,
 *   swap or adjacent transposition) from exactly one answer are accepted.
 * - "Did you mean…?": near misses (2 edits, or a clear prefix) return
 *   suggestions instead of costing a pick (a prefix must cover 60% of the word).
 * - Burn-letter rule: once an answer is banked, its first letter is burned for
 *   the rest of the vault. Answers starting with a burned letter are refused.
 */

export interface Answer {
  name: string;
  /** Percent of players who give this answer. */
  rarity: number;
  aliases: string[];
  /** Normalized name + aliases, used for lookup. */
  keys: string[];
  /** Uppercase first letter of the canonical name (the letter that burns). */
  letter: string;
}

export type MatchResult =
  | { kind: "empty" }
  | { kind: "match"; answer: Answer; viaTypo: boolean }
  | { kind: "burned"; answer: Answer; letter: string }
  | { kind: "suggest"; suggestions: Answer[] }
  | { kind: "miss" };

const ARTICLES = /\b(the|a|an)\b/g;

export function normalize(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(ARTICLES, " ")
    .replace(/\s+/g, "");
}

/** Parse "Name | rarity % | aliases" lines into answers. */
export function parseAnswers(block: string): Answer[] {
  const answers: Answer[] = [];
  for (const raw of block.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [namePart, rarityPart = "", aliasPart = ""] = line.split("|").map((s) => s.trim());
    const rarity = Number.parseFloat(rarityPart.replace("%", ""));
    if (!namePart || !Number.isFinite(rarity)) {
      throw new Error(`Bad answer line: "${line}"`);
    }
    const aliases = aliasPart
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);
    const keys = Array.from(new Set([namePart, ...aliases].map(normalize).filter(Boolean)));
    const letter = normalize(namePart).charAt(0).toUpperCase();
    answers.push({ name: namePart, rarity, aliases, keys, letter });
  }
  return answers;
}

/** Optimal-string-alignment distance (Levenshtein + adjacent transpositions). */
export function editDistance(a: string, b: string, max = Infinity): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d: number[][] = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i++) d[i][0] = i;
  for (let j = 0; j < cols; j++) d[0][j] = j;
  for (let i = 1; i < rows; i++) {
    let rowMin = Infinity;
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, d[i - 2][j - 2] + 1);
      }
      d[i][j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

function variants(n: string): string[] {
  const out = [n];
  if (n.length > 3 && n.endsWith("es")) out.push(n.slice(0, -2));
  if (n.length > 2 && n.endsWith("s")) out.push(n.slice(0, -1));
  return out;
}

/** Endings stripped to find a word's root, longest first. */
const ENDINGS = ["ings", "ing", "ers", "er", "ists", "ist", "ics", "ies", "es", "s", "y"];
const VOWELS = new Set(["a", "e", "i", "o", "u"]);

/**
 * Rough root of a normalized answer: up to two endings are stripped, doubled
 * final consonants are undoubled and a trailing "e" is dropped, so swimming,
 * swimmer and swim all become "swim", and skating, skater and skate become
 * "skat". A root is never shorter than 3 letters.
 */
export function rootOf(word: string): string {
  let w = word;
  for (let pass = 0; pass < 2; pass++) {
    const ending = ENDINGS.find((e) => w.endsWith(e) && w.length - e.length >= 3);
    if (!ending) break;
    w = w.slice(0, -ending.length);
    const last = w[w.length - 1];
    if (w.length > 3 && last === w[w.length - 2] && !VOWELS.has(last)) w = w.slice(0, -1);
  }
  if (w.length > 3 && w.endsWith("e")) w = w.slice(0, -1);
  return w;
}

function bestDistance(guess: string, answer: Answer, max: number): number {
  let best = max + 1;
  for (const key of answer.keys) {
    if (key.length < 4) continue; // short keys (postal codes, "pug") must be exact
    const d = editDistance(guess, key, max);
    if (d < best) best = d;
  }
  return best;
}

function resolve(answer: Answer, burned: ReadonlySet<string>, viaTypo: boolean): MatchResult {
  if (burned.has(answer.letter)) return { kind: "burned", answer, letter: answer.letter };
  return { kind: "match", answer, viaTypo };
}

export function matchAnswer(
  input: string,
  answers: readonly Answer[],
  burned: ReadonlySet<string> = new Set(),
): MatchResult {
  const n = normalize(input);
  if (!n) return { kind: "empty" };

  // 1. Exact (including aliases and forgiven plurals).
  for (const v of variants(n)) {
    const hit = answers.find((a) => a.keys.includes(v));
    if (hit) return resolve(hit, burned, false);
  }

  // 2. Same root word ("swim" → Swimming) — accepted only when it points at exactly one answer.
  if (n.length >= 3) {
    const root = rootOf(n);
    const same = answers.filter((a) => a.keys.some((k) => k.length >= 3 && rootOf(k) === root));
    if (same.length === 1) return resolve(same[0], burned, false);
    if (same.length > 1) {
      return { kind: "suggest", suggestions: same.sort((a, b) => b.rarity - a.rarity).slice(0, 3) };
    }
  }

  // 3. One typo — accepted only when it points at exactly one answer.
  if (n.length >= 4) {
    const close = answers.filter((a) => bestDistance(n, a, 1) <= 1);
    if (close.length === 1) return resolve(close[0], burned, true);
    if (close.length > 1) {
      return { kind: "suggest", suggestions: close.sort((a, b) => b.rarity - a.rarity).slice(0, 3) };
    }
  }

  // 4. Near misses — "Did you mean…?"
  const scored: { answer: Answer; score: number }[] = [];
  for (const a of answers) {
    let score = Infinity;
    if (n.length >= 5) {
      const d = bestDistance(n, a, 2);
      if (d <= 2) score = d;
    }
    // Prefix only when most of the word is typed, so suggestions can't be fished for.
    if (
      n.length >= 4 &&
      a.keys.some((k) => k.length > n.length && k.startsWith(n) && n.length >= k.length * 0.6)
    ) {
      score = Math.min(score, 2.5);
    }
    if (score !== Infinity) scored.push({ answer: a, score });
  }
  if (scored.length > 0) {
    scored.sort((x, y) => x.score - y.score || y.answer.rarity - x.answer.rarity);
    return { kind: "suggest", suggestions: scored.slice(0, 3).map((s) => s.answer) };
  }

  return { kind: "miss" };
}
