/** João in overalls with a spray gun. Feet at 0,0, facing right. */
export default function Painter() {
  return (
    <g className="painter" aria-hidden="true">
      <ellipse cx="0" cy="2" rx="90" ry="9" fill="#00000059" />
      <g className="leg leg-back">
        <path d="M0 -228 L-4 -30" stroke="#c9c2b2" strokeWidth="46" strokeLinecap="round" />
        <path d="M-28 -34 H18 L46 -12 Q50 0 38 0 H-28 Z" fill="#2b2622" />
      </g>
      <g className="leg leg-front">
        <path d="M0 -228 L4 -30" stroke="#ece6d8" strokeWidth="48" strokeLinecap="round" />
        <path d="M-20 -34 H28 L56 -12 Q60 0 48 0 H-20 Z" fill="#3a332d" />
      </g>
      <path d="M-46 -372 Q-44 -404 -8 -406 L14 -404 Q42 -398 44 -364 L38 -206 Q0 -190 -40 -206 Z" fill="#ece6d8" />
      <path d="M-44 -262 Q0 -250 41 -262 V-250 Q0 -238 -43 -250 Z" fill="#c9c2b2" />
      <path d="M-34 -330 L-6 -334 L-8 -296 L-34 -294 Z" fill="#d8452e" opacity=".85" />
      <path d="M10 -236 L30 -240 L32 -222 L14 -216 Z" fill="#6fb1ee" opacity=".85" />
      <path d="M-14 -426 H16 V-398 Q0 -388 -14 -398 Z" fill="#c98a67" />
      <path d="M-30 -462 Q-30 -492 4 -492 Q34 -490 35 -460 L42 -446 L35 -441 L34 -428 Q28 -414 4 -416 Q-28 -420 -30 -462 Z" fill="#d99b78" />
      <path d="M36 -478 Q44 -486 34 -494 Q32 -506 18 -502 Q8 -512 -4 -504 Q-20 -508 -26 -494 Q-40 -486 -34 -470 Q-40 -452 -26 -444 Q-16 -448 -14 -462 Q-2 -464 2 -474 Q20 -468 36 -478 Z" fill="#17130f" />
      <circle cx="26" cy="-456" r="9" fill="#ffffff40" stroke="#e9ecee" strokeWidth="3" />
      <path d="M17 -457 L-14 -453" stroke="#e9ecee" strokeWidth="3" />
      <path d="M12 -444 L42 -446 L50 -430 L40 -412 L14 -414 Z" fill="#4a4e54" />
      <circle cx="28" cy="-424" r="11" fill="#d8452e" />
      <path d="M12 -436 L-20 -446" stroke="#4a4e54" strokeWidth="5" />
      <g className="arm">
        <path className="mist" d="M172 -318 L262 -388 Q282 -318 262 -250 Z" />
        <circle className="puff" cx="236" cy="-318" r="30" />
        <circle className="puff" cx="250" cy="-346" r="22" />
        <circle className="puff" cx="246" cy="-288" r="24" />
        <path d="M0 -374 L52 -318 L122 -318" stroke="#ddd6c6" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="130" cy="-317" r="15" fill="#d99b78" />
        <path d="M122 -334 H164 V-329 H174 V-317 H164 V-312 H144 L138 -290 H122 Z" fill="#2a2c30" />
        <path className="cup" d="M130 -362 H156 L152 -334 H134 Z" />
      </g>
    </g>
  );
}
