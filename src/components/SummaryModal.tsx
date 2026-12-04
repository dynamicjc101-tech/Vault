"use client";

import Modal from "@/components/Modal";
import {
  formatRarity,
  getDial,
  isCracked,
  shareText,
  tierForAnswer,
  topLabel,
  totalScore,
  type DailyVault,
  type GameState,
  type Stage,
  type Stats,
} from "@/lib/game";
import { Check, Clock, Copy, LockKeyhole, LockKeyholeOpen, Siren } from "lucide-react";
import { useMemo, useState } from "react";

interface SummaryModalProps {
  open: boolean;
  onClose: () => void;
  game: GameState;
  daily: DailyVault;
  field: readonly number[];
  percentile: number;
  stats: Stats;
  countdown: string;
}

const BINS = 24;

export default function SummaryModal({
  open,
  onClose,
  game,
  daily,
  field,
  percentile,
  stats,
  countdown,
}: SummaryModalProps) {
  const [copied, setCopied] = useState(false);
  const cracked = isCracked(game);
  const score = totalScore(game);

  const histogram = useMemo(() => {
    const max = Math.max(1, field[field.length - 1] ?? 1, score);
    const counts = new Array<number>(BINS).fill(0);
    for (const s of field) counts[Math.min(BINS - 1, Math.floor((s / max) * BINS))]++;
    const peak = Math.max(...counts, 1);
    const yourBin = Math.min(BINS - 1, Math.floor((score / max) * BINS));
    return { counts, peak, yourBin, max };
  }, [field, score]);

  const share = async () => {
    const text = shareText(game, daily, percentile);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your result:", text);
    }
  };

  return (
    <Modal open={open} title={`Vault #${daily.day}`} onClose={onClose}>
      <div className="space-y-5">
        <div className="text-center">
          <p className={`font-mono text-3xl font-black tracking-[0.25em] ${cracked ? "text-gold" : "text-alarm"}`}>
            {cracked ? "CRACKED" : "BUSTED"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-black/30 p-3 text-center ring-1 ring-white/5">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Gold stolen</p>
            <p className="font-mono text-3xl font-bold text-gold">{score}</p>
          </div>
          <div className="rounded-xl bg-black/30 p-3 text-center ring-1 ring-white/5">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Rank</p>
            <p className="font-mono text-3xl font-bold text-gold">{topLabel(percentile)}</p>
            <p className="text-xs text-zinc-500">
              beat {Math.round(percentile)}% of {field.length.toLocaleString()} crews
            </p>
          </div>
        </div>

        <div>
          <div className="flex h-20 items-end gap-0.5" aria-label="Gold stolen by today's crews">
            {histogram.counts.map((c, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-sm ${i === histogram.yourBin ? "bg-gold" : "bg-steel-3"}`}
                style={{ height: `${Math.max(3, (c / histogram.peak) * 100)}%` }}
              />
            ))}
          </div>
          <div className="relative mt-1 flex h-4 justify-between font-mono text-[10px] text-zinc-500">
            <span>0</span>
            <span
              className="absolute -translate-x-1/2 text-gold"
              style={{ left: `${((histogram.yourBin + 0.5) / BINS) * 100}%` }}
            >
              ▲ you
            </span>
            <span>{histogram.max}</span>
          </div>
        </div>

        <ul className="space-y-2">
          {game.results.map((r, i) => {
            const stage = daily.stages[i];
            const dial = r ? getDial(r.dial) : null;
            return (
              <li key={i} className="rounded-xl bg-black/25 p-3 ring-1 ring-white/5">
                <div className="flex items-center gap-3">
                  {r?.status === "open" ? (
                    <LockKeyholeOpen className="size-5 shrink-0 text-emerald-300" />
                  ) : r?.status === "alarm" ? (
                    <Siren className="size-5 shrink-0 text-alarm" />
                  ) : (
                    <LockKeyhole className="size-5 shrink-0 text-zinc-500" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs text-zinc-500">{stage.prompt}</p>
                    <p className="truncate font-semibold text-white">
                      {r?.answer ?? "Jammed"}
                      {r?.rarity !== undefined && (
                        <span className="ml-2 text-xs font-normal text-zinc-400">
                          {formatRarity(r.rarity)} · {tierForAnswer(r.rarity, r.label).name}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-right font-mono">
                    <p className={`font-bold ${r && r.points > 0 ? "text-gold" : "text-zinc-500"}`}>+{r?.points ?? 0}</p>
                    {dial && <p className="text-[10px] text-zinc-500 uppercase">{dial.label}</p>}
                  </div>
                </div>
                <AnswerBoard stage={stage} />
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            ["Played", stats.played],
            ["Cracked", stats.played ? `${Math.round((stats.cracked / stats.played) * 100)}%` : "0%"],
            ["Streak", stats.streak],
            ["Best haul", stats.bestScore],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-black/25 py-2 ring-1 ring-white/5">
              <p className="font-mono text-lg font-bold text-white">{value}</p>
              <p className="text-[10px] tracking-wider text-zinc-500 uppercase">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={share}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold py-3 font-mono text-sm font-bold tracking-wider text-black uppercase transition hover:brightness-110 active:scale-[0.98]"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied" : "Share result"}
          </button>
          <div className="flex items-center gap-1.5 rounded-xl bg-black/30 px-3 py-3 font-mono text-sm text-zinc-300 ring-1 ring-white/5">
            <Clock className="size-4 text-zinc-500" />
            <span aria-label="Next vault in">{countdown}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

/** The other answers on a lock, only shown once the whole vault is over. */
function AnswerBoard({ stage }: { stage: Stage }) {
  const byRarity = [...stage.answers].sort((a, b) => b.rarity - a.rarity);
  const columns: [string, typeof byRarity][] = [
    ["Most common", byRarity.slice(0, 3)],
    ["Deepest cuts", byRarity.slice(-3).reverse()],
  ];
  return (
    <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/5 pt-2.5 text-xs">
      {columns.map(([title, answers]) => (
        <div key={title}>
          <p className="mb-1 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">{title}</p>
          {answers.map((a) => (
            <p key={a.name} className="flex justify-between gap-2 text-zinc-300">
              <span className="truncate">{a.name}</span>
              <span className="font-mono text-zinc-500">{formatRarity(a.rarity)}</span>
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
