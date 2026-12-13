"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type CaseStop = {
  slug: string;
  title: string;
  year: string;
  shot: string;
};

/*
 * The gas-station photo is 1344×756 and everything in the stage uses those pixels.
 * The parked van was cut out of the photo (and the gap filled), so it can drive along the
 * forecourt. Pump centres and the tops of their screens, measured on the photo:
 */
const IMG_W = 1344;
const IMG_H = 756;
const PUMPS = [
  { x: 592, top: 534, shift: 30 }, // nudged right to keep the "Case station" sign readable
  { x: 722, top: 528, shift: 0 },
  { x: 873, top: 528, shift: 0 },
  { x: 997, top: 536, shift: 0 },
  { x: 1158, top: 532, shift: 0 },
];
const VAN_W = 243;
const VAN_H = 178;
const VAN_BOTTOM = 690; // the van drives along the front of the forecourt
const STOP_OFFSET = 150; // the van stops just before each pump, so the pump stays in view
const START_X = -220;
const CARD_W = 112;

const DRIVE = 0.0026; // screens of scrolling per pixel driven
const DWELL = 0.8;

/** Scroll → van position keyframes: drive in, then pause at every pump. */
export function caseStationPlan(count: number) {
  const stopAt = PUMPS.slice(0, count).map((p) => p.x - STOP_OFFSET);
  const END = stopAt[stopAt.length - 1];
  const keys: { s: number; x: number }[] = [{ s: 0, x: START_X }];
  let s = 0;
  let at = START_X;
  for (const x of stopAt) {
    s += (x - at) * DRIVE;
    keys.push({ s, x });
    s += DWELL;
    keys.push({ s, x });
    at = x;
  }
  s += (END - at) * DRIVE;
  keys.push({ s, x: END });
  return { stopAt, END, keys, screens: s };
}

/** Scene 2 of the van story: the Case station. Driven by the scroll position of `sectionRef`, starting `offset` screens in. */
export function CaseStation({
  stops,
  total,
  sectionRef,
  offset,
}: {
  stops: CaseStop[];
  total: number;
  sectionRef: RefObject<HTMLElement | null>;
  offset: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const vanRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const allRef = useRef<HTMLAnchorElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const root = rootRef.current;
    const stage = stageRef.current;
    const van = vanRef.current;
    if (!section || !root || !stage || !van) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { stopAt, END, keys } = caseStationPlan(stops.length);

    const xFor = (screens: number) => {
      if (screens <= 0) return START_X;
      for (let i = 1; i < keys.length; i++) {
        const a = keys[i - 1];
        const b = keys[i];
        if (screens <= b.s) return b.s === a.s ? b.x : a.x + ((screens - a.s) / (b.s - a.s)) * (b.x - a.x);
      }
      return END;
    };

    let sc = 1;
    let baseX = 0;
    let baseY = 0;
    let W = 0;
    const fit = () => {
      W = root.clientWidth;
      const H = window.innerHeight;
      sc = Math.max(W / IMG_W, Math.min(H / IMG_H, W / (IMG_W * 0.62)));
      baseX = (W - IMG_W * sc) / 2;
      baseY = H - IMG_H * sc;
      stage.dataset.small = sc < 0.75 ? "true" : "false";
    };

    let cur = START_X;
    let target = START_X;
    let raf = 0;
    const cards = cardsRef.current;

    const draw = () => {
      // Follow the van sideways when the photo is wider than the screen (phones).
      const minX = W - IMG_W * sc;
      const want = W / 2 - (cur + VAN_W / 2) * sc;
      const x = minX < 0 ? Math.min(0, Math.max(minX, want)) : baseX;
      stage.style.transform = `translate(${x}px, ${baseY}px) scale(${sc})`;

      van.style.transform = `translate(${cur - VAN_W / 2}px, ${VAN_BOTTOM - VAN_H}px)`;

      stopAt.forEach((sx, i) => {
        const el = cards[i];
        if (!el) return;
        const state = Math.abs(cur - sx) < 6 ? "here" : cur > sx ? "passed" : "ahead";
        if (el.dataset.state !== state) el.dataset.state = state;
      });
      const done = cur >= END - 4;
      if (allRef.current) allRef.current.dataset.state = done ? "here" : "ahead";
      const reached = stopAt.filter((sx) => cur >= sx - 6).length;
      if (countRef.current) countRef.current.textContent = `Pump ${String(Math.max(1, reached)).padStart(2, "0")}`;
      if (barRef.current)
        barRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, (cur - START_X) / (END - START_X)))})`;
    };

    const tick = () => {
      raf = 0;
      const diff = target - cur;
      cur = reduced || Math.abs(diff) < 0.2 ? target : cur + diff * 0.14;
      draw();
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const top = section.getBoundingClientRect().top;
      target = xFor(-top / window.innerHeight - offset);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      fit();
      draw();
      onScroll();
    };

    fit();
    onScroll();
    cur = target;
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [stops, sectionRef, offset]);

  return (
    <div ref={rootRef} className="case-station absolute inset-0 overflow-hidden bg-[#8a8a8a]">
        <div
          ref={stageRef}
          className="cs-stage absolute left-0 top-0 origin-top-left"
          style={{ width: IMG_W, height: IMG_H }}
        >
          <div className="rt-bw absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/station/case-station.jpg`}
              alt="A desert gas station called Case Station"
              width={IMG_W}
              height={IMG_H}
              className="absolute inset-0 h-full w-full select-none"
              draggable={false}
            />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#8a8a8a] to-transparent" aria-hidden />
          </div>

          {/* Each pump is a case study: its display hangs above the pump */}
          {stops.map((st, i) => {
            const pump = PUMPS[i];
            return (
              <Link
                key={st.slug}
                href={`/projects/${st.slug}`}
                ref={(el) => {
                  cardsRef.current[i] = el;
                }}
                data-state="ahead"
                data-cursor="view"
                className="cs-pump absolute block border-2 border-ink bg-paper"
                style={{ left: pump.x + pump.shift - CARD_W / 2, bottom: IMG_H - pump.top + 10, width: CARD_W }}
                aria-label={`Pump ${i + 1}: ${st.title} case study`}
              >
                <span className="flex items-center justify-between bg-ink px-1.5 py-0.5 text-paper">
                  <span className="flux-label text-[11px] leading-none">{`Pump ${String(i + 1).padStart(2, "0")}`}</span>
                  <span className="text-[9px]">{st.year}</span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={st.shot}
                  alt=""
                  loading="lazy"
                  className="rt-shot block aspect-[16/10] w-full border-b-2 border-ink object-cover object-top"
                />
                <span className="block px-1.5 py-1 text-[11px] font-bold leading-tight">{st.title}</span>
                <span className="cs-cta flex items-center justify-between bg-ink px-1.5 py-1 text-[10px] font-medium text-paper">
                  View case study <span aria-hidden>→</span>
                </span>
                {/* hose from the display down to the pump */}
                <span className="absolute left-1/2 top-full h-2.5 w-0.5 -translate-x-1/2 bg-ink" aria-hidden />
              </Link>
            );
          })}

          {/* Sign on top of the canopy: every case study */}
          <Link
            ref={allRef}
            href="/projects"
            data-state="ahead"
            className="cs-all absolute flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap border-2 border-ink bg-paper px-2.5 py-1 text-[14px] font-bold"
            style={{ left: 980, top: 296 }}
          >
            All {total} case studies <span aria-hidden>→</span>
          </Link>

          {/* The van, cut out of the photo so it can drive along the forecourt */}
          <div
            ref={vanRef}
            className="absolute left-0 top-0"
            style={{ width: VAN_W, height: VAN_H, zIndex: 20 }}
          >
            <span
              className="absolute -bottom-1 left-[6%] h-5 w-[92%] rounded-[50%] bg-black/45 blur-[6px]"
              aria-hidden
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/station/van.png`}
              alt=""
              width={VAN_W}
              height={VAN_H}
              className="rt-van relative select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* Heading and progress */}
        <div className="vs-head pointer-events-none absolute inset-x-0 top-0 z-30 pt-24 text-center md:pt-28">
          <p className="eyebrow">Next stop</p>
          <h2 id="case-station-title" className="heading mx-auto mt-2 max-w-2xl px-4 text-3xl md:text-5xl">
            Case station: fill up on case studies
          </h2>
          <div className="mx-auto mt-4 flex w-56 items-center gap-3">
            <span ref={countRef} className="flux-label text-base leading-none">
              Pump 01
            </span>
            <span className="relative h-0.5 flex-1 bg-ink/20">
              <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-ink" />
            </span>
            <span className="flux-label text-base leading-none">{`Pump ${String(stops.length).padStart(2, "0")}`}</span>
          </div>
        </div>
    </div>
  );
}
