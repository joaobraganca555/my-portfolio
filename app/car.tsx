import type { CSSProperties, ReactNode } from "react";

/** A panel that moves by (x, y) when the car comes apart (--e: 0 to 1). */
function Part({ x = 0, y = 0, r = 0, children }: { x?: number; y?: number; r?: number; children: ReactNode }) {
  return (
    <g className="part" style={{ "--dx": x, "--dy": y, "--dr": r } as CSSProperties}>
      {children}
    </g>
  );
}

function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r="93" fill="#1c1d20" />
      <circle r="80" fill="none" stroke="#33353a" strokeWidth="3" />
      <g className="spin">
        <circle r="68" fill="#24262a" />
        {Array.from({ length: 20 }, (_, i) => (
          <path key={i} d="M-3.6 -34 L-4.4 -56 Q0 -63 4.4 -56 L3.6 -34 Z" fill="#dfe3e6" transform={`rotate(${i * 18})`} />
        ))}
        <circle r="65" fill="none" stroke="#e4e8ea" strokeWidth="7" />
        <circle r="60.5" fill="none" stroke="#8d9397" strokeWidth="1.5" />
        <circle r="38" fill="#d3d8db" />
        <circle r="38" fill="none" stroke="#a9b0b4" strokeWidth="1.5" />
        {Array.from({ length: 5 }, (_, i) => (
          <circle key={i} cy="-24" r="4.6" fill="#3a3d42" transform={`rotate(${i * 72})`} />
        ))}
        <circle r="12.5" fill="#17181a" />
        <circle r="9" fill="#f3f5f6" />
        <path d="M0 -9 A9 9 0 0 1 9 0 H0 Z M0 9 A9 9 0 0 1 -9 0 H0 Z" fill="#2f7fd0" />
      </g>
    </g>
  );
}

function Driver() {
  return (
    <g className="driver">
      <path d="M752 262 Q748 196 780 186 L804 184 Q836 190 838 262 Z" fill="#5d6a70" />
      <path d="M778 212 Q740 226 700 214 L640 196 L637 206 L696 232 Q750 248 790 232 Z" fill="#6c7a80" />
      <circle cx="636" cy="200" r="8" fill="#d99b78" />
      <path d="M778 168 H802 V190 Q790 198 778 188 Z" fill="#c98a67" />
      <path d="M762 128 Q762 114 786 114 Q812 116 812 142 Q812 166 792 176 Q770 178 766 166 L765 156 L758 151 L763 142 Z" fill="#d99b78" />
      <path d="M761 155 Q770 150 780 156 L779 159 Q770 156 762 159 Z M768 168 Q776 166 784 169 L794 158 L798 166 Q792 178 780 179 Q768 178 768 168 Z" fill="#3a2920" />
      <path d="M764 126 Q756 116 766 110 Q768 100 780 103 Q788 96 797 102 Q809 100 813 111 Q822 118 817 130 Q820 144 810 150 Q804 146 803 136 Q794 134 792 126 Q778 130 764 126 Z" fill="#17130f" />
      <circle cx="771" cy="139" r="7" fill="#ffffff30" stroke="#e9ecee" strokeWidth="2.2" />
      <path d="M778 138 L804 141" stroke="#e9ecee" strokeWidth="2.2" />
      <path className="summer-only" d="M763 133 H779 Q780 146 771 147 Q763 146 763 133 Z" fill="#101113" />
      <g className="grad">
        <path d="M762 122 Q788 112 816 122 L814 134 Q788 126 764 134 Z" fill="#26282c" />
        <path d="M742 114 L790 101 L840 113 L792 127 Z" fill="#17181a" />
        <path d="M791 113 L834 116 V138" fill="none" stroke="#f4c20d" strokeWidth="3" />
      </g>
      <g className="winter-only beanie">
        <path d="M758 127 Q756 96 787 94 Q817 95 818 129 Z" fill="#e3a11f" />
        <path d="M755 121 Q788 113 820 124 L820 135 Q788 125 756 133 Z" fill="#b87a0c" />
        <path d="M768 182 Q788 192 810 180 L814 196 Q790 208 766 197 Z" fill="#e3a11f" />
      </g>
    </g>
  );
}

export default function Car({ children, label }: { children?: ReactNode; label: string }) {
  return (
    <svg viewBox="40 60 1390 430" className="car" role="img" aria-label={label}>
      <ellipse className="ground" cx="690" cy="482" rx="640" ry="11" />
      <g className="exhaust winter-only">
        {[0, 1, 2, 3].map((i) => <circle key={i} cx="1400" cy="418" r="16" style={{ animationDelay: `${i * -0.6}s` }} />)}
      </g>

      <g className="sprung">
        {/* Shell and engine: what is left when the panels come off */}
        <path d="M150 300 L236 246 L500 212 L520 250 L560 330 L850 330 L880 208 L1330 204 L1350 300 L1230 370 L1000 400 L360 404 L170 380 Z" fill="#26282c" />
        <path d="M560 330 H850 M880 260 H1330 M890 208 L860 330" stroke="#4a4e54" strokeWidth="4" fill="none" />
        <g>
          <path d="M212 276 L420 236 L430 336 L404 352 L236 352 L216 336 Z" fill="#8f969b" />
          <path d="M206 276 L200 256 L414 216 L426 236 Z" fill="#3c4046" />
          <path d="M252 270 V350 M296 262 V350 M340 254 V350 M384 246 V348" stroke="#5f666b" strokeWidth="4" />
          <circle cx="232" cy="330" r="20" fill="#cfd4d7" /><circle cx="232" cy="330" r="7" fill="#3c4046" />
          <path d="M172 280 H190 V360 H172 Z" fill="#5f666b" />
          <path d="M184 292 C206 292 200 262 226 262 M184 346 C210 384 262 380 276 350 M420 250 C456 252 440 300 480 292" className="hose" />
        </g>

        {/* Cabin */}
        <path d="M520 214 Q560 200 612 204 L624 226 L560 240 Z" fill="#17181a" />
        <path d="M622 176 L650 222" stroke="#0f1012" strokeWidth="7" strokeLinecap="round" />
        <path d="M940 262 L952 206 Q956 188 976 188 H992 Q1006 190 1004 210 L996 262 Z M960 186 Q960 166 976 166 Q994 166 992 188 Z" className="seat" />
        <path d="M806 270 L828 196 Q832 182 848 182 H858 Q872 186 868 204 L852 270 Z M834 180 L837 160 Q840 150 853 151 Q866 153 865 166 L862 183 Z" className="seat" />
        <Driver />

        <Part y={-150} r={3}>
          <g className="roof">
            <path d="M662 93 Q668 86 700 84 L800 77 Q900 74 950 78 L1040 86 Q1060 100 1082 128 Q1130 160 1196 180 L1198 190 L1000 197 Q960 118 900 97 L672 105 Z" fill="#202226" />
            <path d="M700 92 Q850 82 942 88 Q1000 120 1040 192 M942 88 L1040 88 M1010 98 Q1060 140 1150 184" fill="none" stroke="#3d4046" strokeWidth="2.5" />
          </g>
        </Part>
        <Part y={-74} x={12}>
          <g className="hardtop">
            <path d="M662 98 Q672 88 706 84 Q800 76 920 80 Q1010 82 1053 104 L1190 191 L1031 198 Q1000 128 938 97 L672 107 Z" className="paint" />
            <path d="M690 90 Q800 81 920 85 Q1000 88 1040 104" className="shine" />
            <path d="M1053 104 L1064 106 L1186 183 L1176 183 Z" fill="#14161a" />
            <path d="M672 107 L938 97 Q1000 128 1031 198 L1010 198 Q982 136 930 104 L676 113 Z" className="trim" />
          </g>
        </Part>
        <Part y={-74} x={-20}>
          <path d="M458 203 L644 97 L656 96 L480 208 Z" fill="#b9d3dc" opacity=".85" />
          <path d="M474 208 L648 98 Q658 91 669 92 L673 104 L594 153 L514 209 Z" className="paint" />
        </Part>
        <Part y={-120}>
          <path d="M886 97 Q930 98 962 132 L998 196 L866 202 Z" className="window" />
        </Part>

        <Part y={-105} x={-46} r={-5}>
          <path d="M104 275 C130 252 200 232 290 217 C350 208 410 203 458 201 L502 209 C400 215 300 227 230 241 C180 251 140 263 122 277 Z" className="paint" />
          <path d="M150 254 C230 230 340 212 450 205" className="shine" />
        </Part>
        <Part y={-86} x={44} r={5}>
          <path d="M1194 187 L1379 192 L1385 200 L1384 208 L1196 206 Z" className="paint" />
          <path d="M1205 191 L1376 196" className="shine" />
        </Part>

        <path className="archfill" d="M134 400 A116 118 0 0 1 366 400 Z M1002 400 A116 114 0 0 1 1234 400 Z" />

        <Part y={150} x={30}>
          <path d="M858 204 L1000 197 L1198 190 L1384 201 L1380 232 L1386 284 L1388 303 L1178 309 A108 108 0 0 0 1010 395 L842 393 Q856 388 862 340 L870 280 Q873 230 858 204 Z" className="paint" />
          <path d="M868 241 L1350 236 L1380 232 L1384 201 L1198 190 L1000 197 L858 204 Z" className="light" />
          <path d="M864 325 L1025 321 L1010 395 L842 393 Q856 388 862 340 Z" className="dark" />
          <path d="M868 242 L1350 237" className="seam" />
          <path d="M1036 316 Q1070 276 1124 276 Q1172 278 1200 304" className="shine" />
          <rect x="1199" y="241" width="58" height="42" rx="8" className="seam" />
          <path d="M864 322 L1026 319 L1018 331 L862 334 Z" className="trim" />
          <path d="M1351 230 L1379 230 L1385 283 L1343 283 Z" fill="#b3161b" />
          <path d="M1351 230 L1379 230 L1381 246 L1348 246 Z" fill="#f08a1d" />
          <path d="M1346 258 H1382 M1345 270 H1384" stroke="#7a0d11" strokeWidth="2" />
          <path className="tail-glow" d="M1343 247 H1382 L1385 283 H1343 Z" />
        </Part>

        <Part y={150} x={-30}>
          <path d="M113 278 L122 277 C140 263 180 251 230 241 C300 227 400 215 502 209 C484 217 468 233 467 260 L470 394 L360 397 L360 392 A110 110 0 0 0 173 314 L124 313 Z" className="paint" />
          <path d="M345 260 L467 252 Q468 233 502 209 C400 215 300 227 230 241 Q300 236 345 260 Z" className="light" />
          <path d="M346 338 L468 335 L470 394 L360 397 Q362 366 346 338 Z" className="dark" />
          <path d="M322 262 L467 252" className="seam" />
          <path d="M160 300 Q196 262 256 262 Q316 264 348 316" className="shine" />
          <path d="M344 331 L468 328 V340 L350 343 Z" className="trim" />
          <rect x="368" y="316" width="30" height="8" rx="2" fill="#f08a1d" />
          <path d="M93 279 Q98 273 106 275 L113 278 L124 314 L90 314 Q88 292 93 279 Z" fill="#f08a1d" />
          <path d="M93 279 Q98 273 106 275 L108 314 H90 Q88 292 93 279 Z" className="lamp" />
        </Part>

        <Part y={196}>
          <path d="M516 209 L590 157 L676 107 Q780 95 882 96 L858 204 Z" className="window door-glass" />
          <path d="M500 209 C484 217 468 233 467 260 L470 393 L842 393 Q856 388 862 340 L870 280 Q873 230 858 203 Z" className="paint" />
          <path d="M467 252 L870 241 Q868 222 858 203 L500 209 C484 217 468 233 467 252 Z" className="light" />
          <path d="M468 334 L863 326 Q856 388 842 393 L470 393 Z" className="dark" />
          <path d="M467 253 L870 242" className="seam" />
          <path d="M506 205 L858 199 V206 L502 212 Z" className="trim" />
          <path d="M468 328 L864 322 L862 334 L469 340 Z" className="trim" />
          <path d="M782 233 Q784 230 790 230 L842 230 Q847 231 847 238 Q846 245 840 246 H802 L796 243 H782 Z" className="trim" />
          <path d="M540 172 Q542 165 552 164 L578 163 Q585 165 585 176 L584 200 Q582 206 572 206 L548 204 Q539 201 540 192 Z" className="paint" />
          <path d="M546 170 L578 168 V178 L544 184 Z" className="light" />
          <path d="M552 206 L570 206 L578 214 L548 212 Z" className="trim" />
        </Part>

        <Part y={104}>
          <path d="M358 397 L1002 395 L1000 437 Q960 441 900 433 Q680 425 560 434 Q460 440 360 439 Z" className="plastic" />
          <path d="M360 418 Q680 404 1001 416 L1000 437 Q960 441 900 433 Q680 425 560 434 Q460 440 360 439 Z" className="plastic-low" />
          <circle cx="484" cy="412" r="8" className="seam" /><circle cx="886" cy="410" r="8" className="seam" />
        </Part>
        <Part x={-90} y={120} r={-4}>
          <path d="M82 316 L173 314 Q144 340 142 398 L146 428 L138 432 L100 421 Q86 412 82 380 L78 354 L68 350 V336 L74 326 Q76 318 82 316 Z" className="paint" />
          <path d="M80 366 L144 370 L146 428 L138 432 L100 421 Q86 412 82 380 Z" className="plastic" />
          <path d="M70 335 L156 334 Q150 342 147 352 L70 351 Q67 343 70 335 Z" className="trim" />
        </Part>
        <Part x={100} y={120} r={4}>
          <path d="M1178 309 L1388 303 L1406 312 L1408 330 L1398 346 L1394 372 Q1388 388 1360 396 Q1300 412 1224 419 A108 108 0 0 0 1178 309 Z" className="paint" />
          <path d="M1220 370 L1395 362 Q1394 386 1360 396 Q1300 412 1224 419 Q1228 392 1220 370 Z" className="plastic" />
          <path d="M1202 317 L1407 312 L1408 329 L1214 335 Z" className="trim" />
        </Part>
      </g>

      <Part y={215} x={-20}><Wheel cx={250} cy={390} /></Part>
      <Part y={215} x={20}><Wheel cx={1118} cy={390} /></Part>
      {children}
    </svg>
  );
}
