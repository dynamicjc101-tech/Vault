"use client";

import { basePointsFor, formatRarity, getDial, tierForAnswer, type DialId } from "@/lib/game";
import type { AnswerLabel } from "@/lib/match";
import { LockKeyhole, LockKeyholeOpen, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";

export type LockFx =
  | { kind: "open"; answer: string; rarity: number; dial: DialId; points: number; label?: AnswerLabel }
  | { kind: "alarm"; answer: string; rarity: number; dial: DialId }
  | { kind: "jammed" };

interface LockOverlayProps {
  fx: LockFx;
  onDone: () => void;
}

/** How long the overlay stays up before it fades out on its own (ms). */
const HOLD_MS = 2600;
const FADE_MS = 220;

/**
 * Full-screen moment after each lock: steel doors slide open on gold light for a
 * lock that opens, lasers for a tripped alarm, doors slamming shut for a jammed
 * lock. Tap anywhere to skip.
 */
export default function LockOverlay({ fx, onDone }: LockOverlayProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const hold = window.setTimeout(() => setLeaving(true), HOLD_MS);
    return () => window.clearTimeout(hold);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(onDone, FADE_MS);
    return () => window.clearTimeout(t);
  }, [leaving, onDone]);

  return (
    <div
      role="status"
      aria-live="assertive"
      onClick={() => setLeaving(true)}
      className={`lockfx fixed inset-0 z-40 flex cursor-pointer items-center justify-center overflow-hidden ${
        leaving ? "lockfx-out" : ""
      }`}
    >
      {fx.kind === "open" ? <Open fx={fx} /> : fx.kind === "alarm" ? <Alarm fx={fx} /> : <Jammed />}
      <p className="lockfx-hint absolute bottom-6 font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase">
        Tap to continue
      </p>
    </div>
  );
}

function Open({ fx }: { fx: Extract<LockFx, { kind: "open" }> }) {
  const dial = getDial(fx.dial);
  const tier = tierForAnswer(fx.rarity, fx.label);
  return (
    <>
      <div className="lockfx-open-bg absolute inset-0" />
      <div className="lockfx-open-glow absolute inset-0" />
      <div className="lockfx-door lockfx-door-open-left absolute inset-y-0 left-0 w-1/2">
        <Rivets side="left" />
      </div>
      <div className="lockfx-door lockfx-door-open-right absolute inset-y-0 right-0 w-1/2">
        <Rivets side="right" />
      </div>

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="lockfx-open-icon flex size-20 items-center justify-center rounded-2xl border-2 border-amber-300/80 bg-amber-400/10 shadow-[0_0_36px_rgba(245,197,66,0.4)]">
          <LockKeyholeOpen className="size-9 text-amber-300" strokeWidth={2.25} />
        </div>
        <p className="lockfx-open-title mt-6 text-[clamp(2rem,9vw,4.5rem)] font-black tracking-[0.12em] text-amber-300 [text-shadow:0_0_28px_rgba(245,197,66,0.5)]">
          LOCK OPEN
        </p>
        <p className="lockfx-open-line1 mt-4 flex flex-wrap items-center justify-center gap-2 text-lg font-semibold text-white/90">
          {fx.answer} · {formatRarity(fx.rarity)}
          <span className={`rounded-md px-2 py-0.5 text-xs font-bold ring-1 ${tier.className}`}>
            {tier.emoji} {tier.name}
          </span>
        </p>
        <p className="lockfx-open-gold mt-3 font-mono text-3xl font-bold text-amber-300 sm:text-4xl">
          +{fx.points} gold
        </p>
        {dial.multiplier > 1 && (
          <p className="lockfx-open-line2 mt-1 font-mono text-sm text-amber-200/70">
            {basePointsFor(fx.rarity, fx.label)} × {dial.multiplier} · {dial.label}
          </p>
        )}
      </div>
    </>
  );
}

function Alarm({ fx }: { fx: Extract<LockFx, { kind: "alarm" }> }) {
  const dial = getDial(fx.dial);
  return (
    <>
      <div className="lockfx-alarm-bg absolute inset-0" />
      <div className="lockfx-alarm-pulse absolute inset-0" />

      {/* Laser beams: each draws across once, then holds. */}
      <span className="lockfx-laser" style={{ top: "14%", rotate: "6deg", animationDelay: "60ms" }} />
      <span className="lockfx-laser lockfx-laser-rtl" style={{ top: "62%", rotate: "-4deg", animationDelay: "160ms" }} />
      <span className="lockfx-laser" style={{ top: "86%", rotate: "-1.5deg", animationDelay: "260ms" }} />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="lockfx-icon flex size-20 -rotate-8 items-center justify-center rounded-2xl border-2 border-red-400/80 bg-red-950/40 shadow-[0_0_30px_rgba(255,60,60,0.35)]">
          <ShieldAlert className="size-9 text-red-400" strokeWidth={2.25} />
        </div>
        <p className="lockfx-title mt-6 text-[clamp(2rem,9vw,4.5rem)] font-black tracking-[0.12em] text-red-400 [text-shadow:0_0_24px_rgba(255,70,70,0.45)]">
          ALARM TRIPPED
        </p>
        <p className="lockfx-line1 mt-4 text-lg font-semibold text-white/85">
          {fx.answer} · {formatRarity(fx.rarity)}
        </p>
        <p className="lockfx-line2 mt-2 font-mono text-base text-red-300 sm:text-lg">
          Too common for {dial.label} · +0 gold
        </p>
      </div>
    </>
  );
}

function Jammed() {
  return (
    <>
      <div className="absolute inset-0 bg-black/50" />
      <div className="lockfx-door lockfx-door-left absolute inset-y-0 left-0 w-1/2">
        <Rivets side="left" />
      </div>
      <div className="lockfx-door lockfx-door-right absolute inset-y-0 right-0 w-1/2">
        <Rivets side="right" />
      </div>
      <span className="lockfx-seam absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-black/80" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="lockfx-padlock flex size-20 items-center justify-center rounded-2xl border-2 border-zinc-500 bg-zinc-800 shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
          <LockKeyhole className="size-9 text-zinc-200" strokeWidth={2.25} />
        </div>
        <p className="lockfx-title-late mt-6 text-[clamp(2rem,9vw,4.5rem)] font-black tracking-[0.12em] text-zinc-100">
          SAFE LOCKED
        </p>
        <p className="lockfx-line1-late mt-4 text-lg font-semibold text-white/80">Out of picks</p>
        <p className="lockfx-line2-late mt-2 font-mono text-base text-zinc-400 sm:text-lg">
          Nothing you tried was on the board · +0 gold
        </p>
      </div>
    </>
  );
}

function Rivets({ side }: { side: "left" | "right" }) {
  return (
    <>
      {/* Only near the top and bottom edges, so nothing sits behind the text. */}
      {["8%", "20%", "80%", "92%"].map((top) => (
        <span
          key={top}
          className={`absolute size-3 rounded-full bg-zinc-500 shadow-[inset_0_-1px_1px_rgba(0,0,0,0.6)] ${
            side === "left" ? "right-6" : "left-6"
          }`}
          style={{ top }}
        />
      ))}
    </>
  );
}
