"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Car from "./car";
import { years, type Content } from "./content";
import { Blossom, Down, Flake, Leaf, Mail, Pause, Play, Speaker, Spray, Sun } from "./icons";
import Booth from "./booth";
import { drone, engine, hiss, parts, shutter, toggleSound, windowMotor } from "./sound";
import Weather from "./weather";

// Scene boundaries, in viewport heights scrolled.
const starts = [0, 0.45, 1.9, 3.9, 5.2, 6.9, 8.3, 9.8];
const END = starts.length - 1;
const LENGTH = starts[END] + 1;
const TILE = 1600;
// [paint, panel gap colour]. The first is João's own car.
const paints = [["#11141d", "#56627f"], ["#dfe3e5", "#5b6166"], ["#c81e1e", "#4d0808"], ["#f4c20d", "#6b5300"], ["#17594a", "#7fc4b0"], ["#5b3f8c", "#c0a8ea"]];

// Respray timeline in ms, matching the booth in globals.css: the colour changes behind the closed door.
const PAINTED = 2800, GONE = 5600;
const mix = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));

const noStore = () => () => {};
const seasons = ["spring", "summer", "autumn", "winter"] as const;
type Season = (typeof seasons)[number];
const seasonIcons = { spring: <Blossom />, summer: <Sun />, autumn: <Leaf />, winter: <Flake /> };
// The season in Porto today, from the usual equinox and solstice dates.
const seasonNow = (): Season => {
  const now = new Date();
  const day = (now.getMonth() + 1) * 100 + now.getDate();
  return day < 320 || day >= 1221 ? "winter" : day < 621 ? "spring" : day < 922 ? "summer" : "autumn";
};

const pines = Array.from({ length: 26 }, (_, i) => {
  const x = (i * 137 + (i % 5) * 41) % TILE;
  const h = 90 + ((i * 53) % 90);
  return `M${x} ${240 - h} l${h * 0.17} ${h * 0.36} h-${h * 0.07} l${h * 0.13} ${h * 0.32} h-${h * 0.07} l${h * 0.12} ${h * 0.32} h-${h * 0.56} l${h * 0.12} -${h * 0.32} h-${h * 0.07} l${h * 0.13} -${h * 0.32} h-${h * 0.07} Z`;
}).join(" ");

function Layer({ className, d }: { className: string; d: string }) {
  return (
    <svg preserveAspectRatio="none" className={`layer ${className}`} width={TILE * 4} height="240" viewBox={`0 0 ${TILE * 4} 240`} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <path key={i} d={d} transform={`translate(${i * TILE} 0)`} />)}
    </svg>
  );
}

const boxes = [
  [742, 88, 98, 112],
  [150, 290, 200, 196],
  [1018, 290, 200, 196],
  [530, 154, 64, 62],
  [1332, 220, 66, 74],
];

export default function Drive({ t }: { t: Content["drive"] }) {
  const root = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [spray, setSpray] = useState(0);
  const today = useSyncExternalStore<Season>(noStore, seasonNow, () => "summer");
  const [picked, setPicked] = useState<Season | null>(null);
  const season = picked ?? today;
  const nextSeason = seasons[(seasons.indexOf(season) + 1) % seasons.length];
  const [open, setOpen] = useState(false);
  const openTimer = useRef(0);
  const [next, setNext] = useState<number | null>(null);
  const paused = useRef(false);
  const painting = useRef(0); // start time of the respray, 0 when idle
  const apart = useRef(0);
  useEffect(() => { paused.current = stopped; }, [stopped]);

  // On the root, so the night scene at the end of the page matches.
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.season = season;
    html.style.setProperty("--car", paints[spray][0]);
    html.style.setProperty("--gap", paints[spray][1]);
  }, [season, spray]);

  // The glass is already down in summer, except at the last stop.
  const winding = open && next === null && scene !== 1 && (season !== "summer" || scene === 6);
  const wound = useRef(false);
  useEffect(() => {
    if (wound.current !== winding) windowMotor(winding);
    wound.current = winding;
  }, [winding]);

  // Speeding up through NOS.
  useEffect(() => { if (scene === 3 && !paused.current) engine("boost"); }, [scene]);

  const [sound, setSound] = useState(false);

  // Point at the door window (or tap it) and João winds it down.
  function notice(ev: React.PointerEvent) {
    const box = root.current!.querySelector(".driver")!.getBoundingClientRect();
    const near = 0.45 * box.width;
    const close = ev.clientX > box.left - near && ev.clientX < box.right + near && ev.clientY > box.top - near && ev.clientY < box.bottom + near / 2;
    if (ev.pointerType === "mouse") return setOpen(close);
    if (!close || ev.type !== "pointerdown") return;
    setOpen(true);
    clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setOpen(false), 2800);
  }

  function respray() {
    if (painting.current) return;
    const to = (spray + 1) % paints.length;
    if (apart.current > 0.05 || matchMedia("(prefers-reduced-motion: reduce)").matches) return setSpray(to);
    painting.current = performance.now();
    setNext(to);
    root.current!.style.setProperty("--away", String(Math.ceil((innerWidth / 2 / root.current!.querySelector(".car")!.clientWidth) * 1390 + 850)));
    shutter(1);
    hiss(1.75, 2);
    shutter(3.9);
    setTimeout(() => setSpray(to), PAINTED);
    setTimeout(() => { painting.current = 0; setNext(null); }, GONE);
  }

  useEffect(() => {
    const el = root.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let loose = false, raf = 0, last = performance.now(), travel = 0, speed = 0, e = 0, prevY = scrollY;

    // Set on the parts that use them, not on the root: these change every frame, and a change there restyles the whole scene.
    const find = (selector: string) => [...el.querySelectorAll<HTMLElement | SVGElement>(selector)];
    const car = find(".car"), wheels = find(".spin"), body = find(".sprung"), hills = find(".hills"), trees = find(".pines"), road = find(".road"), route = find(".route"), reels = find(".odometer i");
    const set = (targets: (HTMLElement | SVGElement)[], name: string, value: string) => targets.forEach((x) => x.style.setProperty(name, value));

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const scrolled = scrollY - prevY;
      prevY = scrollY;
      // Not innerHeight: on phones it changes as the browser bar hides, and the anchors don't.
      const at = Math.max(0, scrollY - el.offsetTop) / (el.offsetHeight / LENGTH);
      if (at > starts[END] + 1.2) return drone(null, 0, dt, false);

      const s = Math.max(0, starts.findLastIndex((v, i) => i < END && at >= v));
      setScene(s);
      const local = Math.min(1, (at - starts[s]) / (starts[s + 1] - starts[s]));

      // Take the car apart in scene 1, hold it, then put it back together.
      const wanted = s === 1 ? Math.min(1, local / 0.35, (1 - local) / 0.22) : 0;
      const eased = wanted * wanted * (3 - 2 * wanted);
      e = still.matches ? eased : e + (eased - e) * Math.min(1, dt * 9);

      if (!loose && e > 0.12 && eased >= e) { loose = true; parts(false); }
      // Starts early on the way back, so it ends as the panels meet.
      if (loose && e < 0.7 && eased < e) { loose = false; parts(true); }
      apart.current = e;

      const clock = painting.current ? now - painting.current : 0;
      const cruise = still.matches || paused.current || clock ? 0 : s === 3 ? 1500 : 420;
      speed += (cruise * (1 - Math.min(1, e * 4)) - speed) * Math.min(1, dt * (clock ? 5 : 2.5));
      if (!still.matches) travel += speed * dt + (e < 0.05 ? scrolled * 0.5 : 0);

      drone(paused.current || e > 0.3 ? null : speed, Math.abs(scrolled) / Math.max(dt, 0.008), dt, clock > 1500 && clock < 4200);
      set(car, "--e", e.toFixed(4));
      set(wheels, "--w", `${(-travel * 0.75) % 360}deg`);
      set(hills, "--far", `${(((travel * 0.12) % TILE) + TILE) % TILE}px`);
      set(trees, "--mid", `${(((travel * 0.4) % TILE) + TILE) % TILE}px`);
      set(road, "--near", `${(((travel * 1.1) % 240) + 240) % 240}px`);
      set(body, "--bob", still.matches ? "0px" : `${Math.sin(travel / 95) * Math.min(3, speed / 180)}px`);

      // Odometer: hold each year, then roll into the next one.
      const stop = years[Math.max(0, s - 2)];
      const year = s < 2 ? stop.from : mix(stop.from, stop.to || new Date().getFullYear(), (local - 0.22) / 0.6);
      const whole = Math.floor(year);
      const roll = Math.max(0, (year - whole - 0.55) / 0.45);
      const digits = [...String(whole)].map(Number);
      digits[3] += roll * roll * (3 - 2 * roll);
      if (digits[3] > 9) digits[2] += digits[3] - 9;
      reels.forEach((d, i) => d.style.setProperty("--d", digits[i].toFixed(3)));
      set(route, "--route", mix(0, 1, (s - 2 + local) / years.length).toFixed(4));
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const on = (i: number) => ({ "data-on": scene === i });

  return (
    <div ref={root} id="top" className="drive" style={{ height: `${LENGTH * 100}vh` }}>
      <span className="anchor" style={{ top: 0 }} />
      <span className="anchor" style={{ top: `${(starts[1] + starts[2]) * 50}vh` }} />
      <span id="career" className="anchor" style={{ top: `${starts[2] * 100 + 6}vh` }} />
      {years.map((c, i) => <span key={c.id} id={c.id} className="anchor" style={{ top: `${starts[i + 2] * 100 + 6}vh` }} />)}
      <div
        className="stage"
        data-scene={scene}
        data-stopped={stopped}
        data-open={open}
        onPointerMove={notice}
        onPointerDown={notice}
        onPointerLeave={(ev) => ev.pointerType === "mouse" && setOpen(false)}
        data-painting={next !== null}
        style={next === null ? undefined : ({ "--next": paints[next][0] } as React.CSSProperties)}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className={`sky sky-${i}`} data-on={i === 0 || scene > i} />)}
        <div className="sun" />
        <Layer className="hills" d="M0 240 V150 C130 60 260 50 400 130 C520 196 610 60 760 40 C920 20 1010 150 1140 140 C1290 126 1330 70 1420 80 C1510 90 1550 130 1600 150 V240 Z" />
        <Layer className="pines" d={pines} />
        <div className="road" />

        <header className="scene hello" {...on(0)}>
          <h1><span><i>João</i></span><span><i>Bragança</i></span></h1>
          <div className="line">
            <p>{t.intro}</p>
            <a className="btn" href="mailto:joaobraganca555@gmail.com"><Mail />{t.email}</a>
            <span className="hint"><Down />{t.scroll}</span>
          </div>
        </header>

        <section className="scene" {...on(1)}>
          <h2><span><i>{t.curious[0]}</i></span><span><i>{t.curious[1]}</i></span></h2>
        </section>

        <div className="odometer" data-on={scene >= 2} aria-hidden="true">
          {[2, 0, 1, 9].map((d, i) => (
            <span key={i}><i style={{ "--d": d } as React.CSSProperties}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, j) => <b key={j}>{n}</b>)}</i></span>
          ))}
        </div>

        <h2 className="career-title" data-on={scene >= 2}>{t.careerTitle}</h2>
        {t.career.map((c, i) => (
          <section key={c.tab} className="scene stop" {...on(i + 2)}>
            <h3>{c.role}</h3>
            <p className="place">{c.place}</p>
            <p className="dates">{c.dates}</p>
            <p>{c.text}</p>
            {c.with && <p className="with">{c.with}</p>}
          </section>
        ))}

        <div className="streaks" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>

        <nav className="route" data-on={scene >= 2} aria-label={t.stops}>
          {years.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} aria-current={scene === i + 2 ? "step" : undefined}><b>{c.from}</b> <span>{t.career[i].tab}</span></a>
          ))}
        </nav>

        <div className="car-wrap">
          <Car label={t.car}>
            {next !== null && <Booth />}
            <g className="boxes" aria-hidden="true">
              {boxes.map(([x, y, w, h], i) => (
                <g key={i} style={{ transitionDelay: `${0.25 + i * 0.12}s`, transformOrigin: `${x}px ${y}px` }}>
                  <rect x={x} y={y} width={w} height={h} className="det" />
                  <g className="tag">
                    <rect x={x - 2.5} y={y - 34} width={t.boxes[i].length * 15 + 20} height="34" className="det-tag" />
                    <text x={x + 7} y={y - 8}>{t.boxes[i]}</text>
                  </g>
                </g>
              ))}
            </g>
          </Car>
        </div>

        <Weather />

        <div className="controls">
          <button type="button" className="compact" aria-label={t.seasons[nextSeason]} onClick={() => setPicked(nextSeason)}>
            {seasonIcons[nextSeason]}<span>{t.seasons[nextSeason]}</span>
          </button>
          <button type="button" onClick={respray} aria-disabled={next !== null}><Spray />{next === null ? t.respray : t.painting}</button>
          <button type="button" onClick={() => { engine(stopped ? "go" : "stop"); setStopped(!stopped); }}>{stopped ? <><Play />{t.go}</> : <><Pause />{t.stop}</>}</button>
          <button type="button" className="sound compact" aria-pressed={sound} aria-label={t.sound} onClick={() => { toggleSound(!sound); setSound(!sound); }}><Speaker on={sound} /><span>{t.sound}</span></button>
        </div>
      </div>
    </div>
  );
}
