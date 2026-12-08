"use client";

import { useState } from "react";
import type { Service } from "@/data/services";
import { Img } from "./Img";

export function ServiceTabs({ services, intro }: { services: Service[]; intro: string }) {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <>
      <div role="tablist" aria-label="Services" className="flex overflow-x-auto border-x border-b border-line">
        {services.map((svc, i) => (
          <button
            key={svc.slug}
            role="tab"
            id={`tab-${svc.slug}`}
            aria-selected={i === active}
            aria-controls={`panel-${svc.slug}`}
            onClick={() => setActive(i)}
            className={`shrink-0 grow whitespace-nowrap border-r border-line px-5 py-3 text-sm uppercase last:border-r-0 ${
              i === active ? "bg-ink text-paper" : "hover:bg-neutral-100"
            }`}
          >
            {svc.title}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${s.slug}`} aria-labelledby={`tab-${s.slug}`}>
        <div className="grid border-x border-b border-line lg:grid-cols-2">
          <div className="flex flex-col gap-10 px-4 py-8 md:px-8 md:py-10">
            <h2 className="heading text-5xl md:text-7xl">{s.title}</h2>
            <div className="frame relative ml-auto aspect-[4/5] w-full max-w-xs p-2">
              <div className="relative h-full w-full border border-line">
                <Img url={s.cover} alt="" sizes="20rem" />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-10 border-t border-line px-4 py-8 md:px-8 md:py-10 lg:border-l lg:border-t-0">
            <p className="text-pretty text-xl font-medium leading-snug">{s.subtitle}</p>
            <p className="text-pretty text-sm leading-relaxed">{intro}</p>
          </div>
        </div>

        <div className="relative aspect-[16/7] border-x border-b border-line">
          <Img url={s.banner} alt="" sizes="100vw" />
        </div>

        <div className="grid border-x border-b border-line lg:grid-cols-2">
          <div className="px-4 py-8 text-center md:px-8 md:py-10">
            <p className="eyebrow mb-4">My approach to</p>
            <p className="frame mx-auto max-w-md px-4 py-3 text-3xl">{s.title}</p>
            <p className="mx-auto mt-8 max-w-md text-pretty text-sm leading-relaxed">{s.short}</p>
          </div>
          <ul className="border-t border-line px-4 py-8 md:px-8 md:py-10 lg:border-l lg:border-t-0">
            {s.details.map((d) => (
              <li key={d} className="border-b border-dotted border-line py-3 text-sm uppercase last:border-b-0">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
