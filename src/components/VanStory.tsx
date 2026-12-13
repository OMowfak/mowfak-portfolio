"use client";

import { useEffect, useRef } from "react";
import { CaseStation, caseStationPlan, type CaseStop } from "./CaseStation";
import { RoadTrip, roadTripPlan, type RoadStop } from "./RoadTrip";

/** Screens of scrolling spent cross-fading from the road into the gas station. */
const HANDOVER = 0.9;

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
      const screens = -section.getBoundingClientRect().top / window.innerHeight;
      const t = Math.min(1, Math.max(0, (screens - road) / HANDOVER));
      // The road pushes in as it fades; the station settles from a slight zoom.
      roadEl.style.opacity = String(1 - t);
      roadEl.style.transform = `scale(${1 + 0.08 * t})`;
      roadEl.style.visibility = t >= 1 ? "hidden" : "visible";
      stationEl.style.opacity = String(t);
      stationEl.style.transform = `scale(${1.06 - 0.06 * t})`;
      stationEl.style.visibility = t <= 0 ? "hidden" : "visible";
      // Swap the headings without overlapping them: old one out first, new one in last.
      if (roadHead) roadHead.style.opacity = String(clamp(1 - t * 2.5) / Math.max(0.001, 1 - t));
      if (stationHead) stationHead.style.opacity = String(clamp((t - 0.6) * 2.5) / Math.max(0.001, t));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [road]);

  return (
    <section
      ref={sectionRef}
      className="van-story relative"
      style={{ height: `${height}svh` }}
      aria-label="The van's road trip: UI shots, then case studies"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#8f8f8f]">
        <div ref={roadRef} className="absolute inset-0 origin-[50%_75%]">
          <RoadTrip stops={shots} sectionRef={sectionRef} offset={0} />
        </div>
        <div ref={stationRef} className="invisible absolute inset-0 opacity-0">
          <CaseStation stops={cases} total={totalCases} sectionRef={sectionRef} offset={stationStart} />
        </div>
      </div>
    </section>
  );
}
