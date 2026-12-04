"use client";

import AlphabetTracker from "@/components/AlphabetTracker";
import Celebration from "@/components/Celebration";
import HowToPlayModal from "@/components/HowToPlayModal";
import LockOverlay, { type LockFx } from "@/components/LockOverlay";
import StageView, { type Feedback } from "@/components/StageView";
import SummaryModal from "@/components/SummaryModal";
import { isMuted, setMuted, sfx } from "@/lib/audio";
import {
  EMPTY_STATS,
  MAX_PICKS,
  STAGE_COUNT,
  formatCountdown,
  getDailyVault,
  promptIdsForDay,
  getDayNumber,
  isCracked,
  isFinished,
  meetsDial,
  msUntilNextVault,
  newGame,
  percentileOf,
  recordResult,
  simulateField,
  stagePoints,
  topLabel,
  totalScore,
  type DialId,
  type GameState,
  type StageResult,
  type Stats,
} from "@/lib/game";
import { matchAnswer, type MatchResult } from "@/lib/match";
import { applyStats } from "@/lib/rarity";
import { fetchStats, remoteEnabled, sendAnswer, sendMiss, sendReport } from "@/lib/remote";
import { saveHistory } from "@/lib/history";
import { useRollingNumber } from "@/lib/useCountUp";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CircleHelp,
  Clock,
  Coins,
  LockKeyhole,
  LockKeyholeOpen,
  RotateCcw,
  Siren,
  Trophy,
  Vault,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

const GAME_KEY = "the-vault:game";
/** Archive vaults each keep their own save, so they never clobber today's. */
const ARCHIVE_PREFIX = "the-vault:archive:";
const STATS_KEY = "the-vault:stats";
const MUTE_KEY = "the-vault:muted";
const HELP_KEY = "the-vault:seen-help";

function saveKey(day: number, archive: boolean): string {
  return archive ? `${ARCHIVE_PREFIX}${day}` : GAME_KEY;
}

function loadGame(day: number, archive = false): GameState {
  try {
    const raw = localStorage.getItem(saveKey(day, archive));
    if (raw) {
      const g = JSON.parse(raw) as GameState;
      if (
        g.day === day &&
        Array.isArray(g.promptIds) &&
        g.promptIds.join(",") === promptIdsForDay(day).join(",") &&
        Array.isArray(g.results) &&
        g.results.length === STAGE_COUNT &&
        Array.isArray(g.dials) &&
        Array.isArray(g.picksUsed) &&
        Array.isArray(g.misses) &&
        Array.isArray(g.burned)
      ) {
        return { ...g, ended: Boolean(g.ended) };
      }
    }
  } catch {
    /* corrupted save — start fresh */
  }
  return newGame(day);
}

function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return { ...EMPTY_STATS, ...(JSON.parse(raw) as Partial<Stats>) };
  } catch {
    /* ignore */
  }
  return EMPTY_STATS;
}

interface GameProps {
  /** Play a past vault instead of today's. It doesn't count toward stats or streaks. */
  archiveDay?: number;
}

export default function Game({ archiveDay }: GameProps = {}) {
  const isArchive = archiveDay !== undefined;
  const [day, setDay] = useState<number | null>(null);
  const [game, setGame] = useState<GameState | null>(null);
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);
  const [muted, setMutedState] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [celebrate, setCelebrate] = useState<"win" | "lose" | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const [lockFx, setLockFx] = useState<LockFx | null>(null);
  const [lockFxId, setLockFxId] = useState(0);
  /** Gold just won, floated up off the counter once the lock overlay closes. */
  const [gain, setGain] = useState<{ id: number; points: number } | null>(null);
  const [now, setNow] = useState(0);

  // Everything date- and storage-dependent is loaded after mount so the
  // server render and the first client render match.
  useEffect(() => {
    const today = getDayNumber();
    if (archiveDay !== undefined && (!Number.isInteger(archiveDay) || archiveDay < 1 || archiveDay >= today)) {
      // Today's vault (or one that hasn't opened yet) lives on the home page.
      window.location.replace("/");
      return;
    }
    const d = archiveDay ?? today;
    const loaded = loadGame(d, archiveDay !== undefined);
    if (isFinished(loaded)) saveHistory(d, { score: totalScore(loaded), cracked: isCracked(loaded) });
    setDay(d);
    setGame(loaded);
    setStats(loadStats());
    const m = localStorage.getItem(MUTE_KEY) === "1";
    setMuted(m);
    setMutedState(m);
    if (archiveDay === undefined && !localStorage.getItem(HELP_KEY)) {
      setShowHelp(true);
      localStorage.setItem(HELP_KEY, "1");
    }
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [archiveDay]);

  useEffect(() => {
    if (game) localStorage.setItem(saveKey(game.day, isArchive), JSON.stringify(game));
  }, [game, isArchive]);

  useEffect(() => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  // Real answer counts, fetched once per day before the first answer is banked
  // and then fixed for the whole game (saved with it).
  const promptKey = day === null ? null : promptIdsForDay(day).join(",");
  const needsStats = game !== null && game.stats === undefined && game.results.every((r) => r === null);
  useEffect(() => {
    if (!needsStats || promptKey === null) return;
    let cancelled = false;
    void fetchStats(promptKey.split(",")).then((s) => {
      if (cancelled) return;
      setGame((g) => (g && g.stats === undefined && g.results.every((r) => r === null) ? { ...g, stats: s } : g));
    });
    return () => {
      cancelled = true;
    };
  }, [needsStats, promptKey]);

  const gameStats = game?.stats;
  const daily = useMemo(
    () => (day === null ? null : applyStats(getDailyVault(day), gameStats)),
    [day, gameStats],
  );
  const field = useMemo(() => (daily ? simulateField(daily) : []), [daily]);

  const score = game ? totalScore(game) : 0;
  // The counter waits behind the lock overlay, then rolls up to the new total.
  const { value: shownScore, rolling } = useRollingNumber(score, lockFx !== null);
  const finished = game ? isFinished(game) : false;
  const percentile = useMemo(() => percentileOf(score, field), [score, field]);
  const countdown = formatCountdown(msUntilNextVault(new Date(now || Date.now())));
  const liveDay = now ? getDayNumber(new Date(now)) : day;
  const newVaultReady = !isArchive && day !== null && liveDay !== null && liveDay !== day;

  const closeLockFx = useCallback(() => setLockFx(null), []);

  const showLockFx = (fx: LockFx) => {
    setLockFx(fx);
    setLockFxId((n) => n + 1);
  };

  const endCelebration = useCallback(() => {
    setCelebrate(null);
    setShowSummary(true);
  }, []);

  useEffect(() => {
    if (!celebrate) return;
    const t = window.setTimeout(endCelebration, 4800);
    return () => window.clearTimeout(t);
  }, [celebrate, endCelebration]);

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(null), 800);
    return () => window.clearTimeout(t);
  }, [flash]);

  if (!game || !daily || day === null) {
    return (
      <main className="flex min-h-dvh items-center justify-center">
        <Vault className="size-10 animate-pulse text-gold/60" aria-label="Loading" />
      </main>
    );
  }

  const stageIdx = game.stage;
  const stage = daily.stages[stageIdx];
  const result = game.results[stageIdx];

  const commitResult = (next: GameState, r: StageResult) => {
    const results = [...next.results];
    results[stageIdx] = r;
    const updated = { ...next, results };
    setGame(updated);
    setFeedback(null);
    if (isFinished(updated)) {
      saveHistory(day, { score: totalScore(updated), cracked: isCracked(updated) });
      if (!isArchive) setStats((prev) => recordResult(prev, day, isCracked(updated), totalScore(updated)));
    }
  };

  const handleSubmit = (text: string): MatchResult["kind"] => {
    if (result) return "empty";
    const m = matchAnswer(text, stage.answers, new Set(game.burned));
    switch (m.kind) {
      case "empty":
        return m.kind;
      case "burned":
        sfx.burn();
        setShakeKey((k) => k + 1);
        setFeedback({ kind: "burned", letter: m.letter, name: m.answer.name });
        return m.kind;
      case "suggest":
        sfx.hint();
        setFeedback({ kind: "suggest", text: text.trim(), suggestions: m.suggestions });
        return m.kind;
      case "miss": {
        // Archive plays stay local: the live answer counts are for each day's own crowd.
        if (!isArchive) sendMiss({ day, promptId: daily.stages[stageIdx].id, guess: text });
        const picksUsed = [...game.picksUsed];
        picksUsed[stageIdx] += 1;
        const misses = game.misses.map((list, i) => (i === stageIdx ? [...list, text.trim()] : list));
        const next = { ...game, picksUsed, misses };
        if (picksUsed[stageIdx] >= MAX_PICKS) {
          sfx.slam();
          showLockFx({ kind: "jammed" });
          commitResult(next, { status: "jammed", dial: game.dials[stageIdx], points: 0 });
        } else {
          sfx.wrong();
          setShakeKey((k) => k + 1);
          setGame(next);
          setFeedback({ kind: "miss", text: text.trim(), picksLeft: MAX_PICKS - picksUsed[stageIdx] });
        }
        return m.kind;
      }
      case "match": {
        const dial = game.dials[stageIdx];
        const ok = meetsDial(m.answer.rarity, dial);
        const label = m.answer.label;
        const points = stagePoints(m.answer.rarity, dial);
        if (!isArchive) sendAnswer({
          day,
          promptId: daily.stages[stageIdx].id,
          stage: stageIdx,
          answer: m.answer.name,
          dial,
          status: ok ? "open" : "alarm",
        });
        if (ok) {
          sfx.unlock();
          showLockFx({ kind: "open", answer: m.answer.name, rarity: m.answer.rarity, dial, points, label });
          setGain({ id: Date.now(), points });
        } else {
          sfx.alarm();
          showLockFx({ kind: "alarm", answer: m.answer.name, rarity: m.answer.rarity, dial });
        }
        setFlash(m.answer.letter);
        commitResult(
          { ...game, burned: [...game.burned, m.answer.letter] },
          {
            status: ok ? "open" : "alarm",
            dial,
            points,
            answer: m.answer.name,
            rarity: m.answer.rarity,
            label,
          },
        );
        return m.kind;
      }
    }
  };

  const handleDial = (id: DialId) => {
    if (result || id === game.dials[stageIdx]) return;
    sfx.tick();
    const dials = [...game.dials];
    dials[stageIdx] = id;
    setGame({ ...game, dials });
  };

  const handleNext = () => {
    sfx.click();
    if (stageIdx < STAGE_COUNT - 1) {
      setGame({ ...game, stage: stageIdx + 1 });
      setFeedback(null);
      return;
    }
    const cracked = isCracked(game);
    setGame({ ...game, ended: true });
    setCelebrate(cracked ? "win" : "lose");
    if (cracked) sfx.win();
    else sfx.lose();
  };

  const toggleMute = () => {
    const m = !isMuted();
    setMuted(m);
    setMutedState(m);
    localStorage.setItem(MUTE_KEY, m ? "1" : "0");
    if (!m) sfx.click();
  };

  const loadNewVault = () => {
    const d = getDayNumber();
    setDay(d);
    setGame(loadGame(d));
    setFeedback(null);
    setShowSummary(false);
  };

  const showDone = finished && game.ended;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-5 px-4 py-5 sm:py-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="anim-glow flex size-11 items-center justify-center rounded-xl bg-gold/10 ring-1 ring-gold/40">
            <Vault className="size-6 text-gold" />
          </div>
          <div>
            <h1 className="text-gold-metal font-display text-xl leading-none tracking-[0.14em] whitespace-nowrap sm:text-2xl sm:tracking-[0.22em]">THE VAULT</h1>
            <p className="font-mono text-xs text-zinc-500">
              No. {day}
              {isArchive && <span className="text-gold/80"> · Archive</span>}
            </p>
          </div>
        </div>
        <nav className="flex items-center sm:gap-1">
          <Link
            href="/archive"
            aria-label="Past vaults"
            title="Past vaults"
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white sm:p-2"
          >
            <CalendarDays className="size-5" />
          </Link>
          <IconButton label="How to play" onClick={() => setShowHelp(true)}>
            <CircleHelp className="size-5" />
          </IconButton>
          <IconButton label="Results" onClick={() => setShowSummary(true)} disabled={!finished}>
            <Trophy className="size-5" />
          </IconButton>
          <IconButton label={muted ? "Unmute" : "Mute"} onClick={toggleMute}>
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </IconButton>
        </nav>
      </header>

      {isArchive && (
        <div className="anim-fade-up flex items-center justify-between gap-3 rounded-xl bg-gold/10 px-4 py-2.5 text-sm ring-1 ring-gold/30">
          <span className="text-zinc-300">Past vault. It won’t count toward your streak.</span>
          <Link href="/" className="flex shrink-0 items-center gap-1 font-semibold text-gold hover:underline">
            <ArrowLeft className="size-4" /> Today
          </Link>
        </div>
      )}

      {newVaultReady && (
        <button
          onClick={loadNewVault}
          className="anim-fade-up flex items-center justify-center gap-2 rounded-xl bg-gold/15 py-2.5 text-sm font-semibold text-gold ring-1 ring-gold/40 transition hover:bg-gold/25"
        >
          <RotateCcw className="size-4" /> A new vault is ready — load it
        </button>
      )}

      <div className="flex items-center justify-between rounded-2xl bg-black/30 px-4 py-3 ring-1 ring-white/5">
        <div className="flex items-center gap-3">
          {game.results.map((r, i) => (
            <LockBadge
              key={i}
              result={lockFx && i === stageIdx ? null : r}
              active={!finished && i === stageIdx}
              index={i}
            />
          ))}
        </div>
        <div className="relative text-right">
          <p className="flex items-center justify-end gap-1 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
            <Coins className={`size-3 text-gold ${rolling ? "animate-bounce" : ""}`} /> Gold
          </p>
          <p
            className={`text-gold-metal origin-right font-display text-3xl leading-tight tabular-nums transition-transform duration-200 ${
              rolling ? "scale-110" : ""
            }`}
          >
            {shownScore}
          </p>
          {gain && gain.points > 0 && !lockFx && (
            <span
              key={gain.id}
              className="anim-float-up pointer-events-none absolute top-6 -left-14 font-mono text-sm font-bold text-gold"
            >
              +{gain.points}
            </span>
          )}
        </div>
      </div>

      {showDone ? (
        <section className="panel rivets anim-pop relative rounded-2xl p-6 text-center">
          <p
            className={`font-display text-5xl tracking-[0.18em] ${isCracked(game) ? "text-gold-metal" : "text-alarm-metal"}`}
          >
            {isCracked(game) ? "CRACKED" : "BUSTED"}
          </p>
          <p className="mt-2 text-zinc-300">
            {score} gold · <span className="text-gold">{topLabel(percentile)}</span> of today’s crews
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => setShowSummary(true)}
              className="flex items-center gap-2 btn-gold rounded-xl px-5 py-3 font-mono text-sm font-bold tracking-wider text-black uppercase transition hover:brightness-110"
            >
              <Trophy className="size-4" /> View the haul
            </button>
            {isArchive ? (
              <Link
                href="/archive"
                className="flex items-center gap-1.5 font-mono text-sm text-zinc-300 transition hover:text-white"
              >
                <CalendarDays className="size-4" /> More past vaults
              </Link>
            ) : (
              <span className="flex items-center gap-1.5 font-mono text-sm text-zinc-400">
                <Clock className="size-4" /> Next vault in {countdown}
              </span>
            )}
          </div>
        </section>
      ) : (
        <StageView
          key={`stage-${stageIdx}`}
          stage={stage}
          dial={game.dials[stageIdx]}
          onDial={handleDial}
          picksUsed={game.picksUsed[stageIdx]}
          misses={game.misses[stageIdx]}
          result={result}
          feedback={feedback}
          shakeKey={shakeKey}
          onSubmit={handleSubmit}
          onNext={handleNext}
          onReport={
            remoteEnabled && !isArchive
              ? (guess: string) => sendReport({ day, promptId: daily.stages[stageIdx].id, stage: stageIdx, guess })
              : undefined
          }
        />
      )}

      <AlphabetTracker burned={game.burned} flash={flash} />

      <footer className="mt-auto pt-2 text-center font-mono text-[11px] text-zinc-600">
        Rarity = share of players who gave that answer. New vault every midnight.
      </footer>

      <HowToPlayModal open={showHelp} onClose={() => setShowHelp(false)} />
      {finished && (
        <SummaryModal
          open={showSummary}
          onClose={() => setShowSummary(false)}
          game={game}
          daily={daily}
          field={field}
          percentile={percentile}
          stats={stats}
          countdown={countdown}
          archive={isArchive}
        />
      )}
      {lockFx && <LockOverlay key={`fx-${lockFxId}`} fx={lockFx} onDone={closeLockFx} />}
      {celebrate && <Celebration outcome={celebrate} score={score} onDone={endCelebration} />}
    </main>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-30 sm:p-2"
    >
      {children}
    </button>
  );
}

function LockBadge({ result, active, index }: { result: StageResult | null; active: boolean; index: number }) {
  const base = "flex size-10 items-center justify-center rounded-xl ring-1 transition";
  if (result?.status === "open") {
    return (
      <span className={`${base} anim-badge-open bg-emerald-500/15 text-emerald-300 ring-emerald-400/50`} title={`Lock ${index + 1}: open`}>
        <LockKeyholeOpen className="size-5" />
      </span>
    );
  }
  if (result?.status === "alarm") {
    return (
      <span className={`${base} anim-badge-alarm bg-red-500/15 text-alarm ring-red-400/50`} title={`Lock ${index + 1}: alarm`}>
        <Siren className="size-5" />
      </span>
    );
  }
  if (result?.status === "jammed") {
    return (
      <span className={`${base} anim-badge-jammed bg-zinc-500/15 text-zinc-500 ring-zinc-500/40`} title={`Lock ${index + 1}: jammed`}>
        <LockKeyhole className="size-5" />
      </span>
    );
  }
  return (
    <span
      className={`${base} ${active ? "anim-glow bg-gold/10 text-gold ring-gold/60" : "bg-white/5 text-zinc-600 ring-white/10"}`}
      title={`Lock ${index + 1}`}
    >
      <LockKeyhole className="size-5" />
    </span>
  );
}
