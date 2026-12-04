import type { DailyVault, StageStats } from "@/lib/game";
import type { Answer } from "@/lib/match";

/**
 * Turns real player answers into rarity, starting from the estimates in
 * src/data/dailyVaults.ts.
 *
 * - The counts come from Supabase (`answer_stats`), refreshed once a day from
 *   earlier days' answers, and are fixed for a player's whole game.
 * - Under MIN_PLAYS banked answers on a lock, the estimates are used as-is.
 *   Between MIN_PLAYS and FULL_PLAYS the estimate and the real share are
 *   blended; from FULL_PLAYS on, the real share is used.
 * Guardrails:
 * - An answer can get at most MAX_RARER times rarer than its estimate, so a
 *   well-known answer never jumps to the top just because people skip it.
 * - "obvious" answers never get rarer than their estimate.
 * - "fools-gold" answers keep that label unless real data shows them under 1%.
 *   Any answer estimated at 2% or less that real players give 3× as often as
 *   expected becomes Fool's Gold too.
 */

export const MIN_PLAYS = 25;
export const FULL_PLAYS = 200;
export const MAX_RARER = 10;

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

export function applyStats(daily: DailyVault, stats: StageStats[] | null | undefined): DailyVault {
  if (!stats) return daily;
  const stages = daily.stages.map((stage, i) => {
    const counts = stats[i] ?? {};
    const total = stage.answers.reduce((sum, a) => sum + (counts[a.name] ?? 0), 0);
    if (total < MIN_PLAYS) return stage;
    const weight = Math.min(1, total / FULL_PLAYS);

    const answers: Answer[] = stage.answers.map((a) => {
      const share = ((counts[a.name] ?? 0) / total) * 100;
      let r = a.rarity * (1 - weight) + share * weight;
      r = Math.max(r, a.rarity / MAX_RARER);
      if (a.tags.includes("obvious")) r = Math.max(r, a.rarity);
      r = Math.min(100, Math.max(0.01, round3(r)));
      const fools =
        (a.tags.includes("fools-gold") && r > 1) || (a.rarity <= 2 && r >= a.rarity * 3 && r > 1);
      return { ...a, rarity: r, label: fools ? "fools-gold" : undefined };
    });

    return { ...stage, answers };
  });
  return { ...daily, stages };
}
