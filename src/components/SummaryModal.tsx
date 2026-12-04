"use client";

import Modal from "@/components/Modal";
import TierPill from "@/components/TierPill";
import { sfx } from "@/lib/audio";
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
import { Check, ChevronDown, Clock, Copy, LockKeyhole, LockKeyholeOpen, Siren } from "lucide-react";
import { useMemo, useState } from "react";
import { useCountUp } from "@/lib/useCountUp";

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
  const [openLock, setOpenLock] = useState<number | null>(null);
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
          <p className={`anim-pop font-display text-4xl tracking-[0.18em] ${cracked ? "text-gold-metal" : "text-alarm-metal"}`}>
            {cracked ? "CRACKED" : "BUSTED"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="anim-row rounded-xl bg-black/30 p-3 text-center ring-1 ring-white/5 [animation-delay:120ms]">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Gold stolen</p>
            <p className="text-gold-metal font-display text-4xl tabular-nums">
              <RollingGold to={score} />
            </p>
          </div>
          <div className="anim-row rounded-xl bg-black/30 p-3 text-center ring-1 ring-white/5 [animation-delay:200ms]">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Rank</p>
            <p className="text-gold-metal font-display text-4xl">{topLabel(percentile)}</p>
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
                className={`anim-bar flex-1 rounded-t-sm ${
                  i === histogram.yourBin
                    ? "bg-gradient-to-t from-[#c8962e] to-[#ffe08a] shadow-[0_0_14px_rgba(245,197,66,0.6)]"
                    : "bg-gradient-to-t from-steel-2 to-steel-3"
                }`}
                style={{ height: `${Math.max(3, (c / histogram.peak) * 100)}%`, animationDelay: `${300 + i * 22}ms` }}
              />
            ))}
          </div>
          <div className="relative mt-1 flex h-4 justify-between font-mono text-[10px] text-zinc-500">
            <span>0</span>
            <span
              className="anim-fade-up absolute -translate-x-1/2 text-gold [animation-delay:900ms]"
              style={{ left: `${((histogram.yourBin + 0.5) / BINS) * 100}%` }}
            >
              ▲ you
            </span>
            <span>{histogram.max}</span>
          </div>
        </div>

        <p className="-mb-1 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">Tap a lock to see every answer</p>
        <ul className="space-y-2">
          {game.results.map((r, i) => {
            const stage = daily.stages[i];
            const dial = r ? getDial(r.dial) : null;
            const open = openLock === i;
            return (
              <li
                key={i}
                className={`anim-row rounded-xl p-3 ring-1 transition-colors ${
                  open ? "bg-black/40 ring-gold/25" : "bg-black/25 ring-white/5 hover:bg-black/35"
                }`}
                style={{ animationDelay: `${450 + i * 110}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setOpenLock(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 text-left"
                >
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
                  <ChevronDown
                    className={`size-4 shrink-0 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                {/* Slides open: the row animates from 0fr to 1fr. */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                  aria-hidden={!open}
                  inert={!open}
                >
                  <div className="min-h-0 overflow-hidden">
                    <AnswerList stage={stage} picked={r?.answer} />
                  </div>
                </div>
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
            className="flex flex-1 items-center justify-center gap-2 btn-gold rounded-xl py-3 font-mono text-sm font-bold tracking-wider text-black uppercase transition hover:brightness-110 active:scale-[0.98]"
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

/** The day's haul, counting up from zero each time the results open. */
function RollingGold({ to }: { to: number }) {
  const value = useCountUp({ from: 0, to, duration: 1100, delay: 250, onStep: sfx.coin });
  return <>{Math.round(value)}</>;
}

/** Every answer on a lock, most common first, with the player's pick highlighted. */
function AnswerList({ stage, picked }: { stage: Stage; picked?: string }) {
  const answers = [...stage.answers].sort((a, b) => b.rarity - a.rarity);
  return (
    <div className="mt-3 border-t border-white/5 pt-2.5">
      <p className="mb-1.5 flex justify-between font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
        <span>{answers.length} answers</span>
        <span>Most common first</span>
      </p>
      <ol className="max-h-72 space-y-0.5 overflow-y-auto pr-1 text-sm">
        {answers.map((a) => {
          const tier = tierForAnswer(a.rarity, a.label);
          const mine = a.name === picked;
          return (
            <li
              key={a.name}
              className={`flex items-center justify-between gap-2 rounded-md px-2 py-1 ${mine ? "bg-gold/15 ring-1 ring-gold/50" : ""}`}
            >
              <span className={`truncate ${mine ? "font-semibold text-white" : "text-zinc-300"}`}>{a.name}</span>
              <span className="flex shrink-0 items-center gap-2">
                <TierPill tier={tier} compact animated={false} />
                <span className="w-12 text-right font-mono text-xs text-zinc-500">{formatRarity(a.rarity)}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
