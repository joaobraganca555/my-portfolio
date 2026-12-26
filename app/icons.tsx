import type { ReactNode } from "react";

const line = (children: ReactNode) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const solid = (d: string, box = 24) => (
  <svg className="icon" viewBox={`0 0 ${box} ${box}`} fill="currentColor" aria-hidden="true"><path d={d} /></svg>
);

export const Sun = () => line(<><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></>);
export const Flake = () => line(<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.8 12 6.3l2.5-2.5M9.5 20.2l2.5-2.5 2.5 2.5" />);
export const Blossom = () => line(<><circle cx="12" cy="12" r="2.4" />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M10 9.7C7.5 6.5 9 2.5 12 2.5s4.5 4 2 7.2" transform={`rotate(${a} 12 12)`} />)}</>);
export const Leaf = () => line(<path d="M4 20 14.5 9.5M6.5 17.5C2.5 10 8 3.5 20.5 3.5 20.5 16 14 21.5 6.5 17.5z" />);
export const Spray = () => line(<><path d="M6 11a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v10H6zM9 8V4h4v4M6 14.5h10" /><path d="M17.5 4h.01M21 2.5h.01M21 5.8h.01" /></>);
export const Pause = () => line(<path d="M8 5v14M16 5v14" />);
export const Play = () => line(<path d="M7 4.5v15l12-7.5z" />);
export const Mail = () => line(<path d="M3 5.5h18v13H3zM3.5 6.5 12 13l8.5-6.5" />);
export const Book = () => line(<path d="M12 6.5C10 4.8 7 4.3 3 4.5v14c4-.2 7 .3 9 2 2-1.7 5-2.2 9-2v-14c-4-.2-7 .3-9 2zM12 6.5v14" />);
export const Code = () => line(<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.8 4.5l-3.6 15" />);
export const GitHub = () => solid("M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z", 16);
export const LinkedIn = () => solid("M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 10h4v11H3zM9 10h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 4 0 4.4 2.6 4.4 5.9V21h-4v-5c0-1.3 0-2.8-1.9-2.8s-2.1 1.4-2.1 2.7V21H9z");
export const Speaker = ({ on }: { on: boolean }) => line(<><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z" />{on ? <path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /> : <path d="m16.5 9.5 5 5M21.5 9.5l-5 5" />}</>);
export const Down = () => line(<path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" />);
