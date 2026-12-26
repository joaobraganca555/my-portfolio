/** The garage the car drives into for a respray. Timed in globals.css, 5.6s in all. */
export default function Booth() {
  return (
    <g className="booth" aria-hidden="true">
      <clipPath id="bay"><path d="M30 64 H1440 V486 H30 Z" /></clipPath>
      <g clipPath="url(#bay)">
        <g className="booth-door">
          <path d="M30 64 H1440 V486 H30 Z" fill="#c3c9cd" />
          <path d={Array.from({ length: 13 }, (_, i) => `M30 ${94 + i * 30} H1440`).join(" ")} stroke="#8f979c" strokeWidth="4" />
          <path d="M30 474 H1440 V486 H30 Z" fill="#3a3d42" />
          {[300, 640, 980].map((x) => (
            <g key={x}>
              <rect x={x} y="166" width="190" height="86" rx="8" fill="#24262a" />
              <rect x={x + 9} y="175" width="172" height="68" rx="4" className="booth-glow" />
            </g>
          ))}
        </g>
      </g>
      <path d="M-30 486 V2 H1500 V486 H1440 V64 H30 V486 Z" fill="#30343a" />
      <path d="M-48 -14 H1518 V6 H-48 Z" fill="#17181a" />
      <path d="M30 64 H1440 V72 H30 Z" fill="#17181a" />
      <circle className="booth-lamp" cx="735" cy="35" r="12" />
      <g className="booth-mist">
        {[-20, 160, 360, 560, 760, 960, 1160, 1360, 1480].map((x, i) => (
          <circle key={x} cx={x} cy="470" r="52" style={{ animationDelay: `${1.7 + (i % 4) * 0.22}s` }} />
        ))}
      </g>
    </g>
  );
}
