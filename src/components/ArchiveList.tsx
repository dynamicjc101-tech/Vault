"use client";

import { dateForDay, getDailyVault, getDayNumber } from "@/lib/game";
import { loadHistory, type History } from "@/lib/history";
import { ArrowLeft, ArrowRight, CalendarDays, LockKeyhole, LockKeyholeOpen, Siren } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

function formatDate(day: number): string {
  return dateForDay(day).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

/** Every vault so far, newest first, with this device's result on each. */
export default function ArchiveList() {
  const [today, setToday] = useState<number | null>(null);
  const [history, setHistory] = useState<History>({});

  // Dates and saves only exist in the browser.
  useEffect(() => {
    setToday(getDayNumber());
    setHistory(loadHistory());
  }, []);

  if (today === null) {
    return (
      <main className="flex min-h-dvh items-center justify-center">
        <CalendarDays className="size-10 animate-pulse text-gold/60" aria-label="Loading" />
      </main>
    );
  }

  const past = Array.from({ length: today - 1 }, (_, i) => today - 1 - i);
  const played = past.filter((d) => history[d]);
  const cracked = played.filter((d) => history[d].cracked).length;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-5 px-4 py-5 sm:py-8">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-gold-metal font-display text-2xl leading-none tracking-[0.16em] whitespace-nowrap sm:text-3xl">
            PAST VAULTS
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Every vault stays open. Past heists don’t count toward your streak.
          </p>
        </div>
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-xs font-bold tracking-wider text-zinc-300 uppercase ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="size-4" /> Today
        </Link>
      </header>

      {past.length > 0 && (
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            ["Vaults so far", past.length],
            ["Played", played.length],
            ["Cracked", cracked],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-black/30 py-2.5 ring-1 ring-white/5">
              <p className="text-gold-metal font-display text-2xl">{value}</p>
              <p className="text-[10px] tracking-wider text-zinc-500 uppercase">{label}</p>
            </div>
          ))}
        </div>
      )}

      <ol className="space-y-2.5">
        <VaultRow day={today} label="Today" href="/" entry={history[today]} index={0} />
        {past.map((d, i) => (
          <VaultRow key={d} day={d} label={formatDate(d)} href={`/vault/${d}`} entry={history[d]} index={i + 1} />
        ))}
      </ol>

      {past.length === 0 && (
        <p className="text-center text-sm text-zinc-500">Today’s vault is the first one. Come back tomorrow for the archive.</p>
      )}
    </main>
  );
}

function VaultRow({
  day,
  label,
  href,
  entry,
  index,
}: {
  day: number;
  label: string;
  href: string;
  entry?: { score: number; cracked: boolean };
  index: number;
}) {
  const prompts = getDailyVault(day).stages.map((s) => s.prompt);
  return (
    <li className="anim-row" style={{ animationDelay: `${Math.min(index, 12) * 50}ms` }}>
      <Link
        href={href}
        className="panel group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-gold/40"
      >
        <div className="w-16 shrink-0 text-center">
          <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">No.</p>
          <p className="text-gold-metal font-display text-3xl leading-none">{day}</p>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">{label}</p>
          <ul className="mt-1 space-y-0.5 text-sm text-zinc-300">
            {prompts.map((p) => (
              <li key={p} className="truncate">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="shrink-0 text-right">
          {entry ? (
            <>
              <p
                className={`flex items-center justify-end gap-1 font-mono text-[10px] font-bold tracking-[0.2em] uppercase ${
                  entry.cracked ? "text-emerald-300" : "text-alarm"
                }`}
              >
                {entry.cracked ? <LockKeyholeOpen className="size-3.5" /> : <Siren className="size-3.5" />}
                {entry.cracked ? "Cracked" : "Busted"}
              </p>
              <p className="text-gold-metal font-display text-2xl">{entry.score}</p>
            </>
          ) : (
            <span className="btn-gold flex items-center gap-1 rounded-lg px-3 py-2 font-mono text-xs font-bold tracking-wider text-black uppercase">
              <LockKeyhole className="size-3.5" /> Play
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </Link>
    </li>
  );
}
