// Every sound is generated here, so there are no audio files to download.
// Nothing exists until the visitor turns sound on.
import { renderEngine, renderLoop, renderParts, renderWindow, type EngineKind } from "./synth";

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

  startRunning();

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

/** A short knock of filtered noise. */
function hit(at: number, volume: number, freq: number, decay: number) {
  const gain = hush(at, decay + 0.05, "bandpass", freq, 1.2).gain;
  gain.setValueAtTime(volume, at);
  gain.exponentialRampToValueAtTime(0.0005, at + decay);
}

export function toggleSound(next: boolean) {
  on = next;
  // iOS mutes Web Audio on silent mode unless the page says it is playing media (Safari 16.4+).
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (session) session.type = on ? "playback" : "auto";
  if (!ctx) setup();
  if (on) ctx!.resume();
  master.gain.setTargetAtTime(on ? 0.8 : 0, ctx!.currentTime, 0.08);
}

/** Play a rendered sound once; returns a way to cut it short. */
function play(data: Float32Array<ArrayBuffer>, volume: number) {
  const buffer = ctx!.createBuffer(1, data.length, ctx!.sampleRate), src = ctx!.createBufferSource(), gain = ctx!.createGain();
  buffer.copyToChannel(data, 0);
  src.buffer = buffer;
  gain.gain.value = volume;
  src.connect(gain).connect(master);
  src.start();
  return () => gain.gain.setTargetAtTime(0, ctx!.currentTime, 0.03);
}

/** Starting, stopping and flooring it. The running engine steps aside until the take fades. */
export function engine(kind: EngineKind) {
  if (!on || !ctx) return;
  stopEngine?.();
  stopEngine = play(renderEngine(kind, ctx.sampleRate), kind === "boost" ? 0.3 : 0.4);
  quietUntil = ctx.currentTime + { go: 2, stop: 1.5, boost: 1.8 }[kind];
  if (running) running.rpm = { go: 2700, stop: 850, boost: 3700 }[kind];
}

let stopEngine: (() => void) | null = null;
let quietUntil = 0;
let running: { rpm: number; calm: number; tone: BiquadFilterNode; out: GainNode; layers: { base: number; src: AudioBufferSourceNode; gain: GainNode }[] } | null = null;

function startRunning() {
  const c = ctx!, tone = c.createBiquadFilter(), out = c.createGain();
  tone.type = "lowpass";
  tone.Q.value = 0.5;
  out.gain.value = 0;
  tone.connect(out).connect(master);
  const layers = ([[820, 0.2], [1700, 0.35], [3300, 0.7]] as const).map(([base, throttle]) => {
    const data = renderLoop(base, throttle, c.sampleRate), src = c.createBufferSource(), gain = c.createGain();
    src.buffer = c.createBuffer(1, data.length, c.sampleRate);
    src.buffer.copyToChannel(data, 0);
    src.loop = true;
    gain.gain.value = 0;
    src.connect(gain).connect(tone);
    src.start();
    return { base, src, gain };
  });
  running = { rpm: 820, calm: 0, tone, out, layers };
}

/**
 * The engine while driving, called every frame. It follows speed and scrolling, and sinks into
 * the background when nothing happens. `speed` is null when the engine is off or out of sight.
 */
export function drone(speed: number | null, scroll: number, dt: number, indoors: boolean) {
  if (!on || !ctx || !running) return;
  const r = running, t = ctx.currentTime;
  const push = Math.min(1, scroll / 2500);
  // Slow, uneven drift, the way a foot is never quite still.
  const drift = Math.sin(t * 0.61) * 0.03 + Math.sin(t * 1.73 + 1) * 0.02 + Math.sin(t * 0.23 + 2) * 0.04;
  const want = (820 + Math.min(1, (speed ?? 0) / 420) * 830 + Math.max(0, (speed ?? 0) - 420) * 1.3 + push * 1100) * (1 + drift);
  r.rpm += (want - r.rpm) * Math.min(1, dt * (want > r.rpm ? 2.6 : 1.3));
  const effort = Math.min(1, Math.max(0, want - r.rpm) / 700 + push * 0.6);
  r.calm = effort > 0.25 ? 0 : r.calm + dt;

  const settled = 1 - 0.4 * Math.min(1, Math.max(0, r.calm - 2) / 4);
  const volume = speed === null || t < quietUntil ? 0 : (0.13 + effort * 0.12) * settled * (indoors ? 0.7 : 1);
  r.out.gain.setTargetAtTime(volume, t, volume ? 0.25 : 0.08);
  r.tone.frequency.setTargetAtTime(indoors ? 240 : 650 + effort * 1900 + r.rpm * 0.12, t, 0.15);
  r.layers.forEach((l, i) => {
    const below = r.layers[i - 1]?.base, above = r.layers[i + 1]?.base;
    const near = r.rpm < l.base ? (below ? (r.rpm - below) / (l.base - below) : 1) : above ? (above - r.rpm) / (above - l.base) : 1;
    l.gain.gain.setTargetAtTime(Math.sin((Math.min(1, Math.max(0, near)) * Math.PI) / 2), t, 0.05);
    l.src.playbackRate.setTargetAtTime(r.rpm / l.base, t, 0.05);
  });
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

/** A roller door: one soft, low roll and a gentle bump at the end. */
export function shutter(delay = 0, duration = 0.7) {
  if (!on || !ctx) return;
  const at = ctx.currentTime + delay, roll = hush(at, duration + 0.1, "lowpass", 320, 0.6).gain;
  roll.setValueAtTime(0, at);
  roll.linearRampToValueAtTime(0.11, at + duration * 0.3);
  roll.linearRampToValueAtTime(0, at + duration);
  hit(at + duration - 0.04, 0.16, 110, 0.14);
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

/** The car coming apart, or the same sound in reverse as it goes back together. */
export function parts(together: boolean) {
  if (!on || !ctx) return;
  stopParts?.();
  stopParts = play(renderParts(together, ctx.sampleRate), 0.12);
}

let stopParts: (() => void) | null = null;

export function windowMotor(down: boolean) {
  if (!on || !ctx) return;
  stopWindow?.();
  stopWindow = play(renderWindow(down, ctx.sampleRate), 0.045); // always quieter than the engine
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
