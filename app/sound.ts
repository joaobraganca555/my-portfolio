// Every sound is generated here, so there are no audio files to download.
// Nothing exists until the visitor turns sound on.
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

/** A short burst of engine that always fades out; a constant drone gets tiring fast. */
export function engine(kind: "go" | "stop" | "boost") {
  if (!on || !ctx) return;
  const t = ctx.currentTime;
  const [from, peak, to, rise, length] = { go: [32, 74, 52, 0.35, 1.3], stop: [56, 50, 24, 0.1, 0.9], boost: [50, 112, 84, 0.6, 1.5] }[kind];
  const tone = ctx.createBiquadFilter(), gain = ctx.createGain();
  tone.type = "lowpass";
  tone.Q.value = 1;
  tone.frequency.setValueAtTime(from * 5, t);
  tone.frequency.linearRampToValueAtTime(peak * 6, t + rise);
  tone.frequency.linearRampToValueAtTime(to * 4, t + length);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.13, t + Math.min(rise, 0.15));
  gain.gain.setValueAtTime(0.13, t + rise);
  gain.gain.linearRampToValueAtTime(0, t + length);
  tone.connect(gain).connect(master);
  [1, 1.012, 0.5].forEach((ratio, i) => {
    const o = ctx!.createOscillator();
    o.type = i < 2 ? "sawtooth" : "square";
    o.frequency.setValueAtTime(from * ratio, t);
    o.frequency.linearRampToValueAtTime(peak * ratio, t + rise);
    o.frequency.linearRampToValueAtTime(to * ratio, t + length);
    o.connect(tone);
    o.start(t);
    o.stop(t + length);
  });
  if (kind === "boost") {
    const air = hush(t, 1.5, "bandpass", 700, 0.5).gain;
    air.setValueAtTime(0, t);
    air.linearRampToValueAtTime(0.14, t + 0.45);
    air.linearRampToValueAtTime(0, t + 1.4);
  }
}

/** Headlights: the switch clunks, then a small warm chime as the beam settles. */
export function lights(delay = 0) {
  if (!on || !ctx) return;
  const at = ctx.currentTime + delay;
  hit(at, 0.5, 1500, 0.035);
  hit(at + 0.07, 0.35, 420, 0.06);
  [392, 587].forEach((freq, i) => {
    const o = ctx!.createOscillator(), g = ctx!.createGain(), start = at + 0.18 + i * 0.13;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(0.09, start + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0005, start + 0.9);
    o.connect(g).connect(master);
    o.start(start);
    o.stop(start + 0.95);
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
