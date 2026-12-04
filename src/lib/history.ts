"use client";

/** Every vault this device has finished, daily or archive: shown on the archive page. */
const HISTORY_KEY = "the-vault:history";

export interface HistoryEntry {
  score: number;
  cracked: boolean;
}

export type History = Record<number, HistoryEntry>;

export function loadHistory(): History {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) return JSON.parse(raw) as History;
  } catch {
    /* corrupted: start over */
  }
  return {};
}

export function saveHistory(day: number, entry: HistoryEntry): void {
  const h = loadHistory();
  if (h[day]?.score === entry.score && h[day]?.cracked === entry.cracked) return;
  h[day] = entry;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(h));
}
