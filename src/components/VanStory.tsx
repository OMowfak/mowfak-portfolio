"use client";

import { useEffect, useRef } from "react";
import { CaseStation, caseStationPlan, type CaseStop } from "./CaseStation";
import { RoadTrip, roadTripPlan, STATION_CROP, type RoadStop } from "./RoadTrip";

/** Screens of scrolling spent zooming from the road into the gas station. */
const HANDOVER = 1.3;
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
      const screens = -section.getBoundingClientRect().top / window.innerHeight;
      const t = clamp((screens - road) / HANDOVER);
      // Zoom over the first 80%, so both pictures line up exactly before the cross-fade ends.
      const e = ease(clamp(t / 0.8));

      // Zoom the road scene so the station on the roadside grows into the full station photo.
      roadEl.style.transform = "none";
      let k = 1;
      let tx = 0;
      let ty = 0;
      if (e > 0) {
        const sprite = roadEl.querySelector<HTMLElement>(".rt-station");
        const stage = stationEl.querySelector<HTMLElement>(".cs-stage");
        if (sprite && stage) {
          const r = sprite.getBoundingClientRect();
          const st = stage.getBoundingClientRect();
          const s2 = st.width / 1344;
          const targetLeft = st.left + STATION_CROP.x * s2;
          const targetTop = st.top + STATION_CROP.y * s2;
          const K = (STATION_CROP.w * s2) / Math.max(1, r.width);
          k = 1 + (K - 1) * e;
          tx = (targetLeft - r.left * K) * e;
          ty = (targetTop - r.top * K) * e;
        }
      }
      roadEl.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
      // Soften the road picture's edges while zooming, so it melts into the station underneath.
      const edge = e > 0 ? "linear-gradient(to right, #000 calc(100% - 90px), transparent)" : "none";
      roadEl.style.maskImage = edge;
      roadEl.style.webkitMaskImage = edge;

      // The station sits underneath (so the zoom never shows an empty edge); the road fades
      // away only at the end, when both pictures line up.
      const f = clamp((t - 0.75) / 0.25);
      roadEl.style.opacity = String(1 - f);
      roadEl.style.visibility = f >= 1 ? "hidden" : "visible";
      stationEl.style.opacity = t > 0 ? "1" : "0";
      stationEl.style.visibility = t > 0 ? "visible" : "hidden";
      // The pumps' displays and the sign appear with the station, not during the zoom.
      stationEl.style.setProperty("--cs-ui", String(f));
      // Headings: the road's leaves as the zoom starts, the station's arrives as it ends.
      if (roadHead) roadHead.style.opacity = String(clamp(1 - t * 4) / Math.max(0.001, 1 - f));
      if (stationHead) stationHead.style.opacity = String(clamp((t - 0.8) * 5));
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
