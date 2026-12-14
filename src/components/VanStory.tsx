"use client";

import { useEffect, useRef } from "react";
import { CaseStation, caseStationPlan, type CaseStop } from "./CaseStation";
import { RoadTrip, roadTripPlan, type RoadStop } from "./RoadTrip";

/** Screens of scrolling spent turning off the road and into the gas station. */
const HANDOVER = 2.2;
const TURN = 0.6; // share of the handover spent turning towards the station
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * One pinned section that tells the van's story: it drives down the road past billboards of
 * UI shots, then pulls into the Case station where every pump is a featured case study.
 */
export function VanStory({
  shots,
  cases,
  totalCases,
}: {
  shots: RoadStop[];
  cases: CaseStop[];
  totalCases: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const stationRef = useRef<HTMLDivElement>(null);

  const road = roadTripPlan(shots.length).screens;
  const station = caseStationPlan(cases.length).screens;
  const stationStart = road + HANDOVER;
  const height = (stationStart + station + 1.2) * 100;

  useEffect(() => {
    const section = sectionRef.current;
    const roadEl = roadRef.current;
    const stationEl = stationRef.current;
    if (!section || !roadEl || !stationEl) return;

    const roadHead = roadEl.querySelector<HTMLElement>(".vs-head");
    const stationHead = stationEl.querySelector<HTMLElement>(".vs-head");
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let raf = 0;
    const update = () => {
      raf = 0;
      const W = section.clientWidth;
      const H = window.innerHeight;
      const screens = -section.getBoundingClientRect().top / H;
      const t = clamp((screens - road) / HANDOVER);
      const turn = ease(clamp(t / TURN)); // camera and van swing right, towards the station
      const enter = ease(clamp((t - TURN) / (1 - TURN))); // then roll in through the entrance
      const vanWrap = roadEl.querySelector<HTMLElement>(".rt-van-wrap");

      roadEl.style.transform = "none";
      if (vanWrap) vanWrap.style.transform = "none";
      let transform = "none";
      let vanTransform = "none";
      if (t > 0) {
        const sprite = roadEl.querySelector<HTMLElement>(".rt-station");
        const stage = roadEl.querySelector<HTMLElement>(".rt-stage");
        if (sprite && stage && vanWrap) {
          const st = stage.getBoundingClientRect();
          const sp = sprite.getBoundingClientRect();
          const vr = vanWrap.getBoundingClientRect();
          const kStage = st.width / 1344;
          // Pan so the station (its canopy, right of the sign) ends up centred, zooming in just
          // enough that the photo always covers the screen, then push in through the entrance.
          const pan = Math.max(0, sp.left + sp.width * 0.62 - W / 2);
          // (the road scene clips its photo at the screen edge, so the zoom alone must cover the pan)
          const kTurn = Math.max(1, (W / 2 + pan) / (W / 2)) * 1.02;
          const k = (1 + (kTurn - 1) * turn) * (1 + 0.18 * enter);
          // Zoom around the van's wheels, so the road stays in view on tall phone screens too.
          const cy = vr.bottom;
          transform = `translate(${-pan * turn}px, 0px) translate(${W / 2}px, ${cy}px) scale(${k}) translate(${-W / 2}px, ${-cy}px)`;

          // The van stays in front of the camera while it steers right: it swings out, yaws and
          // leans into the turn, then straightens as the camera catches up.
          const swing = Math.sin(Math.PI * turn);
          const vanCx = vr.left + vr.width / 2;
          // It keeps its wheels on the ground (moves with the zoom) but drives away a little.
          const s = 1 / k ** 0.55;
          const wantX = W / 2 + 46 * swing;
          const dxScreen = (wantX + pan * turn - W / 2) / k + W / 2 - vanCx;
          vanTransform = `translate(${dxScreen / kStage}px, 0px) perspective(700px) rotateY(${-34 * swing}deg) rotate(${1.6 * swing}deg) scale(${s})`;
        }
      }
      roadEl.style.transform = transform;
      if (vanWrap) vanWrap.style.transform = vanTransform;

      // The station picture waits underneath; the road fades away once the van is at the entrance.
      const f = clamp((t - 0.8) / 0.2);
      roadEl.style.opacity = String(1 - f);
      roadEl.style.filter = f > 0 ? `blur(${(6 * f).toFixed(2)}px)` : "none";
      roadEl.style.visibility = f >= 1 ? "hidden" : "visible";
      stationEl.style.transform = `scale(${1.07 - 0.07 * f})`;
      stationEl.style.opacity = t > TURN ? "1" : "0";
      stationEl.style.visibility = t > TURN ? "visible" : "hidden";
      stationEl.style.setProperty("--cs-ui", String(f));
      if (roadHead) roadHead.style.opacity = String(clamp(1 - t * 5) / Math.max(0.001, 1 - f));
      if (stationHead) stationHead.style.opacity = String(clamp((t - 0.85) / 0.15));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // How far the pinned scene travels while the section scrolls past (see .van-pin in globals.css).
    const setTravel = () =>
      section.style.setProperty("--van-travel", `${Math.max(0, section.offsetHeight - window.innerHeight)}px`);
    const onResize = () => {
      setTravel();
      onScroll();
    };
    setTravel();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [road]);

  return (
    <section
      ref={sectionRef}
      className="van-story relative bg-ink"
      style={{ height: `${height}svh` }}
      aria-label="The van's road trip: UI shots, then case studies"
    >
      <div className="van-pin h-[100svh] overflow-hidden bg-ink">
        <div ref={stationRef} className="invisible absolute inset-0 opacity-0">
          <CaseStation stops={cases} total={totalCases} sectionRef={sectionRef} offset={stationStart} />
        </div>
        <div ref={roadRef} className="absolute inset-0 origin-top-left will-change-transform">
          <RoadTrip stops={shots} sectionRef={sectionRef} offset={0} />
        </div>
      </div>
    </section>
  );
}
