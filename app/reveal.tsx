"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Sets data-in once the section scrolls into view, so CSS can run its entrance. */
export default function Reveal({ children, ...rest }: { children: ReactNode; id?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        ref.current!.dataset.in = "true";
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return <section ref={ref} {...rest}>{children}</section>;
}
