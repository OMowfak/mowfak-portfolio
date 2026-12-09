"use client";

import { useEffect, useRef } from "react";
import { src } from "@/lib/image";

export type WallItem = {
  image?: string;
  caption: string;
  /** Image height in px on desktop; scales down on small screens. */
  height?: number;
  /** CSS position inside the wall, e.g. { left: "18%", top: "4%" } */
  pos: React.CSSProperties;
  /** A text-only label in the display font, like the “MOWFAK” sticker. */
  label?: boolean;
};

/**
 * Full-height photo wall with polaroid cards that grow from 50% to 100% as the section
 * scrolls into view — recreated from the Framer “Vintage wall” scroll transform.
 */
export function VintageWall({ background, items }: { background: string; items: WallItem[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--wall-p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section's top touches the bottom of the screen, 1 when it reaches the top.
      const p = Math.min(1, Math.max(0, (vh - r.top) / vh));
      el.style.setProperty("--wall-p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-hidden
      className="relative isolate h-[100svh] min-h-[560px] overflow-hidden border-y border-line bg-ink"
      style={{ ["--wall-p" as string]: 0 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src(background)} alt="" className="photo absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="shell relative h-full py-20">
        <div className="relative h-full">
          {items.map((item) => (
            <figure
              key={item.caption}
              className="wall-card absolute flex flex-col gap-2.5 bg-paper p-1 shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
              style={item.pos}
            >
              {item.label ? (
                <span className="flux-label px-5 py-0.5 text-[28px] leading-[1.4]">{item.caption}</span>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src(item.image!)}
                    alt=""
                    className="photo w-auto object-cover"
                    style={{ height: `min(${item.height}px, ${(item.height! / 900) * 100}vw)` }}
                  />
                  <figcaption className="px-0.5 pb-0.5 text-[10px] uppercase md:text-xs">{item.caption}</figcaption>
                </>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
