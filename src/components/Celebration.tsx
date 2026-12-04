"use client";

import { Siren } from "lucide-react";

interface CelebrationProps {
  outcome: "win" | "lose";
  score: number;
  onDone: () => void;
}

/** Deterministic pseudo-random so renders stay pure. */
function jitter(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const COINS = Array.from({ length: 36 }, (_, i) => ({
  left: jitter(i, 1) * 100,
  delay: 1.5 + jitter(i, 2) * 1.6,
  duration: 1.6 + jitter(i, 3) * 1.4,
  size: 14 + jitter(i, 4) * 16,
  gem: jitter(i, 5) > 0.8,
}));

export default function Celebration({ outcome, score, onDone }: CelebrationProps) {
  return (
    <div
      className="fixed inset-0 z-40 flex cursor-pointer items-center justify-center overflow-hidden bg-black/80 backdrop-blur-sm"
      onClick={onDone}
      role="status"
      aria-live="polite"
    >
      {outcome === "win" ? <Win score={score} /> : <Lose />}
      <p className="absolute bottom-6 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">Tap to continue</p>
    </div>
  );
}

function Win({ score }: { score: number }) {
  return (
    <>
      <div className="relative size-72 sm:size-80">
        {/* Light behind the door */}
        <div className="vault-light absolute inset-4 rounded-full bg-[radial-gradient(circle,_#fff6d0_0%,_#f5c542_35%,_rgba(245,197,66,0)_70%)]" />
        <div className="vault-light absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="font-mono text-4xl font-black tracking-[0.25em] text-black drop-shadow">CRACKED</p>
            <p className="font-mono text-2xl font-bold text-black/80">+{score} gold</p>
          </div>
        </div>
        {/* Door */}
        <div className="vault-door absolute inset-0 rounded-full border-8 border-zinc-500 bg-[radial-gradient(circle_at_35%_30%,_#6b7488,_#2a3140_60%,_#151a24)] shadow-[0_0_0_6px_#11151d,0_30px_60px_rgba(0,0,0,0.8)]">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="absolute top-1/2 left-1/2 size-3 rounded-full bg-zinc-400"
              style={{ transform: `rotate(${i * 30}deg) translateY(-125px) translate(-50%, -50%)` }}
            />
          ))}
          <div className="vault-handle absolute inset-[30%] rounded-full border-4 border-zinc-400">
            {[0, 60, 120].map((deg) => (
              <span
                key={deg}
                className="absolute top-1/2 left-1/2 h-2.5 w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-300"
                style={{ rotate: `${deg}deg` }}
              />
            ))}
            <span className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-200 ring-4 ring-zinc-600" />
          </div>
        </div>
      </div>
      {COINS.map((c, i) => (
        <span
          key={i}
          className="coin pointer-events-none absolute top-0"
          style={{
            left: `${c.left}%`,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
            width: c.size,
            height: c.size,
          }}
          aria-hidden
        >
          {c.gem ? (
            <span className="block size-full bg-linear-to-br from-cyan-100 via-cyan-300 to-sky-600 [clip-path:polygon(50%_0,100%_38%,50%_100%,0_38%)]" />
          ) : (
            <span className="block size-full rounded-full bg-[radial-gradient(circle_at_35%_30%,_#fff3b0,_#f5c542_45%,_#b07d12)] shadow-[inset_0_0_0_2px_rgba(120,80,0,0.55)]" />
          )}
        </span>
      ))}
    </>
  );
}

function Lose() {
  return (
    <>
      <div className="alarm-flash absolute inset-0" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[200vmax] -translate-x-1/2 -translate-y-1/2">
        <div className="siren-beam size-full bg-[conic-gradient(from_0deg,_rgba(255,40,40,0.35)_0deg,_transparent_40deg,_transparent_180deg,_rgba(60,120,255,0.3)_180deg,_transparent_220deg)]" />
      </div>
      <div className="relative text-center">
        <Siren className="mx-auto size-16 text-alarm drop-shadow-[0_0_20px_rgba(255,59,59,0.8)]" />
        <p className="mt-3 font-mono text-5xl font-black tracking-[0.25em] text-white">BUSTED</p>
        <p className="mt-2 text-zinc-300">The vault stays shut today.</p>
      </div>
      <div className="jail-bars pointer-events-none absolute inset-0 flex justify-around px-6" aria-hidden>
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className="h-full w-3 rounded-full bg-linear-to-r from-zinc-500 via-zinc-300 to-zinc-600 shadow-[0_0_12px_rgba(0,0,0,0.8)] sm:w-4"
          />
        ))}
      </div>
    </>
  );
}
