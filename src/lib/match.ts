/**
 * Answer matching for THE VAULT.
 *
 * Accepted outright (no pick spent, answer banked):
 * - Exact matches after normalize(): case, accents, punctuation, spaces and
 *   the articles "the", "a", "an" are ignored ("The Czech Republic" == "czechrepublic").
 * - Aliases from the data file: shorthand ("gsd", "mtb"), nicknames and common
 *   misspellings.
 * - Plurals: a trailing "s"/"es" on the guess is forgiven.
 * - Extra category words and word order: "husky dog", "mango fruit" and
 *   "shepherd german" all count.
 * - Word forms: guesses that share a root with exactly one answer
 *   ("swim", "swimmer" → Swimming; "ski" → Skiing; "archer" → Archery).
 * - One typo on guesses of 4+ letters, when it points at exactly one answer.
 *
 * "Did you mean…?" (free, no pick spent; press Enter again to take the first):
 * - Close typos (2 edits on 5+ letters, 3 on 9+ letters).
 * - Sound-alike spellings ("chiwawa", "daschund").
 * - Part of a longer name ("retriever" → Labrador / Golden Retriever).
 * - A guess with an answer plus other words ("grapefruit pink").
 * - Most of a word typed (a prefix covering 60% of it).
 *
 * Burn-letter rule: once an answer is banked, its first letter is burned for
 * the rest of the vault. Answers starting with a burned letter are refused.
 */

export type AnswerTag = "obvious" | "fools-gold";

/** Shown instead of the normal rarity tier. Set from tags, then from real player data. */
export type AnswerLabel = "fools-gold" | "jackpot";

export interface Answer {
  name: string;
  /** Percent of players who give this answer. */
  rarity: number;
  aliases: string[];
  tags: AnswerTag[];
  /** Normalized name + aliases, used for lookup. */
  keys: string[];
  /** Words of the name and each alias (normalized, sorted) for word-level matching. */
  wordKeys: string[][];
  /** Uppercase first letter of the canonical name (the letter that burns). */
  letter: string;
  label?: AnswerLabel;
}

export type MatchResult =
  | { kind: "empty" }
  | { kind: "match"; answer: Answer; viaTypo: boolean }
  | { kind: "burned"; answer: Answer; letter: string }
  | { kind: "suggest"; suggestions: Answer[] }
  | { kind: "miss" };

const ARTICLES = new Set(["the", "a", "an"]);

/** Category words players tack on ("husky dog", "kiwi fruit") that never change the answer. */
const FILLER = new Set([
  "dog",
  "dogs",
  "breed",
  "puppy",
  "fruit",
  "fruits",
  "sport",
  "sports",
  "olympic",
  "olympics",
  "event",
  "instrument",
  "country",
  "state",
  "planet",
  "zodiac",
  "sign",
  "element",
  "team",
  "city",
  "capital",
  "river",
  "national",
  "park",
  "movie",
  "film",
  "god",
  "goddess",
  "bone",
  "language",
  "color",
  "colour",
  "game",
  "flavor",
  "flavour",
  "province",
  "territory",
  "cheese",
  "tree",
  "flower",
  "insect",
  "bug",
  "dance",
  "genre",
  "music",
  "fish",
  "bird",
  "snake",
  "shape",
  "moon",
  "constellation",
  "pasta",
  "soup",
  "sauce",
  "bread",
  "cat",
  "kitten",
  "boat",
  "ship",
  "car",
  "brand",
  "tool",
  "console",
  "airline",
  "airlines",
  "chain",
  "restaurant",
  "desert",
  "ocean",
  "island",
  "islands",
  "isle",
  "nut",
  "nuts",
]);

/** Lowercased words with accents, punctuation and articles removed. */
export function normalizeWords(input: string): string[] {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\+/g, " plus ")
    .replace(/#/g, " sharp ")
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w && !ARTICLES.has(w));
}

export function normalize(input: string): string {
  return normalizeWords(input).join("");
}

const TAGS: readonly AnswerTag[] = ["obvious", "fools-gold"];

/** Parse "Name | rarity % | aliases | tags" lines into answers. */
export function parseAnswers(block: string): Answer[] {
  const answers: Answer[] = [];
  for (const raw of block.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [namePart, rarityPart = "", aliasPart = "", tagPart = ""] = line.split("|").map((s) => s.trim());
    const rarity = Number.parseFloat(rarityPart.replace("%", ""));
    if (!namePart || !Number.isFinite(rarity)) {
      throw new Error(`Bad answer line: "${line}"`);
    }
    const aliases = aliasPart
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);
    const tags = tagPart
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => {
        if (!TAGS.includes(t as AnswerTag)) throw new Error(`Unknown tag "${t}" on "${namePart}"`);
        return t as AnswerTag;
      });
    const all = [namePart, ...aliases];
    const keys = Array.from(new Set(all.map(normalize).filter(Boolean)));
    const wordKeys = all.map((s) => normalizeWords(s).sort()).filter((w) => w.length > 0);
    const letter = normalize(namePart).charAt(0).toUpperCase();
    const label: AnswerLabel | undefined = tags.includes("fools-gold") ? "fools-gold" : undefined;
    answers.push({ name: namePart, rarity, aliases, tags, keys, wordKeys, letter, label });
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

/**
 * Rough "sounds like" key: spellings that sound alike share a key, so
 * "chiwawa" and "chihuahua" both become "xw", "daschund" and "dachshund" "dxnd".
 */
export function soundKey(n: string): string {
  const s = n
    .replace(/^(kn|gn|pn|wr)/, (m) => m[1])
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/q/g, "k")
    .replace(/x/g, "ks")
    .replace(/(tch|sch|sh|ch)/g, "x")
    .replace(/hu(?=[aeiou])/g, "w")
    .replace(/wh/g, "w")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c/g, "k")
    .replace(/z/g, "s")
    .replace(/dg/g, "j")
    .replace(/g(?=[eiy])/g, "j");
  if (!s) return "";
  return (s[0] + s.slice(1).replace(/[aeiouyh]/g, "")).replace(/(.)\1+/g, "$1");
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

function sameWords(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((w, i) => w === b[i]);
}

/** True when every word of `key` appears in `words`. */
function containsAll(words: readonly string[], key: readonly string[]): boolean {
  const pool = [...words];
  for (const w of key) {
    const i = pool.indexOf(w);
    if (i < 0) return false;
    pool.splice(i, 1);
  }
  return true;
}

function resolve(answer: Answer, burned: ReadonlySet<string>, viaTypo: boolean): MatchResult {
  if (burned.has(answer.letter)) return { kind: "burned", answer, letter: answer.letter };
  return { kind: "match", answer, viaTypo };
}

function suggest(answers: Answer[]): MatchResult {
  return { kind: "suggest", suggestions: [...answers].sort((a, b) => b.rarity - a.rarity).slice(0, 3) };
}

export function matchAnswer(
  input: string,
  answers: readonly Answer[],
  burned: ReadonlySet<string> = new Set(),
): MatchResult {
  const words = normalizeWords(input);
  const n = words.join("");
  if (!n) return { kind: "empty" };

  // 1. Exact (including aliases and forgiven plurals). A spelling shared by
  // several answers ("bush", "congo") offers all of them.
  for (const v of variants(n)) {
    const hits = answers.filter((a) => a.keys.includes(v));
    if (hits.length === 1) return resolve(hits[0], burned, false);
    if (hits.length > 1) return suggest(hits);
  }

  // 2. Same words once category filler is dropped, in any order ("husky dog", "shepherd german").
  const core = words.filter((w) => !FILLER.has(w)).sort();
  if (core.length > 0) {
    const hits = answers.filter((a) => a.wordKeys.some((k) => sameWords(k, core)));
    if (hits.length === 1) return resolve(hits[0], burned, false);
    if (hits.length > 1) return suggest(hits);
    if (core.length !== words.length) {
      const joined = core.join("");
      const hit = answers.find((a) => variants(joined).some((v) => a.keys.includes(v)));
      if (hit) return resolve(hit, burned, false);
    }
  }

  // 3. Same root word ("swim" → Swimming) — accepted only when it points at exactly one answer.
  if (n.length >= 3) {
    const root = rootOf(n);
    const same = answers.filter((a) => a.keys.some((k) => k.length >= 3 && rootOf(k) === root));
    if (same.length === 1) return resolve(same[0], burned, false);
    if (same.length > 1) return suggest(same);
  }

  // 4. One typo — accepted only when it points at exactly one answer.
  if (n.length >= 4) {
    const close = answers.filter((a) => bestDistance(n, a, 1) <= 1);
    if (close.length === 1) return resolve(close[0], burned, true);
    if (close.length > 1) return suggest(close);
  }

  // 5. "Did you mean…?" — a free nudge, never an automatic accept.
  const maxDistance = n.length >= 9 ? 3 : n.length >= 5 ? 2 : 0;
  const guessSound = soundKey(n);
  const scored: { answer: Answer; score: number }[] = [];
  for (const a of answers) {
    let score = Infinity;
    // Close typo, more slack on longer words.
    if (maxDistance > 0) {
      const d = bestDistance(n, a, maxDistance);
      if (d <= maxDistance) score = d;
    }
    // Sounds alike.
    if (n.length >= 5 && guessSound.length >= 3) {
      for (const k of a.keys) {
        if (k.length < 5) continue;
        const ks = soundKey(k);
        if (ks === guessSound || (ks.length >= 4 && guessSound.length >= 4 && editDistance(ks, guessSound, 1) <= 1)) {
          score = Math.min(score, 1.5);
        }
      }
    }
    // Part of a longer name ("retriever"; the real name only, not aliases).
    const nameWords = a.wordKeys[0] ?? [];
    if (core.length === 1 && core[0].length >= 5 && nameWords.length > 1 && nameWords.includes(core[0])) {
      score = Math.min(score, 2);
    }
    // An answer plus extra words ("grapefruit pink").
    for (const k of a.wordKeys) {
      if (k.join("").length >= 3 && core.length > k.length && containsAll(core, k)) {
        score = Math.min(score, 1.8);
      }
    }
    // Most of a word typed. A prefix must cover 60% of it, so suggestions can't be fished for.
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
