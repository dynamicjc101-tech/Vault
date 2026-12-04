import { STAGE_COUNT, type DialId, type StageStats } from "@/lib/game";

/**
 * Talks to Supabase over its REST API with the public (publishable) key.
 * Players are anonymous: a random id kept in localStorage.
 *
 * The project's URL and publishable key are public by design (row-level security
 * limits what they can do), so they're built in. NEXT_PUBLIC_SUPABASE_URL and
 * NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY override them, e.g. for another project.
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://zyvpxawxnywvuzdejduk.supabase.co";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_BEFlICNZ5JWgg6IAbDXO9A_L3HruUJc";
const PLAYER_KEY = "the-vault:player";

export const remoteEnabled = Boolean(SUPABASE_URL && KEY);

function headers(): HeadersInit {
  return { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" };
}

export function playerId(): string {
  let id = localStorage.getItem(PLAYER_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(PLAYER_KEY, id);
  }
  return id;
}

/** Real answer counts for the day's three prompts (in order), or null if unavailable. */
export async function fetchStats(promptIds: string[], timeoutMs = 4000): Promise<StageStats[] | null> {
  if (!remoteEnabled) return null;
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/answer_stats?select=prompt_id,answer,plays&prompt_id=in.(${promptIds.map(encodeURIComponent).join(",")})`,
      { headers: { apikey: KEY }, signal: ctrl.signal },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as { prompt_id: string; answer: string; plays: number }[];
    const stats: StageStats[] = Array.from({ length: STAGE_COUNT }, () => ({}));
    for (const r of rows) {
      const i = promptIds.indexOf(r.prompt_id);
      if (i >= 0 && i < STAGE_COUNT) stats[i][r.answer] = r.plays;
    }
    return stats;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function post(table: string, body: Record<string, unknown>): void {
  if (!remoteEnabled) return;
  void fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {
    /* offline or blocked: the game carries on */
  });
}

/** Record a banked answer (one per player per lock per day). */
export function sendAnswer(a: {
  day: number;
  promptId: string;
  stage: number;
  answer: string;
  dial: DialId;
  status: "open" | "alarm";
}): void {
  post("answer_events", {
    player_id: playerId(),
    day: a.day,
    prompt_id: a.promptId,
    stage: a.stage,
    answer: a.answer,
    dial: a.dial,
    status: a.status,
  });
}

/** Every guess that wasn't on the board, so missing answers show up without anyone reporting them. */
export function sendMiss(m: { day: number; promptId: string; guess: string }): void {
  const guess = m.guess.trim().slice(0, 60);
  if (!guess) return;
  post("missed_guesses", { player_id: playerId(), day: m.day, prompt_id: m.promptId, guess });
}

/** "This should count": a guess that wasn't on the board, for review by hand. */
export function sendReport(r: { day: number; promptId: string; stage: number; guess: string }): void {
  post("missing_reports", {
    player_id: playerId(),
    day: r.day,
    prompt_id: r.promptId,
    stage: r.stage,
    guess: r.guess.slice(0, 60),
  });
}

/** "How was this heist?" from 1 to 5, once per player per day. */
export function sendRating(r: { day: number; rating: number }): void {
  post("heist_ratings", { player_id: playerId(), day: r.day, rating: r.rating });
}

/** A player's idea for a new prompt, for review by hand. */
export function sendIdea(i: { day: number; idea: string }): void {
  const idea = i.idea.trim().slice(0, 140);
  if (idea.length < 3) return;
  post("prompt_ideas", { player_id: playerId(), day: i.day, idea });
}
