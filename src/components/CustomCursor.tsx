"use client";

import { useEffect, useRef, useState } from "react";

type Kind = "cassette" | "view" | null;

/**
 * Framer-style custom cursors: hover anything with data-cursor="cassette" (project cards)
 * or data-cursor="view" (experience cards) and a small badge follows the pointer.
 * Only on devices with a real mouse.
 */
export function CustomCursor() {
  const el = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<Kind>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);
    if (!mq.matches) return;
    const move = (e: PointerEvent) => {
      if (el.current) el.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      setKind((target?.getAttribute("data-cursor") as Kind) ?? null);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", () => setKind(null));
    return () => window.removeEventListener("pointermove", move);
  }, []);

  if (!enabled) return null;

  return (
    <div ref={el} className="pointer-events-none fixed left-0 top-0 z-[70]" aria-hidden>
      <div
        className={`-translate-x-1/2 -translate-y-[calc(100%+8px)] transition-[opacity,scale] duration-150 ${
          kind ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        {kind === "view" ? (
          <span className="block bg-ink px-3 py-1.5 text-xs uppercase text-paper">View</span>
        ) : (
          <Cassette />
        )}
      </div>
    </div>
  );
}

/** Spinning tape reel: a white disc with a black hub and six spokes, like the Framer cassette cursor. */
function Cassette() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" className="reel drop-shadow">
      <circle cx="16" cy="16" r="16" fill="#fff" />
      <circle cx="16" cy="16" r="12.75" fill="#000" />
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 16 16)`} fill="#fff">
          <rect x="14" y="3.5" width="4" height="7" />
          <rect x="14" y="21.5" width="4" height="7" />
        </g>
      ))}
    </svg>
  );
}
