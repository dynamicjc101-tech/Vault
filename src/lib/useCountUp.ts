"use client";

import { useEffect, useRef, useState } from "react";

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface CountUpOptions {
  from: number;
  to: number;
  /** Length of the roll in ms. */
  duration: number;
  /** Wait before rolling, in ms. */
  delay?: number;
  /** Roll on a log scale, so small numbers get as much screen time as big ones. */
  log?: boolean;
  /** Called about 14 times per roll, more slowly as it settles: a slot-machine tick. */
  onStep?: () => void;
  /** Called once when the number lands. */
  onDone?: () => void;
}

/**
 * A number that rolls from `from` to `to` once, easing out so it slows down as
 * it lands. Starts when the component mounts. Lands at once with reduced motion.
 */
export function useCountUp({ from, to, duration, delay = 0, log = false, onStep, onDone }: CountUpOptions): number {
  const [value, setValue] = useState(from);
  const callbacks = useRef({ onStep, onDone });

  useEffect(() => {
    callbacks.current = { onStep, onDone };
  });

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const dur = reduced ? 0 : duration;
    const wait = reduced ? 0 : delay;
    const a = log ? Math.log(Math.max(from, 1e-3)) : from;
    const b = log ? Math.log(Math.max(to, 1e-3)) : to;
    const stepSize = Math.abs(b - a) / 14;
    let lastStepAt = a;
    let start = 0;
    let raf = 0;

    const frame = (t: number) => {
      if (!start) start = t + wait;
      const p = dur > 0 ? Math.min(1, Math.max(0, (t - start) / dur)) : t >= start ? 1 : 0;
      const eased = 1 - Math.pow(1 - p, 4);
      const x = a + (b - a) * eased;
      setValue(p >= 1 ? to : log ? Math.exp(x) : x);
      if (p > 0 && p < 1 && stepSize > 0 && Math.abs(x - lastStepAt) >= stepSize) {
        lastStepAt = x;
        callbacks.current.onStep?.();
      }
      if (p < 1) raf = requestAnimationFrame(frame);
      else callbacks.current.onDone?.();
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [from, to, duration, delay, log]);

  return value;
}

/**
 * Follows `target`, rolling up to each new value instead of jumping. While
 * `paused`, it holds the last value it showed (e.g. behind a full-screen overlay).
 */
export function useRollingNumber(target: number, paused: boolean, duration = 900): { value: number; rolling: boolean } {
  const [value, setValue] = useState(target);
  const [rolling, setRolling] = useState(false);
  const shown = useRef(target);

  useEffect(() => {
    if (paused || shown.current === target) return;
    const from = shown.current;
    const dur = prefersReducedMotion() ? 0 : duration;
    let start = 0;
    let raf = 0;
    const frame = (t: number) => {
      if (!start) start = t;
      const p = dur > 0 ? Math.min(1, (t - start) / dur) : 1;
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)));
      shown.current = v;
      setValue(v);
      setRolling(p < 1);
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [target, paused, duration]);

  return { value, rolling };
}
