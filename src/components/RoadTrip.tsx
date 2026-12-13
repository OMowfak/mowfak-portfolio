"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** One stop on the road: a billboard showing a UI shot, opening into a case-study card. */
export type RoadStop = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  services: string[];
  shot: string;
};

/*
 * The photo is 1344×756. Everything inside the "stage" is laid out in those image pixels and
 * the stage is scaled to fill the screen, so the drawn road lines up with the road in the photo.
 *
 * Simple pinhole camera fitted to the photo's road:
 *   vanishing point (672, 606); a ground point at depth Z sits at y = 606 + 54 / Z,
 *   and a point `lat` road-half-widths to the side sits at x = 672 + 204 · lat / Z.
 *   The van is at depth Z = 1 (its wheels touch y ≈ 660).
 */
const IMG_W = 1344;
const IMG_H = 756;
const VP_X = 672;
const VP_Y = 606;
const K_Y = 54;
const K_X = 204;
const project = (lat: number, z: number, h = 0) => ({
  x: VP_X + (K_X * lat) / z,
  y: VP_Y + (K_Y - K_X * h) / z,
});

const GAP = 1.7; // road distance between stations
const FIRST = 1.9; // distance from the start to the first station
const SIDE_LAT = 1.75; // billboards stand this far from the centre line
const BOARD_WORLD_W = 0.95; // billboard width in road half-widths
const BOARD_BASE_W = 300; // billboard width in CSS px before scaling

/*
 * The Case station waits on the right of the road after the last billboard. Its sprite is cut
 * from the gas-station photo (x 300–1344, y 218–668), so the story can zoom straight into it.
 */
export const STATION_CROP = { x: 300, y: 218, w: 1044, h: 450 };
const STATION_GAP = 2.4; // road distance from the last billboard to the station
const STATION_LAT = 2.3;
const STATION_WORLD_W = 2.8;
const STATION_STOP = 0.2; // the van stops this far before the station
const STATION_BASE = 0.96; // the forecourt's front edge, as a share of the sprite height
const DASH_P = 0.55; // centre-line dash period
const DASH_L = 0.24; // dash length
const POST_P = 1.1; // reflector post spacing
const Z_NEAR = 0.3;
const Z_FAR = 7;

const DRIVE = 0.42; // screens of scrolling per unit of road
const DWELL = 0.75; // screens of scrolling spent parked at a station

/** Scroll → distance keyframes: drive, then pause a little at every station. */
export function roadTripPlan(count: number) {
  const stopAt = Array.from({ length: count }, (_, i) => FIRST + i * GAP);
  const STATION_AT = stopAt[stopAt.length - 1] + STATION_GAP;
  const END = STATION_AT - STATION_STOP;
  const keys: { s: number; d: number }[] = [{ s: 0, d: 0 }];
  let s = 0;
  let at = 0;
  for (const d of stopAt) {
    s += (d - at) * DRIVE;
    keys.push({ s, d });
    s += DWELL;
    keys.push({ s, d });
    at = d;
  }
  s += (END - at) * DRIVE;
  keys.push({ s, d: END });
  return { stopAt, END, STATION_AT, keys, screens: s };
}

/** Scene 1 of the van story: the open road. Driven by the scroll position of `sectionRef`, starting `offset` screens in. */
export function RoadTrip({
  stops,
  sectionRef,
  offset,
}: {
  stops: RoadStop[];
  sectionRef: RefObject<HTMLElement | null>;
  offset: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stationRef = useRef<HTMLImageElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<SVGGElement>(null);
  const postRef = useRef<SVGGElement>(null);
  const boardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const root = rootRef.current;
    const stage = stageRef.current;
    const dashG = dashRef.current;
    const postG = postRef.current;
    if (!section || !root || !stage || !dashG || !postG) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NS = "http://www.w3.org/2000/svg";

    const { stopAt, END, STATION_AT, keys } = roadTripPlan(stops.length);
    const station = stationRef.current;
    const left = (i: number) => i % 2 === 0;

    const distFor = (screens: number) => {
      if (screens <= 0) return 0;
      for (let i = 1; i < keys.length; i++) {
        const a = keys[i - 1];
        const b = keys[i];
        if (screens <= b.s) return b.s === a.s ? b.d : a.d + ((screens - a.s) / (b.s - a.s)) * (b.d - a.d);
      }
      return END;
    };

    // Pools of SVG shapes for the moving road markings.
    const pool = (g: SVGGElement, n: number, fill: string) =>
      Array.from({ length: n }, () => {
        const p = document.createElementNS(NS, "polygon");
        p.setAttribute("fill", fill);
        g.appendChild(p);
        return p;
      });
    const dashes = pool(dashG, 8, "#E9B53C");
    const posts = pool(postG, 24, "#F4EFE6");
    const caps = pool(postG, 24, "#C9472F");

    const quad = (el: SVGPolygonElement, lat: number, half: number, z1: number, z2: number, h1 = 0, h2 = 0) => {
      const a = project(lat - half, z1, h1);
      const b = project(lat + half, z1, h1);
      const c = project(lat + half, z2, h2);
      const d = project(lat - half, z2, h2);
      el.setAttribute("points", `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}`);
      el.style.display = "";
    };

    const boards = boardsRef.current;
    let boardH = 0;

    // Fit the 1344×756 stage to the screen: cover on wide screens; on tall screens show more
    // of the road's width and let the sky colour fill the top.
    const fit = () => {
      const W = root.clientWidth;
      const H = window.innerHeight;
      const sc = Math.max(W / IMG_W, Math.min(H / IMG_H, W / (IMG_W * 0.62)));
      const x = (W - IMG_W * sc) / 2;
      const y = H - IMG_H * sc;
      stage.style.transform = `translate(${x}px, ${y}px) scale(${sc})`;
      boardH = boards[0]?.offsetHeight ?? 0;
    };

    let cur = 0;
    let target = 0;
    let raf = 0;

    const draw = () => {
      const d = cur;

      // Centre-line dashes rush towards the camera.
      let n = 0;
      const k0 = Math.floor((d - 1 + Z_NEAR - DASH_L) / DASH_P);
      for (let k = k0; n < dashes.length; k++) {
        const z1 = 1 + k * DASH_P - d;
        const z2 = z1 + DASH_L;
        if (z1 > 1.02) break;
        if (z2 < Z_NEAR) continue;
        quad(dashes[n++], 0.035, 0.011, Math.max(z1, Z_NEAR), Math.min(z2, 1.02));
      }
      for (; n < dashes.length; n++) dashes[n].style.display = "none";

      // Reflector posts on both shoulders.
      n = 0;
      const p0 = Math.floor((d - 1 + Z_NEAR) / POST_P);
      for (let k = p0; n < posts.length; k++) {
        const z = 1 + k * POST_P - d;
        if (z > Z_FAR) break;
        if (z < Z_NEAR) continue;
        for (const side of [-1, 1]) {
          if (n >= posts.length) break;
          quad(posts[n], side * 1.12, 0.012, z, z, 0, 0.13);
          quad(caps[n], side * 1.12, 0.012, z, z, 0.1, 0.13);
          n++;
        }
      }
      for (; n < posts.length; n++) {
        posts[n].style.display = "none";
        caps[n].style.display = "none";
      }

      // Billboards: shrink into the distance, grow and slide out as we pass them.
      // The gas station on the right, growing as the van drives up to it.
      if (station) {
        const z = 1 + STATION_AT - d;
        if (z > Z_FAR + 3) station.style.visibility = "hidden";
        else {
          const g = project(STATION_LAT, z);
          const scale = (K_X * STATION_WORLD_W) / z / STATION_CROP.w;
          station.style.visibility = "visible";
          station.style.opacity = String(Math.min(1, (Z_FAR + 3 - z) / 2));
          station.style.zIndex = String(Math.round(1000 - z * 100));
          station.style.transform = `translate(${g.x - (STATION_CROP.w / 2) * scale}px, ${g.y - STATION_CROP.h * STATION_BASE * scale}px) scale(${scale})`;
        }
      }

      stopAt.forEach((sd, i) => {
        const el = boards[i];
        if (!el) return;
        const z = 1 + sd - d;
        if (z < Z_NEAR || z > Z_FAR) {
          el.style.visibility = "hidden";
          return;
        }
        const lat = left(i) ? -SIDE_LAT : SIDE_LAT;
        const g = project(lat, z);
        const scale = (K_X * BOARD_WORLD_W) / z / BOARD_BASE_W;
        el.style.visibility = "visible";
        el.style.transform = `translate(${g.x - (BOARD_BASE_W / 2) * scale}px, ${g.y - boardH * scale}px) scale(${scale})`;
        el.style.zIndex = String(Math.round(1000 - z * 100));
        el.style.opacity = String(Math.min(1, (Z_FAR - z) / 1.5));
        const arrived = Math.abs(d - sd) < 0.12;
        el.dataset.state = arrived ? "here" : d > sd ? "passed" : "ahead";
      });

      const reached = stopAt.filter((sd) => d >= sd - 0.12).length;
      if (countRef.current) countRef.current.textContent = `St.${String(Math.max(1, reached)).padStart(2, "0")}`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, d / END)})`;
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
      target = distFor(-top / window.innerHeight - offset);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      fit();
      onScroll();
    };

    fit();
    onScroll();
    cur = target;
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    if (boards[0]) ro.observe(boards[0]);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [stops, sectionRef, offset]);

  return (
    <div ref={rootRef} className="road-trip absolute inset-0 overflow-hidden bg-ink">

        {/* Stage in photo pixels */}
        <div
          ref={stageRef}
          className="rt-stage absolute left-0 top-0 origin-top-left"
          style={{ width: IMG_W, height: IMG_H }}
        >
          {/* Photo and road markings in black and white */}
          <div className="rt-bw absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/road/desert-road.jpg`}
              alt="A vintage van driving down an empty desert road"
              width={IMG_W}
              height={IMG_H}
              className="absolute inset-0 h-full w-full select-none"
              draggable={false}
            />
            {/* Blend the top edge of the photo into the plain sky above it */}
            <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-ink to-transparent" aria-hidden />
            <svg className="pointer-events-none absolute inset-0" width={IMG_W} height={IMG_H} aria-hidden>
              <g ref={postRef} />
              {/* Solid half of the double centre line */}
              <polygon
                fill="#E9B53C"
                points={[
                  project(-0.041, 0.3),
                  project(-0.019, 0.3),
                  project(-0.019, 1.02),
                  project(-0.041, 1.02),
                ]
                  .map((p) => `${p.x},${p.y}`)
                  .join(" ")}
              />
              <g ref={dashRef} />
            </svg>
          </div>

          {stops.map((st, i) => (
            <Link
              key={st.slug}
              href={`/projects/${st.slug}`}
              ref={(el) => {
                boardsRef.current[i] = el;
              }}
              data-cursor="view"
              data-state="ahead"
              className="rt-board absolute left-0 top-0 block origin-top-left"
              style={{ width: BOARD_BASE_W, visibility: "hidden" }}
              aria-label={`Station ${i + 1}: ${st.title} case study`}
            >
              <span className="rt-sign flux-label mx-auto mb-2 block w-fit border-[3px] border-ink bg-paper px-3 py-1 text-2xl leading-none">
                {`St.${String(i + 1).padStart(2, "0")}`}
              </span>
              <span className="rt-frame relative block border-[3px] border-ink bg-paper p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={st.shot}
                  alt=""
                  loading="lazy"
                  className="rt-shot block aspect-[16/10] w-full border border-ink object-cover object-top"
                />
                <span className="block truncate px-1 pt-2 text-lg font-bold leading-tight">{st.title}</span>
                {/* Call to action on the station itself, shown once the van arrives */}
                <span className="rt-cta absolute inset-x-2 top-2 flex aspect-[16/10] items-end">
                  <span className="flex w-full items-center justify-between bg-ink px-3 py-2 text-base font-medium text-paper">
                    View case study <span aria-hidden>→</span>
                  </span>
                </span>
              </span>
              <span className="relative mx-auto block h-[120px] w-[70%]" aria-hidden>
                <span className="absolute left-0 top-0 h-full w-2 bg-ink" />
                <span className="absolute right-0 top-0 h-full w-2 bg-ink" />
              </span>
            </Link>
          ))}

          {/* The Case station, waiting further down the road */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={stationRef}
            src={`${basePath}/station/station-sprite.webp`}
            alt=""
            width={STATION_CROP.w}
            height={STATION_CROP.h}
            className="rt-station pointer-events-none absolute left-0 top-0 max-w-none origin-top-left select-none grayscale"
            style={{ visibility: "hidden" }}
            draggable={false}
          />

          {/* The van, on its own layer so it can bounce along (and turn into the station) */}
          <div
            className="rt-van-wrap absolute"
            style={{ left: 576, top: 478, width: 185, height: 186, zIndex: 950, transformOrigin: "50% 100%" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/road/van.png`}
              alt=""
              width={185}
              height={186}
              className="rt-van relative select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* Heading and progress */}
        <div className="vs-head pointer-events-none absolute inset-x-0 top-0 z-[1100] pt-24 text-center text-paper md:pt-28">
          {/* Dark band so the white heading reads over the sky */}
          <div className="absolute inset-x-0 top-0 -z-10 h-[52svh] bg-gradient-to-b from-ink via-ink/70 to-transparent" aria-hidden />
          <p className="eyebrow">Road trip</p>
          <h2 id="road-trip-title" className="heading mx-auto mt-2 max-w-2xl px-4 text-3xl md:text-5xl">
            A gallery of shots from the road
          </h2>
          <div className="mx-auto mt-4 flex w-48 items-center gap-3">
            <span ref={countRef} className="flux-label text-base leading-none">
              St.01
            </span>
            <span className="relative h-0.5 flex-1 bg-paper/25">
              <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-paper" />
            </span>
            <span className="flux-label text-base leading-none">{`St.${String(stops.length).padStart(2, "0")}`}</span>
          </div>
        </div>

    </div>
  );
}
