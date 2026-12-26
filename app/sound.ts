// Every sound is generated here, so there are no audio files to download.
// Nothing exists until the visitor turns sound on.
import { renderEngine, type EngineKind } from "./engine";

let ctx: AudioContext | null = null;
let master: GainNode;
let noise: AudioBuffer;
let stopWindow: (() => void) | null = null;
let on = false;

function setup() {
  const c = (ctx = new AudioContext());
  const limit = c.createDynamicsCompressor();
  master = c.createGain();
  master.gain.value = 0;
  master.connect(limit).connect(c.destination);
  noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) c.suspend();
    else if (on) c.resume();
  });
}

/** Filtered noise with its own gain, silent until something is scheduled on it. */
function hush(at: number, duration: number, type: BiquadFilterType, freq: number, q: number) {
  const src = ctx!.createBufferSource(), filter = ctx!.createBiquadFilter(), gain = ctx!.createGain();
  src.buffer = noise;
  src.loop = true;
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  gain.gain.value = 0;
  src.connect(filter).connect(gain).connect(master);
  src.start(at, Math.random());
  src.stop(at + duration);
  return gain;
}

/** A short hit: noise for the knock, or a tone for the ring. */
function hit(at: number, volume: number, freq: number, decay: number, ring = false) {
  let gain: GainNode;
  if (ring) {
    const o = ctx!.createOscillator();
    gain = ctx!.createGain();
    o.frequency.value = freq;
    o.connect(gain).connect(master);
    o.start(at);
    o.stop(at + decay + 0.05);
  } else gain = hush(at, decay + 0.05, "bandpass", freq, 1.2);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0005, at + decay);
}

export function toggleSound(next: boolean) {
  on = next;
  if (!ctx) setup();
  if (on) ctx!.resume();
  master.gain.setTargetAtTime(on ? 0.8 : 0, ctx!.currentTime, 0.08);
}

let stopEngine: (() => void) | null = null;

/** Short takes that always end; a constant drone gets tiring fast. */
export function engine(kind: EngineKind) {
  if (!on || !ctx) return;
  stopEngine?.();
  const data = renderEngine(kind, ctx.sampleRate);
  const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate), src = ctx.createBufferSource(), gain = ctx.createGain();
  buffer.copyToChannel(data, 0);
  src.buffer = buffer;
  gain.gain.value = kind === "boost" ? 0.3 : 0.4;
  src.connect(gain).connect(master);
  src.start();
  stopEngine = () => gain.gain.setTargetAtTime(0, ctx!.currentTime, 0.04);
}

/** Headlight stalk: click, click. */
export function lights(delay = 0) {
  if (!on || !ctx) return;
  [0, 0.17].forEach((d, i) => {
    const at = ctx!.currentTime + delay + d;
    hit(at, 0.9, i ? 2100 : 2600, 0.012);
    hit(at + 0.004, 0.6, i ? 620 : 760, 0.028);
  });
}

/** A roller door rattling for some seconds, ending with a thud. */
export function shutter(delay = 0, duration = 0.7) {
  if (!on || !ctx) return;
  const start = ctx.currentTime + delay;
  for (let t = 0; t < duration; t += 0.045 + Math.random() * 0.02) hit(start + t, 0.4 + Math.random() * 0.3, 900 + Math.random() * 1300, 0.05);
  hit(start + duration, 0.7, 130, 0.22);
}

export function hiss(delay: number, duration: number) {
  if (!on || !ctx) return;
  const start = ctx.currentTime + delay, passes = 3, each = duration / passes;
  for (let i = 0; i < passes; i++) {
    const at = start + i * each, g = hush(at, each, "bandpass", 5200 - i * 350, 0.6).gain;
    g.setValueAtTime(0, at);
    g.linearRampToValueAtTime(0.22, at + 0.05);
    g.setValueAtTime(0.22, at + each - 0.16);
    g.linearRampToValueAtTime(0, at + each - 0.06);
  }
}

/** Panels coming off, or going back on. */
export function clicks() {
  if (!on || !ctx) return;
  [0, 0.13, 0.21, 0.36, 0.5].forEach((d, i) => {
    const at = ctx!.currentTime + d;
    hit(at, 0.3, 2400, 0.03);
    hit(at, 0.05, 1700 + i * 230, 0.14, true);
    hit(at, 0.03, 2950 + i * 310, 0.1, true);
  });
}

/** The electric window. */
export function windowMotor(down: boolean) {
  if (!on || !ctx) return;
  stopWindow?.();
  const t = ctx.currentTime, end = t + 0.85, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(90, t);
  o.frequency.linearRampToValueAtTime(down ? 172 : 150, t + 0.1);
  o.frequency.linearRampToValueAtTime(down ? 180 : 138, end);
  f.type = "bandpass";
  f.frequency.value = 720;
  f.Q.value = 1.1;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.16, t + 0.05);
  g.gain.setValueAtTime(0.16, end - 0.05);
  g.gain.linearRampToValueAtTime(0, end);
  o.connect(f).connect(g).connect(master);
  o.start(t);
  o.stop(end + 0.02);
  stopWindow = () => { g.gain.cancelScheduledValues(ctx!.currentTime); g.gain.setTargetAtTime(0, ctx!.currentTime, 0.02); };
}

/** A quick espresso: a short pump, then a trickle that tails off. */
export function coffee() {
  if (!on || !ctx) return;
  const t = ctx.currentTime, end = t + 0.7, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = "triangle";
  o.frequency.value = 100;
  f.type = "lowpass";
  f.frequency.value = 380;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.1, t + 0.08);
  g.gain.linearRampToValueAtTime(0, end);
  o.connect(f).connect(g).connect(master);
  o.start(t);
  o.stop(end);
  const pour = hush(t + 0.4, 1.2, "bandpass", 1700, 0.9).gain;
  pour.setValueAtTime(0, t + 0.4);
  for (let s = 0.5; s < 1.1; s += 0.07) pour.linearRampToValueAtTime(0.05 + Math.random() * 0.06, t + s);
  pour.linearRampToValueAtTime(0, t + 1.55);
}
