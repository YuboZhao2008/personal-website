"use client";

import { useEffect, useRef, useState } from "react";
import { formatCoord } from "@/lib/pad/coords";
import { useMotionAllowed } from "@/hooks/use-motion-allowed";

const FINE_WIDE = "(pointer: fine) and (min-width: 1024px)";
// Matches --container in tokens.css; the readout measures from the sheet's left edge.
const CONTAINER_PX = 1200;

/** Drafting crosshair that follows the pointer, with a mm readout in the margin. */
export function Crosshair() {
  const motion = useMotionAllowed();
  const [capable, setCapable] = useState(false);
  const vertical = useRef<HTMLSpanElement>(null);
  const horizontal = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = matchMedia(FINE_WIDE);
    const sync = () => setCapable(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const enabled = motion && capable;

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      root.current?.setAttribute("data-ready", "true");
      vertical.current?.style.setProperty("transform", `translateX(${x}px)`);
      horizontal.current?.style.setProperty("transform", `translateY(${y}px)`);
      const origin = (window.innerWidth - Math.min(CONTAINER_PX, window.innerWidth)) / 2;
      if (readout.current) readout.current.textContent = formatCoord(Math.max(0, x - origin), y + window.scrollY);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onScroll = () => {
      if (!frame && root.current?.dataset.ready) frame = requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={root} className="crosshair" aria-hidden="true">
      <span ref={vertical} className="crosshair__v" />
      <span ref={horizontal} className="crosshair__h" />
      <span ref={readout} className="crosshair__readout mono" />
    </div>
  );
}
