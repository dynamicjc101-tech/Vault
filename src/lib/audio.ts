/**
 * Synthesized Web Audio sound effects. No audio files are loaded.
 * Every call is safe on the server and on browsers without Web Audio.
 */

type Wave = OscillatorType;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;

export function setMuted(value: boolean): void {
  muted = value;
}

export function isMuted(): boolean {
  return muted;
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

interface ToneOpts {
  freq: number;
  dur: number;
  type?: Wave;
  gain?: number;
  at?: number;
  slideTo?: number;
}

function tone({ freq, dur, type = "sine", gain = 0.3, at = 0, slideTo }: ToneOpts): void {
  const ac = getCtx();
  if (!ac || !master || muted) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(dur: number, gain = 0.2, at = 0, filterFreq = 1200, filterType: BiquadFilterType = "lowpass"): void {
  const ac = getCtx();
  if (!ac || !master || muted) return;
  const t0 = ac.currentTime + at;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = filterFreq;
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

export const sfx = {
  /** Dial detent click. */
  tick(): void {
    noise(0.03, 0.25, 0, 3500, "highpass");
    tone({ freq: 1800, dur: 0.03, type: "square", gain: 0.05 });
  },
  /** Soft reel tick while a rarity rolls down. */
  roll(): void {
    tone({ freq: 2400, dur: 0.018, type: "square", gain: 0.035 });
  },
  /** Tier badge lands. `rank` runs 0 (Pocket Change) to 5 (Crown Jewel): rarer rings brighter. */
  stamp(rank: number): void {
    noise(0.07, 0.3, 0, 900);
    tone({ freq: 110, dur: 0.12, type: "sine", gain: 0.25, slideTo: 70 });
    for (let i = 0; i < Math.min(rank, 5); i++) {
      tone({ freq: 1047 * Math.pow(1.26, i), dur: 0.22, type: "triangle", gain: 0.07, at: 0.05 + i * 0.05 });
    }
  },
  /** One coin dropping onto the pile as gold counts up. */
  coin(): void {
    tone({ freq: 2600 + Math.random() * 900, dur: 0.06, type: "sine", gain: 0.05 });
  },
  /** Generic UI press. */
  click(): void {
    tone({ freq: 660, dur: 0.06, type: "triangle", gain: 0.12 });
  },
  /** Gentle nudge for "Did you mean…?". */
  hint(): void {
    tone({ freq: 520, dur: 0.09, type: "sine", gain: 0.15 });
    tone({ freq: 780, dur: 0.12, type: "sine", gain: 0.12, at: 0.08 });
  },
  /** Off-the-board guess. */
  wrong(): void {
    tone({ freq: 180, dur: 0.22, type: "sawtooth", gain: 0.18, slideTo: 110 });
    noise(0.12, 0.12, 0, 600);
  },
  /** Burned letter refused. */
  burn(): void {
    noise(0.45, 0.25, 0, 900, "bandpass");
    tone({ freq: 300, dur: 0.35, type: "sawtooth", gain: 0.06, slideTo: 90 });
  },
  /** Lock opens. */
  unlock(): void {
    noise(0.05, 0.3, 0, 2500, "highpass");
    tone({ freq: 140, dur: 0.12, type: "square", gain: 0.12, at: 0.02 });
    [784, 988, 1319].forEach((f, i) => tone({ freq: f, dur: 0.25, type: "triangle", gain: 0.16, at: 0.12 + i * 0.07 }));
  },
  /** Alarm tripped or lock jammed. */
  alarm(): void {
    for (let i = 0; i < 4; i++) {
      tone({ freq: 880, dur: 0.18, type: "square", gain: 0.1, at: i * 0.36 });
      tone({ freq: 660, dur: 0.18, type: "square", gain: 0.1, at: i * 0.36 + 0.18 });
    }
  },
  /** Steel doors slam shut (lock jammed). */
  slam(): void {
    noise(0.12, 0.35, 0, 3000, "highpass");
    noise(0.7, 0.45, 0.02, 220);
    tone({ freq: 70, dur: 0.6, type: "sine", gain: 0.35, at: 0.02, slideTo: 38 });
    tone({ freq: 1400, dur: 0.05, type: "square", gain: 0.05, at: 0.62 });
  },
  /** Vault door swings open. */
  win(): void {
    noise(1.4, 0.18, 0, 160);
    tone({ freq: 55, dur: 1.2, type: "sawtooth", gain: 0.12, slideTo: 40 });
    [523, 659, 784, 1047, 1319].forEach((f, i) =>
      tone({ freq: f, dur: 0.5, type: "triangle", gain: 0.14, at: 1.0 + i * 0.09 }),
    );
    for (let i = 0; i < 10; i++) {
      tone({ freq: 2200 + ((i * 397) % 1400), dur: 0.08, type: "sine", gain: 0.06, at: 1.5 + i * 0.07 });
    }
  },
  /** Busted. */
  lose(): void {
    for (let i = 0; i < 3; i++) {
      tone({ freq: 600, dur: 0.6, type: "sawtooth", gain: 0.08, at: i * 0.6, slideTo: 1000 });
    }
    tone({ freq: 220, dur: 0.6, type: "square", gain: 0.1, at: 1.9, slideTo: 110 });
  },
};
