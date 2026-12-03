import { DAILY_VAULTS, type VaultData } from "@/data/dailyVaults";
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
  prompt: string;
  hint: string;
  answers: Answer[];
}

export interface DailyVault {
  day: number;
  vault: VaultData;
  stages: Stage[];
}

const parsedCache = new Map<string, Stage[]>();

export function getDailyVault(day: number): DailyVault {
  const len = DAILY_VAULTS.length;
  const vault = DAILY_VAULTS[(((day - 1) % len) + len) % len];
  let stages = parsedCache.get(vault.id);
  if (!stages) {
    stages = vault.prompts.map((p, index) => ({
      index,
      prompt: p.prompt,
      hint: p.hint,
      answers: parseAnswers(p.answers),
    }));
    parsedCache.set(vault.id, stages);
  }
  return { day, vault, stages };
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
  emoji: string;
  /** Tailwind classes for the badge. */
  className: string;
}

export const TIERS: Tier[] = [
  { name: "Mythic", max: 0.1, emoji: "💎", className: "bg-fuchsia-500/20 text-fuchsia-200 ring-fuchsia-400/60" },
  { name: "Legendary", max: 1, emoji: "🟨", className: "bg-amber-400/20 text-amber-200 ring-amber-300/60" },
  { name: "Epic", max: 3, emoji: "🟪", className: "bg-violet-500/20 text-violet-200 ring-violet-400/60" },
  { name: "Rare", max: 8, emoji: "🟦", className: "bg-sky-500/20 text-sky-200 ring-sky-400/60" },
  { name: "Uncommon", max: 15, emoji: "🟩", className: "bg-emerald-500/20 text-emerald-200 ring-emerald-400/60" },
  { name: "Common", max: 100, emoji: "⬜", className: "bg-zinc-500/20 text-zinc-200 ring-zinc-400/60" },
];

export function tierFor(rarity: number): Tier {
  return TIERS.find((t) => rarity <= t.max) ?? TIERS[TIERS.length - 1];
}

/** The rarest answer real players have given on a lock (see src/lib/rarity.ts). */
export const JACKPOT_TIER: Tier = {
  name: "Jackpot",
  max: 0,
  emoji: "💰",
  className: "bg-yellow-400/25 text-yellow-100 ring-yellow-300/70",
};

/** Sounds rare, but lots of people say it. */
export const FOOLS_GOLD_TIER: Tier = {
  name: "Fool’s Gold",
  max: 100,
  emoji: "🎭",
  className: "bg-orange-500/15 text-orange-200 ring-orange-400/50",
};

export function tierForAnswer(rarity: number, label?: AnswerLabel): Tier {
  if (label === "jackpot") return JACKPOT_TIER;
  if (label === "fools-gold") return FOOLS_GOLD_TIER;
  return tierFor(rarity);
}

/** A jackpot answer pays this base, more than any rarity can (max 332). */
export const JACKPOT_BASE = 400;

/** Base gold: 25 × log2(100 / rarity). 50% → 25, 1% → 166, 0.01% → 332. */
export function basePoints(rarity: number): number {
  return Math.round(25 * Math.log2(100 / Math.max(rarity, 0.01)));
}

export function meetsDial(rarity: number, dial: DialId): boolean {
  return rarity <= getDial(dial).maxRarity;
}

export function basePointsFor(rarity: number, label?: AnswerLabel): number {
  return label === "jackpot" ? JACKPOT_BASE : basePoints(rarity);
}

export function stagePoints(rarity: number, dial: DialId, label?: AnswerLabel): number {
  return meetsDial(rarity, dial) ? basePointsFor(rarity, label) * getDial(dial).multiplier : 0;
}

export function formatRarity(rarity: number): string {
  if (rarity < 0.1) return "<0.1%";
  if (rarity < 1) return `${rarity.toFixed(rarity < 0.95 ? 2 : 1).replace(/0$/, "")}%`;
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
}

export function newGame(day: number): GameState {
  return {
    day,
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
  const rand = mulberry32(hashString(`${daily.vault.id}#${daily.day}`));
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
      total += stagePoints(chosen.rarity, dial, chosen.label);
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
/* Share text                                                          */
/* ------------------------------------------------------------------ */

export function shareText(g: GameState, daily: DailyVault, percentile: number): string {
  const cracked = isCracked(g);
  const row = g.results
    .map((r) => {
      if (!r || r.status === "jammed") return "🔒";
      if (r.status === "alarm") return "🚨";
      return tierForAnswer(r.rarity ?? 100, r.label).emoji;
    })
    .join(" ");
  const dials = g.results.map((r) => (r ? `×${getDial(r.dial).multiplier}` : "–")).join(" ");
  return [
    `THE VAULT #${daily.day} · ${daily.vault.name}`,
    cracked ? "🔓 CRACKED" : "🚔 BUSTED",
    `${row}   ${dials}`,
    `🪙 ${totalScore(g)} gold · ${topLabel(percentile)}`,
  ].join("\n");
}
