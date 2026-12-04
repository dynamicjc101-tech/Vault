import { PROMPTS, type PromptData } from "@/data/prompts";
import { parseAnswers, type Answer, type AnswerLabel } from "@/lib/match";

/* ------------------------------------------------------------------ */
/* Daily seed                                                          */
/* ------------------------------------------------------------------ */

/** Vault #1 is this local date. Every local midnight after it is a new vault. */
export const LAUNCH_DATE = "2026-12-01";

const DAY_MS = 86_400_000;

function localMidnight(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function launchMidnight(): number {
  const [y, m, d] = LAUNCH_DATE.split("-").map(Number);
  return new Date(y, m - 1, d).getTime();
}

/** 1-based vault number for the given moment (local time). */
export function getDayNumber(now: Date = new Date()): number {
  return Math.round((localMidnight(now) - launchMidnight()) / DAY_MS) + 1;
}

/** The calendar date a vault number opened on (local time). */
export function dateForDay(day: number): Date {
  const [y, m, d] = LAUNCH_DATE.split("-").map(Number);
  return new Date(y, m - 1, d + day - 1);
}

export function msUntilNextVault(now: Date = new Date()): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
  return next - now.getTime();
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

/* ------------------------------------------------------------------ */
/* Stages                                                              */
/* ------------------------------------------------------------------ */

export const STAGE_COUNT = 3;
/** Wrong (off-the-board) guesses allowed per lock before it jams. */
export const MAX_PICKS = 3;

export interface Stage {
  index: number;
  /** Stable id of the prompt in the pool, e.g. "ranger-station-2". Stats are keyed by it. */
  id: string;
  prompt: string;
  hint: string;
  answers: Answer[];
}

export interface DailyVault {
  day: number;
  stages: Stage[];
}

/** Every prompt in src/data/prompts.ts. */
export const PROMPT_POOL: readonly PromptData[] = PROMPTS;
const POOL_BY_ID = new Map(PROMPT_POOL.map((p) => [p.id, p]));
const answersCache = new Map<string, Answer[]>();
const cycleCache = new Map<number, string[][]>();

/** Days in one cycle: every prompt is dealt once per cycle. */
export function daysPerCycle(): number {
  return Math.max(1, Math.floor(PROMPT_POOL.length / STAGE_COUNT));
}

/**
 * One cycle's line-ups. The pool is shuffled once per cycle and dealt out three
 * a day, so no prompt repeats until every prompt has been played. "Starts with"
 * prompts land on random days, at most one a day, always as lock 1: a letter
 * burned on an earlier lock would make them impossible.
 */
function dealCycle(cycle: number): string[][] {
  const cached = cycleCache.get(cycle);
  if (cached) return cached;
  const rand = mulberry32(hashString(`pool-cycle#${cycle}`));
  const shuffle = <T,>(items: T[]): T[] => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const days = daysPerCycle();
  const letters = shuffle(PROMPT_POOL.filter((p) => p.startsWith).map((p) => p.id).sort());
  const others = shuffle(PROMPT_POOL.filter((p) => !p.startsWith).map((p) => p.id).sort());
  const letterCount = Math.min(letters.length, days);
  const letterDays = new Set(shuffle(Array.from({ length: days }, (_, i) => i)).slice(0, letterCount));
  let li = 0;
  let oi = 0;
  const lineups: string[][] = [];
  for (let d = 0; d < days; d++) {
    const ids: string[] = [];
    if (letterDays.has(d)) ids.push(letters[li++]);
    while (ids.length < STAGE_COUNT && oi < others.length) ids.push(others[oi++]);
    // Only if the pool is mostly "starts with" prompts: top up with spares.
    while (ids.length < STAGE_COUNT && li < letters.length) ids.push(letters[li++]);
    lineups.push(ids);
  }
  cycleCache.set(cycle, lineups);
  return lineups;
}

/** The day's three prompt ids, the same for everyone. */
export function promptIdsForDay(day: number): string[] {
  const days = daysPerCycle();
  const d = day - 1;
  const cycle = Math.floor(d / days);
  const slot = ((d % days) + days) % days;
  return dealCycle(cycle)[slot];
}

export function getDailyVault(day: number): DailyVault {
  const stages = promptIdsForDay(day).map((id, index) => {
    const p = POOL_BY_ID.get(id)!;
    let answers = answersCache.get(id);
    if (!answers) {
      answers = parseAnswers(p.answers);
      answersCache.set(id, answers);
    }
    return { index, id, prompt: p.prompt, hint: p.hint, answers };
  });
  return { day, stages };
}

/* ------------------------------------------------------------------ */
/* Risk dials                                                          */
/* ------------------------------------------------------------------ */

export type DialId = "safe" | "bold" | "allin";

export interface Dial {
  id: DialId;
  label: string;
  multiplier: number;
  /** The answer's rarity must be at or under this % or the alarm trips. */
  maxRarity: number;
  blurb: string;
}

export const DIALS: Dial[] = [
  { id: "safe", label: "Safe", multiplier: 1, maxRarity: 100, blurb: "Any answer on the board opens the lock." },
  { id: "bold", label: "Bold", multiplier: 2, maxRarity: 15, blurb: "Answer must be 15% or rarer, or the alarm trips." },
  { id: "allin", label: "All-in", multiplier: 3, maxRarity: 5, blurb: "Answer must be 5% or rarer, or the alarm trips." },
];

export function getDial(id: DialId): Dial {
  return DIALS.find((d) => d.id === id) ?? DIALS[0];
}

/* ------------------------------------------------------------------ */
/* Rarity tiers + scoring                                              */
/* ------------------------------------------------------------------ */

export interface Tier {
  name: string;
  /** Inclusive upper bound on rarity %. */
  max: number;
  /** Tailwind classes for the badge. */
  className: string;
}

export const TIERS: Tier[] = [
  { name: "Crown Jewel", max: 0.1, className: "bg-rose-500/20 text-rose-200 ring-rose-400/60" },
  { name: "Diamond", max: 1, className: "bg-cyan-400/15 text-cyan-100 ring-cyan-300/70" },
  { name: "Gold Bar", max: 3, className: "bg-amber-400/20 text-amber-200 ring-amber-300/60" },
  { name: "Silver", max: 8, className: "bg-slate-300/15 text-slate-100 ring-slate-300/60" },
  { name: "Cash", max: 15, className: "bg-emerald-500/20 text-emerald-200 ring-emerald-400/60" },
  { name: "Pocket Change", max: 100, className: "bg-zinc-500/20 text-zinc-300 ring-zinc-500/50" },
];

export function tierFor(rarity: number): Tier {
  return TIERS.find((t) => rarity <= t.max) ?? TIERS[TIERS.length - 1];
}

/** Sounds rare, but lots of people say it. */
export const FOOLS_GOLD_TIER: Tier = {
  name: "Fool’s Gold",
  max: 100,
  className: "bg-yellow-900/40 text-yellow-600 ring-yellow-700/60",
};

export function tierForAnswer(rarity: number, label?: AnswerLabel): Tier {
  if (label === "fools-gold") return FOOLS_GOLD_TIER;
  return tierFor(rarity);
}

/** Base gold: 25 × log2(100 / rarity). 50% → 25, 1% → 166, 0.01% → 332. */
export function basePoints(rarity: number): number {
  return Math.round(25 * Math.log2(100 / Math.max(rarity, 0.01)));
}

export function meetsDial(rarity: number, dial: DialId): boolean {
  return rarity <= getDial(dial).maxRarity;
}

export function stagePoints(rarity: number, dial: DialId): number {
  return meetsDial(rarity, dial) ? basePoints(rarity) * getDial(dial).multiplier : 0;
}

export function formatRarity(rarity: number): string {
  if (rarity < 0.1) return "<0.1%";
  if (rarity < 1) return `${rarity.toFixed(rarity < 0.95 ? 2 : 1).replace(/\.?0+$/, "")}%`;
  return `${Number.isInteger(rarity) ? rarity : rarity.toFixed(1)}%`;
}

/* ------------------------------------------------------------------ */
/* Saved game state                                                    */
/* ------------------------------------------------------------------ */

export type StageStatus = "open" | "alarm" | "jammed";

export interface StageResult {
  status: StageStatus;
  dial: DialId;
  points: number;
  answer?: string;
  rarity?: number;
  label?: AnswerLabel;
}

/** Real answer counts for one lock: answer name → number of players who banked it. */
export type StageStats = Record<string, number>;

export interface GameState {
  day: number;
  stage: number;
  dials: DialId[];
  picksUsed: number[];
  misses: string[][];
  results: (StageResult | null)[];
  burned: string[];
  /** True once the player has watched the ending (win/lose animation). */
  ended: boolean;
  /**
   * Real answer counts this game is scored with, fixed for the whole day once
   * the first answer is banked. undefined = not loaded yet, null = none available.
   */
  stats?: StageStats[] | null;
  /** The day's prompt ids, so a save from a different line-up is thrown away. */
  promptIds: string[];
}

export function newGame(day: number): GameState {
  return {
    day,
    promptIds: promptIdsForDay(day),
    ended: false,
    stage: 0,
    dials: Array.from({ length: STAGE_COUNT }, () => "safe" as DialId),
    picksUsed: Array.from({ length: STAGE_COUNT }, () => 0),
    misses: Array.from({ length: STAGE_COUNT }, () => [] as string[]),
    results: Array.from({ length: STAGE_COUNT }, () => null),
    burned: [],
  };
}

export function isFinished(g: GameState): boolean {
  return g.results.every((r) => r !== null);
}

export function isCracked(g: GameState): boolean {
  return g.results.every((r) => r?.status === "open");
}

export function totalScore(g: GameState): number {
  return g.results.reduce((sum, r) => sum + (r?.points ?? 0), 0);
}

/* ------------------------------------------------------------------ */
/* Simulated player field + percentile                                 */
/* ------------------------------------------------------------------ */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const FIELD_SIZE = 2000;

/**
 * A deterministic crowd of simulated players for the day. Each one picks a dial,
 * sometimes jams the lock, and otherwise gives an answer drawn from the rarity
 * distribution (so a 24% answer is picked by ~24% of them). Burned letters apply
 * to them too. Returns sorted total scores.
 */
export function simulateField(daily: DailyVault, size = FIELD_SIZE): number[] {
  const rand = mulberry32(hashString(`field#${daily.day}`));
  const scores: number[] = [];
  for (let p = 0; p < size; p++) {
    const burned = new Set<string>();
    const boldness = rand();
    let total = 0;
    for (const stage of daily.stages) {
      const r = rand();
      const dial: DialId =
        r < 0.6 - boldness * 0.3 ? "safe" : r < 0.88 - boldness * 0.1 ? "bold" : "allin";
      if (rand() < 0.08) continue; // jammed the lock
      const pool = stage.answers.filter((a) => !burned.has(a.letter));
      if (pool.length === 0) continue;
      // Bolder players reach deeper into the long tail.
      const weights = pool.map((a) => Math.pow(a.rarity, 1 - boldness * 0.45));
      const sum = weights.reduce((s, w) => s + w, 0);
      let pick = rand() * sum;
      let chosen = pool[pool.length - 1];
      for (let i = 0; i < pool.length; i++) {
        pick -= weights[i];
        if (pick <= 0) {
          chosen = pool[i];
          break;
        }
      }
      burned.add(chosen.letter);
      total += stagePoints(chosen.rarity, dial);
    }
    scores.push(total);
  }
  return scores.sort((a, b) => a - b);
}

/** Percent of the field you beat (ties count half). */
export function percentileOf(score: number, field: readonly number[]): number {
  if (field.length === 0) return 100;
  let below = 0;
  let equal = 0;
  for (const s of field) {
    if (s < score) below++;
    else if (s === score) equal++;
  }
  return Math.min(99.9, ((below + equal / 2) / field.length) * 100);
}

/** "Top 4%" style label from a percentile. */
export function topLabel(percentile: number): string {
  const top = Math.max(0.1, 100 - percentile);
  return `Top ${top < 1 ? top.toFixed(1) : Math.ceil(top)}%`;
}

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export interface Stats {
  played: number;
  cracked: number;
  streak: number;
  bestStreak: number;
  bestScore: number;
  lastDay: number | null;
}

export const EMPTY_STATS: Stats = {
  played: 0,
  cracked: 0,
  streak: 0,
  bestStreak: 0,
  bestScore: 0,
  lastDay: null,
};

export function recordResult(stats: Stats, day: number, cracked: boolean, score: number): Stats {
  if (stats.lastDay === day) return stats;
  const continues = stats.lastDay === day - 1;
  const streak = cracked ? (continues ? stats.streak + 1 : 1) : 0;
  return {
    played: stats.played + 1,
    cracked: stats.cracked + (cracked ? 1 : 0),
    streak,
    bestStreak: Math.max(stats.bestStreak, streak),
    bestScore: Math.max(stats.bestScore, score),
    lastDay: day,
  };
}

/* ------------------------------------------------------------------ */
/* Crew ranks: a title for the day's haul                              */
/* ------------------------------------------------------------------ */

export interface CrewRank {
  name: string;
  /** Least gold that earns this rank. */
  min: number;
  line: string;
}

export const CREW_RANKS: CrewRank[] = [
  { name: "Lookout", min: 0, line: "You kept watch. Someone else carried the bags." },
  { name: "Pickpocket", min: 250, line: "Quick hands, light haul." },
  { name: "Cat Burglar", min: 450, line: "In and out without a sound." },
  { name: "Safecracker", min: 700, line: "The tumblers practically talk to you." },
  { name: "Mastermind", min: 1000, line: "Nobody saw a thing. Nobody ever will." },
];

export function crewRank(score: number): CrewRank {
  for (let i = CREW_RANKS.length - 1; i >= 0; i--) if (score >= CREW_RANKS[i].min) return CREW_RANKS[i];
  return CREW_RANKS[0];
}

/* ------------------------------------------------------------------ */
/* Share text                                                          */
/* ------------------------------------------------------------------ */

export function shareText(g: GameState, daily: DailyVault, percentile: number): string {
  const cracked = isCracked(g);
  const locks = g.results.map((r, i) => {
    const lock = `Lock ${i + 1}: `;
    if (!r || r.status === "jammed") return `${lock}Jammed`;
    const dial = `×${getDial(r.dial).multiplier}`;
    if (r.status === "alarm") return `${lock}Alarm tripped ${dial}`;
    return `${lock}${tierForAnswer(r.rarity ?? 100, r.label).name} ${dial}`;
  });
  return [
    `THE VAULT #${daily.day}`,
    `${cracked ? "CRACKED" : "BUSTED"} · ${totalScore(g)} gold · ${crewRank(totalScore(g)).name} · ${topLabel(percentile)}`,
    ...locks,
  ].join("\n");
}
