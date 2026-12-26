export default function Coffee() {
  return (
    <svg viewBox="0 0 620 401" className="coffee" role="img" aria-label="An espresso machine pouring a coffee next to a grinder">
      <path d="M0 397 H620" stroke="#17181a" strokeWidth="8" />
      <path d="M84 150 H276 V360 H84 Z" fill="#a9b0b4" />
      <path d="M84 150 H276 V196 H84 Z" fill="#8d9599" />
      <path d="M60 84 Q60 62 82 62 H278 Q300 62 300 84 V172 H60 Z" fill="#e4e8ea" />
      <path d="M60 150 H300 V172 H60 Z" fill="#c3c9cc" />
      <path d="M84 62 V48 H276 V62 Z" fill="#8d9599" />
      {[104, 142, 180, 218, 256].map((cx) => <circle key={cx} cx={cx} cy="108" r="12" fill="#17181a" />)}
      <circle className="led" cx="180" cy="108" r="6" />
      <path d="M52 352 H308 V388 Q308 397 299 397 H61 Q52 397 52 388 Z" fill="#c3c9cc" />
      <path d="M66 352 H294 V360 H66 Z" fill="#4a4e54" />
      <path d="M136 172 H224 V200 H136 Z" fill="#5f666b" />
      <path d="M126 198 H234 V216 Q234 226 224 226 H136 Q126 226 126 216 Z" fill="#e4e8ea" />
      <path d="M150 226 H164 V238 H150 Z M196 226 H210 V238 H196 Z" fill="#5f666b" />
      <path className="pour" d="M157 238 V336 M203 238 V336" />
      <path d="M166 204 H194 L200 266 Q200 280 180 280 Q160 280 160 266 Z" fill="#17181a" />
      <path d="M226 314 Q250 312 245 328 Q240 341 219 338" fill="none" stroke="#fff" strokeWidth="8" />
      <path d="M134 302 H226 L217 344 Q215 352 206 352 H154 Q145 352 143 344 Z" fill="#fff" />
      <path className="steam" d="M160 292 q-12 -14 0 -28 t0 -28 M200 292 q12 -14 0 -28 t0 -28" />
      <path d="M292 172 C296 220 312 250 318 306" fill="none" stroke="#e4e8ea" strokeWidth="11" strokeLinecap="round" />
      <g className="grinder">
        <path d="M422 38 H538 L520 124 H440 Z" fill="#ffffff66" />
        {[[450, 88], [472, 96], [494, 86], [512, 96], [460, 106], [484, 110], [504, 110], [440, 76], [476, 78]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="11" ry="7" fill="#4b2c19" transform={`rotate(${(x * y) % 60} ${x} ${y})`} />
        ))}
        <path d="M414 24 H546 V40 H414 Z" fill="#17181a" />
        <path d="M430 122 H530 V150 H430 Z" fill="#8d9599" />
        <path d="M422 148 H538 V252 H422 Z" fill="#17181a" />
        <circle cx="480" cy="198" r="22" fill="#e4e8ea" />
      </g>
      <path d="M462 250 H498 L492 274 H468 Z" fill="#8d9599" />
      <path d="M422 250 H444 V376 H422 Z M516 250 H538 V376 H516 Z M404 372 H556 V397 H404 Z" fill="#17181a" />
      <path d="M452 306 H508 V372 H452 Z" fill="#c3c9cc" />
    </svg>
  );
}
