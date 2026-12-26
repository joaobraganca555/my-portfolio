"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Car from "./car";
import Painter from "./painter";
import Snow from "./snow";

// Scene boundaries, in viewport heights scrolled.
const starts = [0, 0.45, 1.9, 3.1, 4.2, 5.5, 6.7];
const END = starts.length - 1;
const TILE = 1600;
// [paint, panel gap colour]. The first is João's own car.
const paints = [["#101b36", "#5f78a8"], ["#dfe3e5", "#5b6166"], ["#c81e1e", "#4d0808"], ["#f4c20d", "#6b5300"], ["#17594a", "#7fc4b0"], ["#5b3f8c", "#c0a8ea"]];

// Oldest first: the car drives forward in time. `from`/`to` drive the odometer.
const career = [
  {
    id: "degree", tab: "Degree", from: 2019, to: 2022,
    role: "Software Engineering degree",
    place: "ESTG, Polytechnic of Porto",
    dates: "September 2019 to August 2022",
    text: "Three years learning how software is built. Before the last one was over, I already had my first developer job.",
    with: "",
  },
  {
    id: "nos", tab: "NOS", from: 2022, to: 2022,
    role: "Full Stack Developer",
    place: "NOS",
    dates: "March to September 2022",
    text: "I replaced processes that lived in Access and VBA with a proper web application, and pushed the team towards automated testing and deployment. Releases went from up to an hour to about ten minutes.",
    with: "Angular, Node.js, SQL, Jenkins",
  },
  {
    id: "deus", tab: "DEUS", from: 2022, to: 2025,
    role: "Frontend Developer",
    place: "DEUS: human(ity)-centered AI",
    dates: "September 2022 to July 2025",
    text: "I led the front end of a platform that monitors influencer content: dashboards, search, and boxes drawn over what the AI detected. I also prototyped new AI features, built shared components and ran releases, while finishing my master\u2019s.",
    with: "React, TypeScript, React Query, MUI, Azure",
  },
  {
    id: "bmw", tab: "BMW", from: 2025, to: 0, // 0: this year
    role: "Full Stack Developer",
    place: "Critical TechWorks, for BMW Group",
    dates: "July 2025 to today",
    text: "I work on the software behind BMW Group car sales, including pricing and discounts. I build the screens, the APIs and services under them and the cloud they run on, and I help fix things when production needs it.",
    with: "Angular, GraphQL, AWS, Terraform",
  },
];

// Respray timeline in ms: walk up to the nose, spray to the tail, walk off.
const WALK_IN = 1000, SPRAYED = 4600, GONE = 5500;
const REACH = 225; // how far ahead of the painter the paint lands
const mix = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));

const noStore = () => () => {};
const seasonNow = () => ([4, 5, 6, 7, 8, 9].includes(new Date().getMonth() + 1) ? "summer" : "winter");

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

const boxes: [string, number, number, number, number][] = [
  ["driver", 742, 88, 98, 112],
  ["front wheel", 150, 290, 200, 196],
  ["back wheel", 1018, 290, 200, 196],
  ["mirror", 530, 154, 64, 62],
  ["tail lamp", 1332, 220, 66, 74],
];

export default function Drive() {
  const root = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [spray, setSpray] = useState(0);
  const today = useSyncExternalStore(noStore, seasonNow, () => "summer");
  const [picked, setPicked] = useState<string | null>(null);
  const season = picked ?? today;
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

  function respray() {
    if (painting.current) return;
    const to = (spray + 1) % paints.length;
    if (apart.current > 0.05 || matchMedia("(prefers-reduced-motion: reduce)").matches) return setSpray(to);
    painting.current = performance.now();
    setNext(to);
    setTimeout(() => setSpray(to), SPRAYED);
    setTimeout(() => { painting.current = 0; setNext(null); }, GONE);
  }

  useEffect(() => {
    const el = root.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = performance.now(), travel = 0, speed = 0, e = 0, prevY = scrollY;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const scrolled = scrollY - prevY;
      prevY = scrollY;
      const at = Math.max(0, scrollY - el.offsetTop) / innerHeight;
      if (at > starts[END] + 1.2) return;

      const s = Math.max(0, starts.findLastIndex((v, i) => i < END && at >= v));
      setScene(s);
      const local = Math.min(1, (at - starts[s]) / (starts[s + 1] - starts[s]));

      // Take the car apart in scene 1, hold it, then put it back together.
      const wanted = s === 1 ? Math.min(1, local / 0.35, (1 - local) / 0.22) : 0;
      const eased = wanted * wanted * (3 - 2 * wanted);
      e = still.matches ? eased : e + (eased - e) * Math.min(1, dt * 9);

      apart.current = e;

      const t = painting.current ? now - painting.current : 0;
      if (t) {
        const x = t < WALK_IN ? mix(-620, 60 - REACH, t / WALK_IN)
          : t < SPRAYED ? mix(60 - REACH, 1430 - REACH, (t - WALK_IN) / (SPRAYED - WALK_IN))
          : mix(1430 - REACH, 2000, (t - SPRAYED) / (GONE - SPRAYED));
        el.style.setProperty("--px", `${x.toFixed(1)}px`);
        const coat = el.querySelector("#coat")!;
        coat.setAttribute("x1", String(x + REACH - 45));
        coat.setAttribute("x2", String(x + REACH + 25));
      }

      const cruise = still.matches || paused.current || t ? 0 : s === 3 ? 1500 : 420;
      speed += (cruise * (1 - Math.min(1, e * 4)) - speed) * Math.min(1, dt * (t ? 5 : 2.5));
      if (!still.matches) travel += speed * dt + (e < 0.05 ? scrolled * 0.5 : 0);

      el.style.setProperty("--e", e.toFixed(4));
      el.style.setProperty("--w", `${(-travel * 0.75) % 360}deg`);
      el.style.setProperty("--far", `${(((travel * 0.12) % TILE) + TILE) % TILE}px`);
      el.style.setProperty("--mid", `${(((travel * 0.4) % TILE) + TILE) % TILE}px`);
      el.style.setProperty("--near", `${(((travel * 1.1) % 240) + 240) % 240}px`);
      el.style.setProperty("--bob", still.matches ? "0px" : `${Math.sin(travel / 95) * Math.min(3, speed / 180)}px`);

      // Odometer: hold each year, then roll into the next one.
      const stop = career[Math.max(0, s - 2)];
      const year = s < 2 ? stop.from : mix(stop.from, stop.to || new Date().getFullYear(), (local - 0.1) / 0.75);
      const whole = Math.floor(year);
      const roll = Math.max(0, (year - whole - 0.55) / 0.45);
      const digits = [...String(whole)].map(Number);
      digits[3] += roll * roll * (3 - 2 * roll);
      if (digits[3] > 9) digits[2] += digits[3] - 9;
      el.querySelectorAll<HTMLElement>(".odometer i").forEach((d, i) => d.style.setProperty("--d", digits[i].toFixed(3)));
      el.style.setProperty("--route", mix(0, 1, (at - starts[2]) / (starts[END] - starts[2])).toFixed(4));
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const on = (i: number) => ({ "data-on": scene === i });

  return (
    <div ref={root} id="top" className="drive">
      <span id="career" className="anchor" style={{ top: `${starts[2] * 100 + 6}vh` }} />
      {career.map((c, i) => <span key={c.id} id={c.id} className="anchor" style={{ top: `${starts[i + 2] * 100 + 6}vh` }} />)}
      <div
        className="stage"
        data-scene={scene}
        data-stopped={stopped}
        data-painting={next !== null}
        style={next === null ? undefined : ({ "--next": paints[next][0] } as React.CSSProperties)}
      >
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`sky sky-${i}`} />)}
        <div className="sun" />
        <Layer className="hills" d="M0 240 V150 C130 60 260 50 400 130 C520 196 610 60 760 40 C920 20 1010 150 1140 140 C1290 126 1330 70 1420 80 C1510 90 1550 130 1600 150 V240 Z" />
        <Layer className="pines" d={pines} />
        <div className="road" />

        <header className="scene hello" {...on(0)}>
          <h1><span><i>João</i></span><span><i>Bragança</i></span></h1>
          <div className="line">
            <p>Software engineer in Porto. I make complicated things easy to drive.</p>
            <a className="btn" href="mailto:joaobraganca555@gmail.com">Email me</a>
          </div>
        </header>

        <section className="scene" {...on(1)}>
          <h2><span><i>I like knowing</i></span><span><i>how things work</i></span></h2>
        </section>

        <div className="odometer" data-on={scene >= 2} aria-hidden="true">
          {[2, 0, 1, 9].map((d, i) => (
            <span key={i}><i style={{ "--d": d } as React.CSSProperties}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, j) => <b key={j}>{n}</b>)}</i></span>
          ))}
        </div>

        <h2 className="sr-only">My career so far</h2>
        {career.map((c, i) => (
          <section key={c.place} className="scene stop" {...on(i + 2)}>
            <h3>{c.role}</h3>
            <p className="place">{c.place}</p>
            <p className="dates">{c.dates}</p>
            <p>{c.text}</p>
            <p className="with">{c.with}</p>
          </section>
        ))}

        <div className="streaks" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>

        <div className="car-wrap">
          <Car label="Illustration of a BMW E36 Cabrio driving, with João at the wheel">
            <linearGradient id="coat" gradientUnits="userSpaceOnUse" x1="-60" x2="0" y1="0" y2="0">
              <stop offset="0" style={{ stopColor: "var(--next, var(--car))" }} />
              <stop offset="1" style={{ stopColor: "var(--car)" }} />
            </linearGradient>
            {next !== null && <Painter />}
            <g className="boxes" aria-hidden="true">
              {boxes.map(([name, x, y, w, h], i) => (
                <g key={name} style={{ transitionDelay: `${0.25 + i * 0.12}s`, transformOrigin: `${x}px ${y}px` }}>
                  <rect x={x} y={y} width={w} height={h} className="det" />
                  <rect x={x - 2.5} y={y - 30} width={name.length * 13 + 18} height="30" className="det-tag" />
                  <text x={x + 7} y={y - 8}>{name}</text>
                </g>
              ))}
            </g>
          </Car>
        </div>

        <Snow />

        <nav className="route" data-on={scene >= 2} aria-label="Career stops">
          {career.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} aria-current={scene === i + 2 ? "step" : undefined}><b>{c.from}</b> {c.tab}</a>
          ))}
        </nav>

        <div className="controls">
          <button type="button" onClick={() => setPicked(season === "winter" ? "summer" : "winter")}>
            {season === "winter" ? "Go to summer" : "Go to winter"}
          </button>
          <button type="button" onClick={respray} aria-disabled={next !== null}>{next === null ? "Respray" : "Painting"}</button>
          <button type="button" onClick={() => setStopped((v) => !v)}>{stopped ? "Drive" : "Pull over"}</button>
        </div>
      </div>
    </div>
  );
}
