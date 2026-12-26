import type { Content } from "./content";
import { Code } from "./icons";

const repos = [
  "https://github.com/joaobraganca555/ExplicoTeLinguas",
  "https://github.com/joaobraganca555/LockerServiceFrontend",
  null,
];

const art = [
  <g key="tutor">
    <path d="M60 60 H230 Q246 60 246 76 V150 Q246 166 230 166 H128 L92 200 V166 H60 Q44 166 44 150 V76 Q44 60 60 60 Z" fill="#f4c20d" />
    <text x="145" y="128" textAnchor="middle" className="say">Olá!</text>
    <g className="reply">
      <path d="M190 138 H342 Q358 138 358 154 V218 Q358 234 342 234 H324 V264 L290 234 H190 Q174 234 174 218 V154 Q174 138 190 138 Z" fill="#fff" />
      <text x="266" y="200" textAnchor="middle" className="say">Hello!</text>
    </g>
  </g>,
  <g key="lockers">
    <path d="M70 40 H330 V270 H70 Z" fill="#17181a" />
    {[0, 1, 2].flatMap((c) => [0, 1, 2].map((r) => (
      <g key={`${c}${r}`}>
        <rect x={80 + c * 82} y={50 + r * 72} width="76" height="66" fill={c === 1 && r === 1 ? "#3a3d42" : "#6fb1ee"} />
        {!(c === 1 && r === 1) && <circle cx={146 + c * 82} cy={83 + r * 72} r="4" fill="#17181a" />}
      </g>
    )))}
    <path d="M178 150 H222 V186 H178 Z" fill="#c9924f" /><path d="M196 150 H204 V186 H196 Z" fill="#a87436" />
    <path className="locker-door" d="M162 122 H238 V188 H162 Z" fill="#8fc6f7" />
  </g>,
  <g key="bins">
    {[[70, 0.35, "#35b07c"], [165, 0.65, "#f4c20d"], [260, 1, "#ff6a5e"]].map(([x, fill, c], i) => (
      <g key={i} transform={`translate(${x} 0)`}>
        <path d="M0 110 H72 L64 262 H8 Z" fill="#2f3338" />
        <g style={{ transform: `scaleY(${fill})`, transformOrigin: "36px 254px" }}>
          <rect className="fill" x="16" y="126" width="40" height="128" fill={c as string} style={{ transformOrigin: "36px 254px", animationDelay: `${0.9 + i * 0.25}s` }} />
        </g>
        <path d="M-6 96 H78 V112 H-6 Z" fill="#17181a" />
        {fill === 1 && <path className="ping" d="M18 76 Q36 58 54 76 M6 62 Q36 32 66 62" fill="none" stroke="#17181a" strokeWidth="7" strokeLinecap="round" />}
      </g>
    ))}
  </g>,
];

export default function Garage({ t }: { t: Content["projects"] }) {
  return (
    <ul className="bays">
      {t.items.map((p, i) => (
        <li key={p.name}>
          <div className="bay" aria-hidden="true">
            <svg viewBox="0 0 400 290">{art[i]}</svg>
            <div className="shutter" />
          </div>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <p className="with">{p.with}</p>
          {repos[i] && <a className="btn" href={repos[i]} aria-label={`${t.code}: ${p.name}`}><Code />{t.code}</a>}
        </li>
      ))}
    </ul>
  );
}
