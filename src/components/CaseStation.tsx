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
 * The gas-station photo is 1344×756; everything in the stage uses those pixels.
 * The parked van was cut out (and the gap filled) so it can drive in. Each pump's front face,
 * measured on the photo: the case study plays on the pump's screen, its name sits on the body.
 */
const IMG_W = 1344;
const IMG_H = 756;
const PUMPS = [
  { x: 694, y: 511, w: 28, h: 84 },
  { x: 928, y: 513, w: 29, h: 70 },
  { x: 1004, y: 510, w: 26, h: 82 },
];
const VAN = { x: 734, y: 497, w: 171, h: 153 }; // parked spot (top-left and size)
const VAN_START = { scale: 1.4, bottom: 752 }; // just through the entrance, close to the camera
const CANOPY = { x: 575, w: 640 }; // the canopy, which the entrance view is framed on
const ALL_SIGN = { x: 323, y: 353, w: 120, h: 46 }; // the small plate under the big sign
const SCREEN_BASE_W = 220; // pump overlay width in CSS px before scaling to the pump

const ARRIVE = 1.1; // screens: van drives in from the camera to its parking spot
const MOVE = 0.65; // screens: camera glides to the next pump
const DWELL = 0.85; // screens: close-up on a pump
const OUTRO = 0.7; // screens: camera pulls back to the whole station (and its sign)

/** How many screens of scrolling the Case station needs. */
export function caseStationPlan(count: number) {
  return { screens: ARRIVE + count * (MOVE + DWELL) + MOVE + OUTRO };
}

type View = { cx: number; cy: number; zoom: number };
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Scene 2 of the van story. Driven by the scroll position of `sectionRef`, starting `offset` screens in. */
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
  const pumpsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const allRef = useRef<HTMLAnchorElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const root = rootRef.current;
    const stage = stageRef.current;
    const van = vanRef.current;
    if (!section || !root || !stage || !van) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pumps = PUMPS.slice(0, stops.length);
    const n = pumps.length;

    let sc = 1;
    let W = 0;
    let H = 0;
    let overview: View = { cx: IMG_W / 2, cy: IMG_H / 2, zoom: 1 };
    let entrance: View = overview;
    // Keep the camera inside the photo (the sky colour may show above it, never beside or below).
    const inside = (v: View): View => {
      const k = sc * v.zoom;
      const halfW = W / 2 / k;
      const cx =
        IMG_W > 2 * halfW
          ? Math.min(IMG_W - halfW, Math.max(halfW, v.cx))
          : IMG_W / 2;
      const cy = Math.min(IMG_H - H / 2 / k, v.cy);
      return { cx, cy, zoom: v.zoom };
    };
    const fit = () => {
      W = root.clientWidth;
      H = window.innerHeight;
      sc = Math.max(W / IMG_W, Math.min(H / IMG_H, W / (IMG_W * 0.62)));
      const baseX = (W - IMG_W * sc) / 2;
      const baseY = H - IMG_H * sc;
      // The wide shot (with the sign and the road) is kept for the end.
      overview = {
        cx: (W / 2 - baseX) / sc,
        cy: (H / 2 - baseY) / sc,
        zoom: 1,
      };
      // Coming in through the entrance: straight on to the canopy and its pumps.
      const kEntrance = Math.max(sc, (W * 0.72) / CANOPY.w);
      entrance = inside({
        cx: CANOPY.x + CANOPY.w / 2,
        cy: 520,
        zoom: kEntrance / sc,
      });
    };
    // Close-up on a pump: about 6× magnification, never taller than ~55% of the screen.
    const pumpView = (i: number): View => {
      const p = pumps[i];
      const mag = Math.min(6, (0.55 * H) / p.h);
      return inside({
        cx: p.x + p.w / 2,
        cy: p.y + p.h / 2 + 4,
        zoom: Math.max(1, mag / sc),
      });
    };
    // Zoom like a camera operator: the point we are heading for glides steadily to the centre
    // while the zoom changes, so it never leaves the screen on the way.
    const toward = (from: View, to: View, e: number): View => {
      const k0 = sc * from.zoom;
      const zoom = Math.exp(Math.log(from.zoom) + (Math.log(to.zoom) - Math.log(from.zoom)) * e);
      const k = sc * zoom;
      const sx = (to.cx - from.cx) * k0 * (1 - e);
      const sy = (to.cy - from.cy) * k0 * (1 - e);
      return { cx: to.cx - sx / k, cy: to.cy - sy / k, zoom };
    };
    const mix = (a: View, b: View, t: number): View => {
      const e = ease(t);
      return b.zoom >= a.zoom ? toward(a, b, e) : toward(b, a, 1 - e);
    };

    /** Where the story is, a given number of screens into the station. */
    const at = (s: number) => {
      const arrive = clamp(s / ARRIVE);
      let x = s - ARRIVE;
      if (x <= 0) return { arrive, view: entrance, focus: -1, end: false };
      for (let i = 0; i < n; i++) {
        const from = i === 0 ? entrance : pumpView(i - 1);
        if (x < MOVE)
          return {
            arrive,
            view: mix(from, pumpView(i), x / MOVE),
            focus: -1,
            end: false,
          };
        x -= MOVE;
        if (x < DWELL)
          return { arrive, view: pumpView(i), focus: i, end: false };
        x -= DWELL;
      }
      if (x < MOVE)
        return {
          arrive,
          view: mix(pumpView(n - 1), overview, x / MOVE),
          focus: -1,
          end: false,
        };
      return { arrive, view: overview, focus: -1, end: true };
    };

    let cur = 0;
    let target = 0;
    let raf = 0;
    const pumpEls = pumpsRef.current;
    const progressEnd = ARRIVE + n * (MOVE + DWELL) + MOVE;

    const draw = () => {
      const { arrive, view, focus, end } = at(cur);
      const k = sc * view.zoom;
      stage.style.transform = `translate(${W / 2 - view.cx * k}px, ${H / 2 - view.cy * k}px) scale(${k})`;
      // The heading steps aside while the camera is close to a pump.
      if (headRef.current)
        headRef.current.style.opacity = String(
          clamp(1 - (view.zoom - 1) / 0.5),
        );

      // The van comes through the entrance (where the road scene left it) and parks.
      const a = ease(arrive);
      const vs = VAN_START.scale + (1 - VAN_START.scale) * a;
      const bottom = VAN_START.bottom + (VAN.y + VAN.h - VAN_START.bottom) * a;
      const vx = entrance.cx + (VAN.x + VAN.w / 2 - entrance.cx) * a;
      van.style.transform = `translate(${vx - (VAN.w * vs) / 2}px, ${bottom - VAN.h * vs}px) scale(${vs})`;

      pumpEls.forEach((el, i) => {
        if (!el) return;
        const state = i === focus ? "here" : "idle";
        if (el.dataset.state !== state) el.dataset.state = state;
      });
      if (allRef.current) allRef.current.dataset.state = end ? "here" : "idle";
      const reached =
        focus >= 0
          ? focus + 1
          : Math.min(
              n,
              Math.max(1, Math.ceil((cur - ARRIVE) / (MOVE + DWELL))),
            );
      if (countRef.current)
        countRef.current.textContent = `Pump ${String(reached).padStart(2, "0")}`;
      if (barRef.current)
        barRef.current.style.transform = `scaleX(${clamp(cur / progressEnd)})`;
    };

    const tick = () => {
      raf = 0;
      const diff = target - cur;
      cur = reduced || Math.abs(diff) < 0.0005 ? target : cur + diff * 0.14;
      draw();
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const top = section.getBoundingClientRect().top;
      target = Math.max(0, -top / window.innerHeight - offset);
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
    <div
      ref={rootRef}
      className="case-station absolute inset-0 overflow-hidden bg-ink"
    >
      <div
        ref={stageRef}
        className="cs-stage absolute left-0 top-0 origin-top-left will-change-transform"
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
          <div
            className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-ink to-transparent"
            aria-hidden
          />
        </div>

        {/* Case studies shown right on the pumps */}
        {stops.map((st, i) => {
          const p = PUMPS[i];
          const scale = p.w / SCREEN_BASE_W;
          return (
            <Link
              key={st.slug}
              href={`/projects/${st.slug}`}
              ref={(el) => {
                pumpsRef.current[i] = el;
              }}
              data-state="idle"
              data-cursor="view"
              className="cs-machine absolute left-0 top-0 flex origin-top-left flex-col justify-between"
              style={{
                width: SCREEN_BASE_W,
                height: p.h / scale,
                transform: `translate(${p.x}px, ${p.y}px) scale(${scale})`,
              }}
              aria-label={`Pump ${i + 1}: ${st.title} case study`}
            >
              {/* the pump's screen */}
              <span className="cs-screen relative block overflow-hidden rounded-[14px] border-[10px] border-[#1d1d1d] bg-ink shadow-[0_0_0_4px_#cfcfca]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={st.shot}
                  alt=""
                  loading="lazy"
                  className="rt-shot block aspect-[5/6] w-full object-cover object-top"
                />
                <span
                  className="cs-scan pointer-events-none absolute inset-0"
                  aria-hidden
                />
              </span>
              {/* a label on the pump's body */}
              <span className="cs-label block rounded-[10px] border-[4px] border-ink bg-paper p-3">
                <span className="flex items-center justify-between">
                  <span className="flux-label text-[22px] leading-none">{`Pump ${String(i + 1).padStart(2, "0")}`}</span>
                  <span className="text-[16px]">{st.year}</span>
                </span>
                <span className="mt-2 block text-[24px] font-bold leading-tight">
                  {st.title}
                </span>
                <span className="cs-cta mt-3 flex items-center justify-between bg-ink px-3 py-2 text-[18px] font-medium text-paper">
                  View case study <span aria-hidden>→</span>
                </span>
              </span>
            </Link>
          );
        })}

        {/* The plate under the big sign: every case study */}
        <Link
          ref={allRef}
          href="/projects"
          data-state="idle"
          className="cs-all absolute left-0 top-0 flex origin-top-left items-center justify-center border-[6px] border-ink bg-paper text-center font-bold leading-tight"
          style={{
            width: ALL_SIGN.w * 4,
            height: ALL_SIGN.h * 4,
            transform: `translate(${ALL_SIGN.x}px, ${ALL_SIGN.y}px) scale(0.25)`,
            fontSize: 44,
          }}
        >
          All {total} case studies →
        </Link>

        {/* The van, cut out of the photo so it can drive in and park */}
        <div
          ref={vanRef}
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: VAN.w, height: VAN.h, zIndex: 20 }}
        >
          <span
            className="absolute -bottom-0.5 left-[4%] h-3 w-[92%] rounded-[50%] bg-black/50 blur-[4px]"
            aria-hidden
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${basePath}/station/van.png`}
            alt=""
            width={VAN.w}
            height={VAN.h}
            className="rt-van relative select-none"
            draggable={false}
          />
        </div>
      </div>

      {/* Heading and progress */}
      <div className="vs-head pointer-events-none absolute inset-x-0 top-0 z-30 pt-24 text-center text-paper md:pt-28">
        <div ref={headRef}>
          {/* Dark band so the white heading reads over the sky */}
          <div className="absolute inset-x-0 top-0 -z-10 h-[52svh] bg-gradient-to-b from-ink via-ink/70 to-transparent" aria-hidden />
          <p className="eyebrow">Next stop</p>
          <h2
            id="case-station-title"
            className="heading mx-auto mt-2 max-w-2xl px-4 text-3xl md:text-5xl"
          >
            Case station: fill up on case studies
          </h2>
          <div className="mx-auto mt-4 flex w-56 items-center gap-3">
            <span ref={countRef} className="flux-label text-base leading-none">
              Pump 01
            </span>
            <span className="relative h-0.5 flex-1 bg-paper/25">
              <span
                ref={barRef}
                className="absolute inset-0 origin-left scale-x-0 bg-paper"
              />
            </span>
            <span className="flux-label text-base leading-none">{`Pump ${String(stops.length).padStart(2, "0")}`}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
