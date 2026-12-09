"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { src } from "@/lib/image";
import { ComponentIcon, Cursor, LayoutGrid, PhoneWireframe, StickyNote, Swatches } from "./RoadScene";

const VAN = src("https://framerusercontent.com/images/xfodcZzI74RckDDR9dpZMNstybE.png");
const WHEEL = src("https://framerusercontent.com/images/xlDZvoblpcObpOiqsbtn64Fkr2A.png");

/** Distance (px) from the bottom of each lane to the road line. */
const ROAD_OFFSET = 18;

export type Station = { key: string; title: string; node: ReactNode };

/** Small design doodles standing by the road, one per station. */
const doodles: ReactNode[] = [
  <div key="sticky" className="h-12 w-12 md:h-14 md:w-14">
    <StickyNote text="Ship it!" />
  </div>,
  <div key="phone" className="h-14 w-8 md:h-[72px] md:w-10">
    <PhoneWireframe />
  </div>,
  <div key="grid" className="h-10 w-16 md:h-12 md:w-20">
    <LayoutGrid />
  </div>,
  <div key="swatch" className="origin-bottom-right scale-75 md:scale-90">
    <Swatches />
  </div>,
  <div key="component" className="mb-6 h-8 w-8 md:h-10 md:w-10">
    <ComponentIcon />
  </div>,
  <div key="cursor" className="mb-10">
    <Cursor name="Omar" />
  </div>,
];

type Lane = { y: number; xStart: number; xEnd: number; d0: number; d1: number };
type Key = { y: number; d: number };

/**
 * Projects as stations on a winding road. Scrolling drives the van along the road:
 * it drives right, U-turns down the side, drives back left, and stops at every project.
 */
export function ProjectJourney({ stations }: { stations: Station[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const vanRef = useRef<HTMLDivElement>(null);
  const wheelsRef = useRef<HTMLImageElement[]>([]);
  const nextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    const grid = gridRef.current;
    const road = roadRef.current;
    const trail = trailRef.current;
    const svg = svgRef.current;
    const van = vanRef.current;
    if (!section || !inner || !grid || !road || !trail || !svg || !van) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells = Array.from(section.querySelectorAll<HTMLElement>("[data-station]"));

    let keys: Key[] = [];
    let stationD: number[] = [];
    let order: number[] = [];
    let total = 0;
    let pageTop = 0;
    let cur = 0;
    let target = 0;
    let raf = 0;
    let ready = false;
    let lastNext = -2;

    const measure = () => {
      const sec = section.getBoundingClientRect();
      const inn = inner.getBoundingClientRect();
      const grd = grid.getBoundingClientRect();
      const W = sec.width;
      const H = sec.height;
      pageTop = sec.top + window.scrollY;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

      // Road runs through the side gutters, halfway between the cards and the edge of the content.
      const L = (inn.left + grd.left) / 2 - sec.left;
      const R = (inn.right + grd.right) / 2 - sec.left;
      const r = Math.max(10, Math.min(56, grd.left - inn.left - 6));

      // One lane per row of cards (cells in the same row share a lane).
      const laneInfo = cells.map((cell) => {
        const lane = cell.querySelector<HTMLElement>("[data-lane]")!.getBoundingClientRect();
        return { y: lane.bottom - sec.top - ROAD_OFFSET, x: lane.left + lane.width / 2 - sec.left };
      });
      const ys: number[] = [];
      laneInfo.forEach(({ y }) => {
        if (!ys.some((v) => Math.abs(v - y) < 6)) ys.push(y);
      });
      ys.sort((a, b) => a - b);
      if (!ys.length) return;

      // Build the road: straight lanes joined by U-turns on alternating sides.
      let d = 0;
      let path = "";
      const lanes: Lane[] = [];
      ys.forEach((y, i) => {
        const right = i % 2 === 0;
        const xStart = i === 0 ? (right ? 0 : W) : right ? L + r : R - r;
        const xEnd = i === ys.length - 1 ? (right ? W : 0) : right ? R - r : L + r;
        if (i === 0) path += `M ${xStart} ${y}`;
        path += ` L ${xEnd} ${y}`;
        lanes.push({ y, xStart, xEnd, d0: d, d1: d + Math.abs(xEnd - xStart) });
        d += Math.abs(xEnd - xStart);
        const y2 = ys[i + 1];
        if (y2 !== undefined) {
          const X = right ? R : L;
          const sweep = right ? 1 : 0;
          path += ` A ${r} ${r} 0 0 ${sweep} ${X} ${y + r} L ${X} ${y2 - r} A ${r} ${r} 0 0 ${sweep} ${right ? R - r : L + r} ${y2}`;
          d += Math.PI * r + (y2 - y - 2 * r);
        }
      });
      road.setAttribute("d", path);
      trail.setAttribute("d", path);
      total = road.getTotalLength();
      const k = d > 0 ? total / d : 1;
      lanes.forEach((l) => {
        l.d0 *= k;
        l.d1 *= k;
      });
      trail.style.strokeDasharray = `${total}`;

      // Where each station sits along the road.
      stationD = laneInfo.map(({ y, x }) => {
        const lane = lanes.reduce((a, b) => (Math.abs(b.y - y) < Math.abs(a.y - y) ? b : a));
        return lane.d0 + Math.abs(x - lane.xStart) * k;
      });
      order = stationD.map((_, i) => i).sort((a, b) => stationD[a] - stationD[b]);
      order.forEach((cellIndex, n) => {
        const label = cells[cellIndex].querySelector("[data-sign]");
        if (label) label.textContent = `ST.${String(n + 1).padStart(2, "0")}`;
      });

      // Scroll → distance keyframes. Each lane owns a band of scroll around its own height,
      // with a short pause at every station; U-turns fill the scroll between bands.
      const vh = window.innerHeight;
      const gaps = ys.slice(1).map((y, i) => y - ys[i]);
      const A = Math.min(vh * 0.28, gaps.length ? Math.min(...gaps) * 0.45 : vh * 0.28);
      // Start and finish with the whole van on screen.
      const half = van.offsetWidth / 2;
      const startMargin = (L + half) * k;
      const endMargin = ((ys.length % 2 === 1 ? W - R : L) + half) * k;
      keys = [];
      lanes.forEach((lane, i) => {
        const d0 = i === 0 ? lane.d0 + startMargin : lane.d0;
        const d1 = i === lanes.length - 1 ? lane.d1 - endMargin : lane.d1;
        const stops = stationD.filter((sd) => sd >= lane.d0 && sd <= lane.d1).sort((a, b) => a - b);
        const dwell = Math.min(70, A * 0.3);
        const budget = 2 * A - stops.length * dwell;
        const span = Math.max(1, d1 - d0);
        let y = lane.y - A;
        let at = d0;
        keys.push({ y, d: at });
        for (const sd of stops) {
          y += ((sd - at) / span) * budget;
          keys.push({ y, d: sd });
          y += dwell;
          keys.push({ y, d: sd });
          at = sd;
        }
        y += ((d1 - at) / span) * budget;
        keys.push({ y, d: d1 });
      });

      ready = true;
      van.style.opacity = "1";
      onScroll();
    };

    const targetFor = (y: number) => {
      if (!keys.length) return 0;
      if (y <= keys[0].y) return keys[0].d;
      for (let i = 1; i < keys.length; i++) {
        const a = keys[i - 1];
        const b = keys[i];
        if (y <= b.y) return b.y === a.y ? b.d : a.d + ((y - a.y) / (b.y - a.y)) * (b.d - a.d);
      }
      return keys[keys.length - 1].d;
    };

    const draw = () => {
      const w = van.offsetWidth;
      const h = van.offsetHeight;
      const p = road.getPointAtLength(cur);
      const a = road.getPointAtLength(Math.max(0, cur - 3));
      const b = road.getPointAtLength(Math.min(total, cur + 3));
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const facing = dx < -0.01 ? -1 : 1;
      const tilt = (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI;
      van.style.transform = `translate(${p.x - w / 2}px, ${p.y - h}px) rotate(${facing * tilt}deg) scaleX(${facing})`;
      const spin = (cur / (Math.PI * w * 0.1035)) * 360;
      wheelsRef.current.forEach((wheel) => wheel && (wheel.style.transform = `rotate(${spin}deg)`));
      trail.style.strokeDashoffset = `${total - cur}`;

      // Station states + the “next stop” ticket.
      let next = -1;
      for (const i of order) {
        const sd = stationD[i];
        const state = Math.abs(cur - sd) < 40 ? "here" : cur >= sd ? "passed" : "ahead";
        if (cells[i].dataset.state !== state) cells[i].dataset.state = state;
        if (next === -1 && sd > cur + 40) next = i;
      }
      if (next !== lastNext && nextRef.current) {
        lastNext = next;
        nextRef.current.textContent = next === -1 ? "End of the road" : stations[next].title;
      }
    };

    const tick = () => {
      raf = 0;
      const diff = target - cur;
      cur = reduced || Math.abs(diff) < 0.5 ? target : cur + diff * 0.12;
      draw();
      if (cur !== target) raf = requestAnimationFrame(tick);
    };

    function onScroll() {
      if (!ready) return;
      target = targetFor(window.scrollY + window.innerHeight * 0.55 - pageTop);
      if (!raf) raf = requestAnimationFrame(tick);
    }

    let measureFrame = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    };
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    measure();
    cur = target;
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleMeasure);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(measureFrame);
    };
  }, [stations]);

  return (
    <section ref={sectionRef} className="journey relative overflow-x-clip" aria-label="Projects">
      {/* “Next stop” ticket that follows you through the section */}
      <div className="pointer-events-none sticky top-[calc(100svh-4.75rem)] z-30 h-0" aria-hidden>
        <div className="shell">
          <div className="inline-flex items-center gap-3 border-2 border-ink bg-paper px-3 py-2 shadow-[4px_4px_0_0_var(--color-ink)]">
            <span className="text-[10px] font-medium uppercase tracking-wide">Next stop</span>
            <span ref={nextRef} className="flux-label text-base leading-none md:text-lg">
              {stations[0]?.title}
            </span>
          </div>
        </div>
      </div>

      {/* The road and the part already driven */}
      <svg ref={svgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path ref={roadRef} fill="none" stroke="var(--color-ink)" strokeWidth={2} />
        <path
          ref={trailRef}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div ref={innerRef} className="shell relative">
        <div className="px-10 md:px-24">
          <div ref={gridRef} className="grid gap-x-8 md:grid-cols-2 md:items-end">
            {stations.map((s, i) => (
              <div key={s.key} data-station={i} data-state="ahead" className="station flex flex-col">
                <div className="station-card">{s.node}</div>
                <div data-lane className="relative h-[92px] md:h-[150px]" aria-hidden>
                  <div className="absolute right-[6%] md:right-[10%]" style={{ bottom: ROAD_OFFSET }}>
                    {doodles[i % doodles.length]}
                  </div>
                  <div
                    className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center"
                    style={{ bottom: ROAD_OFFSET }}
                  >
                    <span
                      data-sign
                      className="station-sign flux-label border-2 border-ink bg-paper px-2 py-0.5 text-sm leading-none md:text-base"
                    >
                      {`ST.${String(i + 1).padStart(2, "0")}`}
                    </span>
                    <span className="h-[50px] w-0.5 bg-ink md:h-[96px]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The van — positioned from its bottom-centre on the road */}
      <div
        ref={vanRef}
        className="journey-van pointer-events-none absolute left-0 top-0 z-20 w-[104px] opacity-0 md:w-[190px]"
        style={{ transformOrigin: "50% 100%" }}
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={VAN} alt="" width={425} height={190} className="block h-auto w-full" />
        {[
          "absolute bottom-[6.6%] right-[20.5%] w-[10.35%]",
          "absolute bottom-[6.6%] left-[19.3%] w-[10.35%]",
        ].map((cls, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={cls}
            ref={(el) => {
              if (el) wheelsRef.current[i] = el;
            }}
            src={WHEEL}
            alt=""
            className={cls}
          />
        ))}
      </div>
    </section>
  );
}
