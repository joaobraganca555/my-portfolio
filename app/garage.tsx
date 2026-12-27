import type { Content } from "./content";

const art = [
  <g key="i3">
    {[[58, 46], [104, 74], [150, 58], [196, 96], [242, 82], [288, 118]].map(([x, h], i) => (
      <rect key={x} className="fill" x={x} y={146 - h} width="30" height={h} fill={i === 5 ? "#35b07c" : "#6fb1ee"} style={{ transformOrigin: "0 146px", animationDelay: `${0.9 + i * 0.12}s` }} />
    ))}
    <path d="M0 262 H400 V290 H0 Z" fill="#2f3338" />
    <path d="M348 150 H386 V262 H348 Z" fill="#17181a" />
    <path className="ping" d="M370 162 L357 184 H366 L362 202 L377 178 H368 Z" fill="#f4c20d" />
    <path d="M348 216 C326 216 338 186 306 188" fill="none" stroke="#17181a" strokeWidth="6" strokeLinecap="round" />
    <path d="M36 236 V206 Q38 188 62 182 L98 176 L136 132 Q142 124 156 124 H266 Q282 124 289 138 L308 176 Q314 186 314 200 V236 Q314 244 304 244 H46 Q36 244 36 236 Z" fill="#fff" />
    <path d="M36 206 Q38 188 62 182 L98 176 L136 132 Q142 124 156 124 H266 Q282 124 289 138 L300 160 L284 172 L112 182 L64 194 Z" fill="#17181a" />
    <path d="M122 172 L148 142 Q152 138 160 138 H198 V168 Z M208 138 H258 Q268 138 272 146 L280 162 L208 167 Z" fill="#8fc6f7" />
    <path d="M36 228 H314 V236 Q314 244 304 244 H46 Q36 244 36 236 Z" fill="#17181a" />
    <path d="M44 200 L62 197 V209 H42 Z" fill="#f4c20d" />
    {[92, 258].map((x) => <g key={x}><circle cx={x} cy="234" r="30" fill="#17181a" /><circle cx={x} cy="234" r="18" fill="#cfd4d7" /><circle cx={x} cy="234" r="5" fill="#17181a" /></g>)}
  </g>,
  <g key="tascas">
    <path d="M0 0 H400 V290 H0 Z" fill="#cfe3c0" />
    <path d="M0 214 C90 182 136 262 226 226 S344 192 400 216 V290 H0 Z" fill="#6fb1ee" />
    <path d="M-10 132 L150 96 L410 150 M150 96 L118 -10 M150 96 L186 236 M290 125 L322 -10 M290 125 L262 222" fill="none" stroke="#fff" strokeWidth="13" />
    {[[92, 132, "#ff6a5e"], [218, 196, "#f4c20d"], [308, 134, "#ff6a5e"]].map(([x, y, c], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <g className="pin" style={{ animationDelay: `${1.1 + i * 0.25}s` }}>
          <path d="M0 0 C-12 -24 -36 -36 -36 -62 A36 36 0 0 1 36 -62 C36 -36 12 -24 0 0 Z" fill={c as string} stroke="#17181a" strokeWidth="6" strokeLinejoin="round" />
          <path d="M-13 -82 H13 V-70 A13 13 0 0 1 3 -57 V-46 H11 V-40 H-11 V-46 H-3 V-57 A13 13 0 0 1 -13 -70 Z" fill="#17181a" />
        </g>
      </g>
    ))}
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
        </li>
      ))}
    </ul>
  );
}
