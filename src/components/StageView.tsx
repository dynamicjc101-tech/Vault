"use client";

import VaultDial from "@/components/VaultDial";
import {
  MAX_PICKS,
  STAGE_COUNT,
  basePointsFor,
  formatRarity,
  getDial,
  tierForAnswer,
  type DialId,
  type Stage,
  type StageResult,
} from "@/lib/game";
import { normalize, type Answer, type MatchResult } from "@/lib/match";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Flag,
  Flame,
  KeyRound,
  LockKeyhole,
  LockKeyholeOpen,
  Siren,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

export type Feedback =
  | { kind: "miss"; text: string; picksLeft: number }
  | { kind: "burned"; letter: string; name: string }
  | { kind: "suggest"; text: string; suggestions: Answer[] }
  | { kind: "typo"; text: string; name: string };

interface StageViewProps {
  stage: Stage;
  dial: DialId;
  onDial: (id: DialId) => void;
  picksUsed: number;
  misses: readonly string[];
  result: StageResult | null;
  feedback: Feedback | null;
  /** Changes on every rejected guess so the input can shake. */
  shakeKey: number;
  /** Returns what the guess turned out to be, so a "did you mean" keeps the text. */
  onSubmit: (text: string) => MatchResult["kind"];
  onNext: () => void;
  /** "This should count": send a missed guess for review. Absent when offline. */
  onReport?: (guess: string) => void;
}

export default function StageView({
  stage,
  dial,
  onDial,
  picksUsed,
  misses,
  result,
  feedback,
  shakeKey,
  onSubmit,
  onNext,
  onReport,
}: StageViewProps) {
  const [text, setText] = useState("");
  const [reported, setReported] = useState<ReadonlySet<string>>(() => new Set());
  const inputRef = useRef<HTMLInputElement>(null);
  const [shaking, setShaking] = useState(false);
  const lastShake = useRef(shakeKey);

  useEffect(() => {
    if (shakeKey === lastShake.current) return;
    lastShake.current = shakeKey;
    setShaking(true);
    const t = window.setTimeout(() => setShaking(false), 420);
    return () => window.clearTimeout(t);
  }, [shakeKey]);

  useEffect(() => {
    if (!result) inputRef.current?.focus();
  }, [result, stage.index]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    // Enter again on the same text takes the top "did you mean".
    if (feedback?.kind === "suggest" && normalize(text) === normalize(feedback.text)) {
      onSubmit(feedback.suggestions[0].name);
      setText("");
      return;
    }
    if (onSubmit(text) !== "suggest") setText("");
  };

  const report = onReport
    ? (guess: string) => {
        if (reported.has(guess)) return;
        onReport(guess);
        setReported((s) => new Set(s).add(guess));
      }
    : undefined;

  const picksLeft = MAX_PICKS - picksUsed;
  const isLast = stage.index === STAGE_COUNT - 1;

  return (
    <section className="panel rivets relative overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="mb-1 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
        <span>
          Lock {stage.index + 1} / {STAGE_COUNT}
        </span>
        {!result && (
          <span className="flex items-center gap-1" aria-label={`${picksLeft} picks left`}>
            {Array.from({ length: MAX_PICKS }, (_, i) => (
              <KeyRound
                key={i}
                className={`size-4 ${i < picksLeft ? "text-gold" : "text-zinc-700"}`}
                aria-hidden
              />
            ))}
          </span>
        )}
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{stage.prompt}</h2>
      <p className="mt-1 text-sm text-zinc-400">{stage.hint}</p>

      {result ? (
        <Reveal stage={stage} result={result} onNext={onNext} isLast={isLast}>
          {result.status === "jammed" && <Misses misses={misses} reported={reported} onReport={report} />}
        </Reveal>
      ) : (
        <div className="mt-6 space-y-6">
          <VaultDial value={dial} onChange={onDial} />

          <form onSubmit={submit} className={`flex gap-2 ${shaking ? "anim-shake" : ""}`}>
            <label htmlFor="answer" className="sr-only">
              Your answer
            </label>
            <input
              id="answer"
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={60}
              placeholder="Your rarest answer…"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-lg text-white placeholder:text-zinc-600 focus:border-gold/70 focus:ring-2 focus:ring-gold/30 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="flex items-center gap-1.5 rounded-xl bg-gold px-5 font-mono text-sm font-bold tracking-wider text-black uppercase transition hover:brightness-110 active:scale-95 disabled:opacity-40"
            >
              <KeyRound className="size-4" /> Crack
            </button>
          </form>

          <FeedbackLine
            feedback={feedback}
            onPick={(name) => {
              onSubmit(name);
              setText("");
            }}
          />

          <Misses misses={misses} reported={reported} onReport={report} />
        </div>
      )}
    </section>
  );
}

function FeedbackLine({ feedback, onPick }: { feedback: Feedback | null; onPick: (name: string) => void }) {
  if (!feedback) return <div className="min-h-6" />;
  switch (feedback.kind) {
    case "miss":
      return (
        <p key={feedback.text} className="anim-fade-up flex items-center gap-2 text-sm text-red-300">
          <AlertTriangle className="size-4 shrink-0" />
          “{feedback.text}” isn’t on the board. {feedback.picksLeft} pick{feedback.picksLeft === 1 ? "" : "s"} left.
        </p>
      );
    case "burned":
      return (
        <p key={feedback.name} className="anim-fade-up flex items-center gap-2 text-sm text-orange-300">
          <Flame className="size-4 shrink-0" />
          {feedback.name} is on the board, but {feedback.letter} is burned. Try a different letter — no pick lost.
        </p>
      );
    case "typo":
      return (
        <p className="anim-fade-up text-sm text-zinc-400">
          Read “{feedback.text}” as {feedback.name}.
        </p>
      );
    case "suggest":
      return (
        <div key={feedback.text} className="anim-fade-up flex flex-wrap items-center gap-2 text-sm text-sky-200">
          <span>Did you mean</span>
          {feedback.suggestions.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => onPick(s.name)}
              className="rounded-lg bg-sky-500/15 px-2.5 py-1 font-semibold text-sky-100 ring-1 ring-sky-400/40 transition hover:bg-sky-500/30"
            >
              {s.name}
            </button>
          ))}
          <span className="text-zinc-500">? No pick lost.</span>
          <span className="w-full text-xs text-zinc-500">
            Press Enter again for {feedback.suggestions[0].name}.
          </span>
        </div>
      );
  }
}

/** Guesses that weren't on the board, each with a "should count" flag when online. */
function Misses({
  misses,
  reported,
  onReport,
}: {
  misses: readonly string[];
  reported: ReadonlySet<string>;
  onReport?: (guess: string) => void;
}) {
  if (misses.length === 0) return null;
  if (!onReport) {
    return <p className="text-xs text-zinc-500">Off the board: {misses.map((m) => `“${m}”`).join(", ")}</p>;
  }
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
      <span>Off the board:</span>
      {misses.map((m) =>
        reported.has(m) ? (
          <span key={m} className="flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
            <Check className="size-3" /> “{m}” sent for review
          </span>
        ) : (
          <button
            key={m}
            type="button"
            onClick={() => onReport(m)}
            title="Think this should count? Send it for review."
            className="flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-zinc-400 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-zinc-200"
          >
            “{m}” <Flag className="size-3" /> Should count?
          </button>
        ),
      )}
    </div>
  );
}

function Reveal({
  stage,
  result,
  onNext,
  isLast,
  children,
}: {
  stage: Stage;
  result: StageResult;
  onNext: () => void;
  isLast: boolean;
  children?: ReactNode;
}) {
  const dial = getDial(result.dial);
  const byRarity = [...stage.answers].sort((a, b) => b.rarity - a.rarity);
  const common = byRarity.slice(0, 3);
  const rarest = byRarity.slice(-3).reverse();
  const tier = result.rarity !== undefined ? tierForAnswer(result.rarity, result.label) : null;

  return (
    <div className="anim-pop mt-6 space-y-5">
      {result.status === "open" && (
        <div className="flex items-center gap-4 rounded-xl bg-emerald-500/10 p-4 ring-1 ring-emerald-400/40">
          <LockKeyholeOpen className="size-10 shrink-0 text-emerald-300" />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs tracking-[0.2em] text-emerald-300 uppercase">Lock open</p>
            <p className="truncate text-xl font-bold text-white">{result.answer}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-300">
              <span>{formatRarity(result.rarity ?? 0)} of players</span>
              {tier && (
                <span className={`rounded-md px-2 py-0.5 text-xs font-bold ring-1 ${tier.className}`}>
                  {tier.emoji} {tier.name}
                </span>
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-3xl font-bold text-gold">
              +{result.points}
              <span className="ml-1 text-sm font-semibold">gold</span>
            </p>
            <p className="font-mono text-xs text-zinc-400">
              {basePointsFor(result.rarity ?? 100, result.label)} × {dial.multiplier}
            </p>
          </div>
        </div>
      )}

      {result.status === "alarm" && (
        <div className="flex items-center gap-4 rounded-xl bg-red-500/10 p-4 ring-1 ring-red-400/50">
          <Siren className="size-10 shrink-0 text-alarm" />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs tracking-[0.2em] text-red-300 uppercase">Alarm tripped</p>
            <p className="truncate text-xl font-bold text-white">{result.answer}</p>
            <p className="mt-1 text-sm text-zinc-300">
              {formatRarity(result.rarity ?? 0)} of players — too common for {dial.label} (needs {dial.maxRarity}% or
              rarer).
            </p>
          </div>
          <p className="font-mono text-3xl font-bold text-zinc-500">
            +0<span className="ml-1 text-sm font-semibold">gold</span>
          </p>
        </div>
      )}

      {result.status === "jammed" && (
        <div className="flex items-center gap-4 rounded-xl bg-zinc-500/10 p-4 ring-1 ring-zinc-400/40">
          <LockKeyhole className="size-10 shrink-0 text-zinc-400" />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">Lock jammed</p>
            <p className="text-sm text-zinc-300">Out of picks. Nothing you tried was on the board.</p>
          </div>
          <p className="font-mono text-3xl font-bold text-zinc-500">
            +0<span className="ml-1 text-sm font-semibold">gold</span>
          </p>
        </div>
      )}

      {children}

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-black/30 p-3 ring-1 ring-white/5">
          <p className="mb-1.5 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Most common</p>
          {common.map((a) => (
            <p key={a.name} className="flex justify-between gap-2 text-zinc-300">
              <span className="truncate">{a.name}</span>
              <span className="font-mono text-zinc-500">{formatRarity(a.rarity)}</span>
            </p>
          ))}
        </div>
        <div className="rounded-xl bg-black/30 p-3 ring-1 ring-white/5">
          <p className="mb-1.5 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Deepest cuts</p>
          {rarest.map((a) => (
            <p key={a.name} className="flex justify-between gap-2 text-zinc-300">
              <span className="truncate">{a.name}</span>
              <span className="font-mono text-zinc-500">{formatRarity(a.rarity)}</span>
            </p>
          ))}
        </div>
      </div>

      <button
          onClick={onNext}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3 font-mono text-sm font-bold tracking-wider text-black uppercase transition hover:brightness-110 active:scale-[0.98]"
        >
          {isLast ? "See the haul" : "Next lock"} <ArrowRight className="size-4" />
      </button>
    </div>
  );
}
