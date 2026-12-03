"use client";

import { DIALS, getDial, type DialId } from "@/lib/game";
import { Lock } from "lucide-react";
import type { KeyboardEvent } from "react";

interface VaultDialProps {
  value: DialId;
  onChange: (id: DialId) => void;
  disabled?: boolean;
}

const ANGLES: Record<DialId, number> = { safe: -60, bold: 0, allin: 60 };
const TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

export default function VaultDial({ value, onChange, disabled = false }: VaultDialProps) {
  const dial = getDial(value);
  const idx = DIALS.findIndex((d) => d.id === value);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(DIALS[Math.min(DIALS.length - 1, idx + 1)].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(DIALS[Math.max(0, idx - 1)].id);
    }
  };

  const danger = value === "allin" ? "text-alarm" : value === "bold" ? "text-orange-300" : "text-emerald-300";

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-5">
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange(DIALS[(idx + 1) % DIALS.length].id)}
        aria-label={`Risk dial: ${dial.label}. Click to turn.`}
        className="group relative size-28 shrink-0 rounded-full disabled:cursor-not-allowed"
      >
        <svg viewBox="0 0 120 120" className="size-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]">
          <defs>
            <radialGradient id="dial-face" cx="40%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#5a6478" />
              <stop offset="55%" stopColor="#2d3546" />
              <stop offset="100%" stopColor="#151a24" />
            </radialGradient>
            <linearGradient id="dial-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8a94a8" />
              <stop offset="100%" stopColor="#2b3142" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="58" fill="url(#dial-ring)" />
          <circle cx="60" cy="60" r="52" fill="#0f131b" />
          {TICKS.map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="10"
              x2="60"
              y2={deg % 30 === 0 ? 17 : 14}
              stroke={deg % 30 === 0 ? "#9aa3b5" : "#4b5468"}
              strokeWidth={deg % 30 === 0 ? 1.6 : 1}
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
          {DIALS.map((d) => (
            <circle
              key={d.id}
              cx="60"
              cy="22"
              r="3"
              transform={`rotate(${ANGLES[d.id]} 60 60)`}
              fill={d.id === value ? "#f5c542" : "#3a4458"}
            />
          ))}
          <g
            style={{
              transform: `rotate(${ANGLES[value]}deg)`,
              transformOrigin: "60px 60px",
              transition: "transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <circle cx="60" cy="60" r="34" fill="url(#dial-face)" stroke="#11151d" strokeWidth="2" />
            {Array.from({ length: 24 }, (_, i) => (
              <line
                key={i}
                x1="60"
                y1="27"
                x2="60"
                y2="31"
                stroke="#1a1f2a"
                strokeWidth="2"
                transform={`rotate(${i * 15} 60 60)`}
              />
            ))}
            <path d="M60 30 L64 42 L56 42 Z" fill="#f5c542" />
          </g>
          <circle cx="60" cy="60" r="9" fill="#11151d" stroke="#5a6478" strokeWidth="1.5" />
        </svg>
        <Lock className="pointer-events-none absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 text-zinc-400" />
      </button>

      <div
        role="radiogroup"
        aria-label="Risk dial"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={onKey}
        className="flex flex-col gap-2 text-center outline-none sm:text-left"
      >
        <div className="flex justify-center gap-1.5 sm:justify-start">
          {DIALS.map((d) => (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={d.id === value}
              tabIndex={-1}
              disabled={disabled}
              onClick={() => onChange(d.id)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold tracking-wider uppercase ring-1 transition disabled:cursor-not-allowed disabled:opacity-60 ${
                d.id === value
                  ? "bg-gold text-black ring-gold"
                  : "bg-white/5 text-zinc-300 ring-white/10 hover:bg-white/10"
              }`}
            >
              {d.label} ×{d.multiplier}
            </button>
          ))}
        </div>
        <p className={`text-sm ${danger}`}>{dial.blurb}</p>
      </div>
    </div>
  );
}
