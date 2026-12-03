"use client";

import { Flame } from "lucide-react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

interface AlphabetTrackerProps {
  burned: readonly string[];
  /** Letter that just burned, to play the flare animation. */
  flash?: string | null;
}

export default function AlphabetTracker({ burned, flash }: AlphabetTrackerProps) {
  const set = new Set(burned);
  return (
    <div className="panel rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
          <Flame className="size-3.5 text-orange-400" /> Burned letters
        </h3>
        <span className="font-mono text-xs text-zinc-500">{burned.length} / 26</span>
      </div>
      <div className="grid grid-cols-9 gap-1.5 sm:grid-cols-13">
        {LETTERS.map((l) => {
          const isBurned = set.has(l);
          return (
            <div
              key={l}
              aria-label={isBurned ? `${l} burned` : l}
              className={`relative flex aspect-square items-center justify-center rounded-md font-mono text-sm font-bold ${
                isBurned
                  ? `bg-red-900/55 text-red-300/80 ring-1 ring-red-500/50 ${flash === l ? "anim-burn" : ""}`
                  : "bg-white/5 text-zinc-300 ring-1 ring-white/10"
              }`}
            >
              {l}
              {isBurned && (
                <span className="pointer-events-none absolute inset-x-1 top-1/2 h-0.5 -rotate-12 rounded bg-red-400/80" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
