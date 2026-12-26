// A small four-cylinder petrol engine, built one combustion at a time.
export type EngineKind = "go" | "stop" | "boost";

type Points = [time: number, value: number][];
const along = (points: Points, t: number) => {
  const i = points.findIndex(([at]) => at > t);
  if (i < 0) return points[points.length - 1][1];
  if (i === 0) return points[0][1];
  const [t0, a] = points[i - 1], [t1, b] = points[i];
  return a + ((b - a) * (t - t0)) / (t1 - t0);
};

// rpm and throttle over time; `crank` is how long the starter motor turns first.
const takes: Record<EngineKind, { length: number; crank: number; rpm: Points; throttle: Points }> = {
  go: {
    length: 2.7, crank: 0.62,
    rpm: [[0, 230], [0.62, 260], [0.8, 1750], [1.15, 1050], [1.45, 1150], [1.9, 2500], [2.7, 2900]],
    throttle: [[0, 0], [0.62, 0.2], [0.72, 0.9], [1, 0.3], [1.45, 0.4], [1.75, 1], [2.7, 0.6]],
  },
  stop: {
    length: 1.7, crank: 0,
    rpm: [[0, 1900], [0.7, 950], [1.2, 820], [1.45, 420], [1.65, 90]],
    throttle: [[0, 0.35], [0.5, 0.25], [1.2, 0.3], [1.25, 0.12], [1.7, 0]],
  },
  boost: {
    length: 2.5, crank: 0,
    rpm: [[0, 2100], [1.1, 4700], [1.24, 4300], [1.36, 3150], [2.5, 4000]],
    throttle: [[0, 0.5], [0.15, 1], [1.08, 1], [1.14, 0.15], [1.34, 0.2], [1.42, 0.95], [2.5, 0.7]],
  },
};

/** Two-pole band-pass resonator. */
function resonator(freq: number, q: number, rate: number) {
  const w = (2 * Math.PI * freq) / rate, alpha = Math.sin(w) / (2 * q), a0 = 1 + alpha;
  const b = alpha / a0, a1 = (-2 * Math.cos(w)) / a0, a2 = (1 - alpha) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x: number) => {
    const y = b * (x - x2) - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

function combust(length: number, crank: number, rpm: Points, throttle: Points, rate: number) {
  const out = new Float32Array(Math.ceil(length * rate));
  // Exhaust resonances with their loudness, then the block, the valve gear and the intake.
  const pipes = ([[92, 2.2, 1], [178, 2.6, 1.15], [310, 2.8, 0.95], [530, 2.4, 0.65], [890, 2, 0.35], [1500, 1.6, 0.16]] as const)
    .map(([f, q, level]) => ({ run: resonator(f, q, rate), level }));
  const valves = resonator(3300, 3, rate), intake = resonator(420, 0.8, rate), starter = resonator(1150, 2.2, rate);
  const strength = [1, 0.84, 0.95, 0.78]; // no two cylinders fire alike
  const echo = new Float32Array(Math.round(rate * 0.0083));
  let phase = 0, count = 0, since = 1, power = 0, tick = 1, gear = 0;

  for (let i = 0; i < out.length; i++) {
    const t = i / rate, turns = along(rpm, t), open = along(throttle, t), cranking = t < crank;
    phase += turns / 30 / rate; // two combustions per turn of the crank
    since += 1 / rate;
    tick += 1 / rate;
    if (phase >= 1) {
      phase -= 1;
      count++;
      since = Math.random() * 0.0006;
      tick = 0;
      power = strength[count % 4] * (0.88 + Math.random() * 0.24) * (cranking ? 0.25 : 0.45 + open * 0.75);
    }
    const hiss = Math.random() * 2 - 1;
    // Pressure pulse leaving the valve, with the rasp of gas behind it.
    const width = 0.0034;
    const pulse = since < width ? Math.sin((Math.PI * since) / width) : -0.35 * Math.exp(-(since - width) * 260);
    const x = power * (pulse + hiss * 0.5 * Math.exp(-since * 190));

    let y = 0;
    for (const p of pipes) y += p.run(x) * p.level;
    const at = i % echo.length;
    y += echo[at] * 0.32;
    echo[at] = y;
    y += valves(hiss * Math.exp(-tick * 700)) * 0.22 + intake(hiss) * open * 0.1;
    if (cranking) {
      // Starter gear whine, labouring on every compression stroke.
      gear += (430 * (1 - 0.16 * Math.sin(2 * Math.PI * phase))) / rate;
      y += starter(((gear % 1) * 2 - 1) * 0.7 + hiss * 0.25) * (0.3 + 0.18 * Math.cos(2 * Math.PI * phase));
    }
    out[i] = Math.tanh(y * 2.2);
  }
  return out;
}

/** Fade the ends and bring the loudest moment to 0.9. */
function finish(out: Float32Array<ArrayBuffer>, rate: number, fadeIn: number, fadeOut: number) {
  let peak = 0;
  for (let i = 0; i < out.length; i++) {
    out[i] *= Math.min(1, i / rate / fadeIn, (out.length - i) / rate / fadeOut);
    peak = Math.max(peak, Math.abs(out[i]));
  }
  for (let i = 0; i < out.length; i++) out[i] *= 0.9 / peak;
  return out;
}

export function renderEngine(kind: EngineKind, rate: number) {
  const { length, crank, rpm, throttle } = takes[kind];
  return finish(combust(length, crank, rpm, throttle, rate), rate, 0.03, kind === "stop" ? 0.12 : 0.75);
}

/** A steady engine note that loops without a seam: whole engine cycles, with the end blended into the run-up. */
export function renderLoop(rpm: number, throttle: number, rate: number) {
  const cycle = 120 / rpm, lead = Math.round(cycle * Math.ceil(0.3 / cycle) * rate);
  const size = Math.round(cycle * Math.round(3 / cycle) * rate), blend = Math.round(0.08 * rate);
  const raw = combust((lead + size) / rate + 0.01, 0, [[0, rpm]], [[0, throttle]], rate);
  const out = raw.slice(lead, lead + size);
  let sum = 0;
  for (let i = 0; i < blend; i++) {
    const k = i / blend, at = size - blend + i;
    out[at] = out[at] * (1 - k) + raw[lead - blend + i] * k;
  }
  for (const v of out) sum += v * v;
  const level = 0.25 / Math.sqrt(sum / size); // same loudness for every loop
  for (let i = 0; i < size; i++) out[i] *= level;
  return out;
}

export const WINDOW_TIME = 1.25;

/** Electric window: relay, motor and worm gear, glass dragging on rubber, then the end stop. */
export function renderWindow(down: boolean, rate: number) {
  const out = new Float32Array(Math.ceil((WINDOW_TIME + 0.2) * rate));
  const door = ([[210, 3, 1], [460, 4, 0.9], [980, 4, 0.5], [2100, 3, 0.22]] as const).map(([f, q, level]) => ({ run: resonator(f, q, rate), level }));
  const rubber = resonator(1500, 0.7, rate), thud = resonator(95, 4, rate), knock = resonator(1900, 2, rate);
  let turn = 0, drift = 0, grip = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / rate, hiss = Math.random() * 2 - 1;
    const left = WINDOW_TIME - t, running = t > 0.03 && left > 0;
    // Spins up fast, labours a little as the glass meets the seal, and stalls against the stop.
    const spin = Math.min(1, (t - 0.03) / 0.09) * (down ? 1 + 0.06 * Math.min(1, t) : 0.9 - 0.1 * Math.max(0, t - 0.7)) * Math.min(1, 0.55 + left * 7);
    drift += (hiss * 0.5 - drift) * 0.002;
    grip += (hiss - grip) * 0.0015;
    let y = 0;
    if (running) {
      turn += (118 * spin * (1 + drift * 0.6)) / rate;
      const w = 2 * Math.PI * turn;
      // Brushes, gear teeth, and the cable drum wobbling once every few turns.
      const whine = 0.5 * Math.sin(w) + 0.55 * Math.sin(2 * w + 0.4) + 0.5 * Math.sin(4 * w) + 0.28 * Math.sin(7 * w + 1) + 0.16 * Math.sin(12 * w);
      const x = (whine + hiss * 0.45) * (0.8 + 0.2 * Math.sin(w / 9)) * Math.min(1, spin + 0.2);
      for (const d of door) y += d.run(x) * d.level;
      y += rubber(hiss) * (0.35 + Math.abs(grip) * 9) * (down ? 0.4 : 0.6);
    } else for (const d of door) y += d.run(0) * d.level;
    const relay = t < 0.004 ? 1 : 0, stop = left <= 0 && left > -0.006 ? 1 : 0;
    y += knock(hiss * relay * 2.2 + hiss * stop * 0.8) + thud(stop * 5);
    out[i] = Math.tanh(y * 0.9);
  }
  return finish(out, rate, 0.001, 0.08);
}

/** Panels coming off: five small metal clicks. Played backwards when they go back on. */
export function renderParts(backwards: boolean, rate: number) {
  const out = new Float32Array(Math.ceil(0.72 * rate)), knock = resonator(2400, 1.2, rate);
  const starts = [0.01, 0.14, 0.22, 0.37, 0.51];
  for (let i = 0; i < out.length; i++) {
    const t = i / rate;
    let dust = 0, ring = 0;
    starts.forEach((start, n) => {
      const since = t - start;
      if (since < 0) return;
      dust += (Math.random() * 2 - 1) * Math.exp(-since * 170);
      ring += Math.sin(2 * Math.PI * (1700 + n * 230) * since) * Math.exp(-since * 32) * 0.16;
      ring += Math.sin(2 * Math.PI * (2950 + n * 310) * since) * Math.exp(-since * 45) * 0.1;
    });
    out[i] = knock(dust) * 1.4 + ring;
  }
  finish(out, rate, 0.002, 0.08);
  return backwards ? out.reverse() : out;
}
