"use client";

import TierPill from "@/components/TierPill";
import { sfx } from "@/lib/audio";
import { TIERS, basePoints, formatRarity, getDial, tierForAnswer, type DialId } from "@/lib/game";
import type { AnswerLabel } from "@/lib/match";
import { useCountUp } from "@/lib/useCountUp";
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

/** 0 for Pocket Change up to 5 for Crown Jewel. Fool's Gold gets Gold Bar suspense. */
function tierRank(rarity: number, label?: AnswerLabel): number {
  if (label === "fools-gold") return 3;
  const i = TIERS.findIndex((t) => rarity <= t.max);
  return TIERS.length - 1 - (i < 0 ? TIERS.length - 1 : i);
}

/** Whole numbers while the roll is up high, so it reads "37%" rather than "37.4%" mid-spin. */
const rollingRarity = (r: number) => (r >= 10 ? `${Math.round(r)}%` : formatRarity(r));

/** When the rarity starts rolling, and how long: rarer answers roll longer. */
const ROLL_START = 700;
const rollMs = (rank: number) => 600 + rank * 200;
const GOLD_MS = 650;

function openTimes(fx: Extract<LockFx, { kind: "open" }>) {
  const roll = rollMs(tierRank(fx.rarity, fx.label));
  const land = ROLL_START + roll;
  return { roll, land, goldStart: land + 150, goldEnd: land + 150 + GOLD_MS };
}

/** Rarer answers take longer to land, so the overlay stays up a beat after the gold counts in. */
function holdFor(fx: LockFx): number {
  return fx.kind === "open" ? Math.max(HOLD_MS, openTimes(fx).goldEnd + 1100) : HOLD_MS;
}

/**
 * Full-screen moment after each lock: steel doors slide open on gold light for a
 * lock that opens, lasers for a tripped alarm, doors slamming shut for a jammed
 * lock. Tap anywhere to skip.
 */
export default function LockOverlay({ fx, onDone }: LockOverlayProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const hold = window.setTimeout(() => setLeaving(true), holdFor(fx));
    return () => window.clearTimeout(hold);
  }, [fx]);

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
  const rank = tierRank(fx.rarity, fx.label);
  const { roll, land, goldStart } = openTimes(fx);
  const rarity = useCountUp({
    from: 100,
    to: fx.rarity,
    duration: roll,
    delay: ROLL_START,
    log: true,
    onStep: sfx.roll,
    onDone: () => sfx.stamp(fx.label === "fools-gold" ? 0 : rank),
  });
  const gold = useCountUp({ from: 0, to: fx.points, duration: GOLD_MS, delay: goldStart, onStep: sfx.coin });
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
        <p className="lockfx-open-title text-gold-metal mt-6 font-display text-[clamp(2.2rem,10vw,5rem)] tracking-[0.1em]">
          LOCK OPEN
        </p>
        <p className="lockfx-open-line1 mt-4 flex flex-wrap items-center justify-center gap-2 text-lg font-semibold text-white/90">
          {fx.answer} ·
          <span className="inline-block min-w-[3.6em] text-left font-mono tabular-nums">{rollingRarity(rarity)}</span>
          <span className="anim-stamp" style={{ animationDelay: `${land}ms` }}>
            <TierPill tier={tier} />
          </span>
        </p>
        <p
          className="lockfx-open-gold text-gold-metal mt-3 font-display text-4xl tabular-nums sm:text-5xl"
          style={{ animationDelay: `${land}ms` }}
        >
          +{Math.round(gold)} gold
        </p>
        {dial.multiplier > 1 && (
          <p className="lockfx-open-line2 mt-1 font-mono text-sm text-amber-200/70" style={{ animationDelay: `${land + 200}ms` }}>
            {basePoints(fx.rarity)} × {dial.multiplier} · {dial.label}
          </p>
        )}
      </div>
    </>
  );
}

function Alarm({ fx }: { fx: Extract<LockFx, { kind: "alarm" }> }) {
  const dial = getDial(fx.dial);
  const rarity = useCountUp({ from: 100, to: fx.rarity, duration: 600, delay: 360, log: true, onStep: sfx.roll });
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
        <p className="lockfx-title text-alarm-metal mt-6 font-display text-[clamp(2.2rem,10vw,5rem)] tracking-[0.1em]">
          ALARM TRIPPED
        </p>
        <p className="lockfx-line1 mt-4 text-lg font-semibold text-white/85">
          {fx.answer} ·{" "}
          <span className="inline-block min-w-[3.6em] text-left font-mono tabular-nums">{rollingRarity(rarity)}</span>
        </p>
        <p className="lockfx-line2 mt-2 font-mono text-base text-red-300 sm:text-lg" style={{ animationDelay: "980ms" }}>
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
        <p className="lockfx-title-late mt-6 font-display text-[clamp(2.2rem,10vw,5rem)] tracking-[0.1em] text-zinc-100 [text-shadow:0_2px_0_rgba(0,0,0,0.6)]">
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
