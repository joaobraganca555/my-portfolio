"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { coffee, lights, shutter } from "./sound";

const sounds = {
  doors: () => [0.15, 0.4, 0.65].forEach((d) => shutter(d, 1)),
  coffee,
  lights: () => lights(1.5), // when the beam comes on in globals.css
};

/** Sets data-in once the section scrolls into view, so CSS can run its entrance. */
export default function Reveal({ children, sound, ...rest }: { children: ReactNode; sound?: keyof typeof sounds; id?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        ref.current!.dataset.in = "true";
        if (sound) sounds[sound]();
        if (!sound || sound === "lights") io.disconnect(); // the lights only switch on once
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [sound]);
  return <section ref={ref} {...rest}>{children}</section>;
}
