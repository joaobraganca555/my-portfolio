import type { CSSProperties } from "react";

/** Snow in winter; the same drifting shapes are petals in spring and leaves in autumn. */
export default function Weather() {
  return (
    <>
      <div className="snow winter-only" aria-hidden="true"><i /><i /><i /></div>
      <div className="drift" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}
      </div>
    </>
  );
}
