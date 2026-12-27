"use client";

import { useEffect } from "react";

/** Winks the tab icon. Browsers don't animate SVG favicons, so the link is swapped instead. */
export default function Wink() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const links = [...document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]')];
    const open = links.map((link) => link.href);
    let timer: number | undefined;
    let url = "";
    let gone = false;
    const show = (wink: boolean) => {
      links.forEach((link, i) => (link.href = wink ? url : open[i]));
      timer = window.setTimeout(show, wink ? 500 : 3000, !wink);
    };
    // Fetched once, so swapping never goes back to the network.
    fetch("/icon-wink.svg").then((res) => (res.ok ? res.blob() : null)).then((blob) => {
      if (!blob || gone) return;
      url = URL.createObjectURL(blob);
      timer = window.setTimeout(show, 3000, true);
    }).catch(() => {});
    return () => {
      gone = true;
      clearTimeout(timer);
      links.forEach((link, i) => (link.href = open[i]));
      if (url) URL.revokeObjectURL(url);
    };
  }, []);
  return null;
}
