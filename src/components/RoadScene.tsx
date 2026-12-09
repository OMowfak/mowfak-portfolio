import type { CSSProperties, ReactNode } from "react";
import { src } from "@/lib/image";

const IMG = (id: string) => src(`https://framerusercontent.com/images/${id}`);

const VAN = IMG("xfodcZzI74RckDDR9dpZMNstybE.png");
const WHEEL = IMG("xlDZvoblpcObpOiqsbtn64Fkr2A.png");

/** The strip drifts left by exactly one period, then loops — so the scenery repeats every PERIOD px. */
const PERIOD = 1200;
const COPIES = 3;

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* ---------- Design-themed line drawings ---------- */

export function Signpost({ label }: { label: string }) {
  return (
    <div className="flex h-full flex-col items-center">
      <span className="flux-label whitespace-nowrap border-2 border-ink bg-paper px-2.5 py-1 text-[15px] leading-none">
        {label}
      </span>
      <span className="w-0.5 flex-1 bg-ink" />
    </div>
  );
}

export function PenTool() {
  return (
    <svg viewBox="0 0 150 90" className="h-full w-full">
      {/* bezier curve with anchors and handles */}
      <path d="M6 70 C 40 10, 90 10, 120 52" {...line} />
      <path d="M6 70 L 26 34" {...line} strokeWidth={1} strokeDasharray="3 3" />
      <path d="M120 52 L 98 16" {...line} strokeWidth={1} strokeDasharray="3 3" />
      <rect x="2" y="66" width="8" height="8" fill="var(--color-paper)" stroke="currentColor" strokeWidth={1.5} />
      <rect x="116" y="48" width="8" height="8" fill="currentColor" />
      <circle cx="26" cy="34" r="3" fill="currentColor" />
      <circle cx="98" cy="16" r="3" fill="currentColor" />
      {/* pen nib */}
      <g transform="translate(118 50) rotate(-35)">
        <path d="M0 0 L -10 22 L -6 36 L 6 36 L 10 22 Z" fill="var(--color-paper)" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
        <path d="M0 0 L 0 16" {...line} strokeWidth={1.5} />
        <circle cx="0" cy="18" r="2" fill="currentColor" />
        <rect x="-8" y="36" width="16" height="8" fill="currentColor" />
      </g>
    </svg>
  );
}

export function SelectionFrame() {
  const handles = [
    [0, 0], [60, 0], [120, 0], [0, 40], [120, 40], [0, 80], [60, 80], [120, 80],
  ];
  return (
    <div className="relative h-full w-full">
      <span className="absolute -top-5 left-0 text-[10px] font-medium uppercase tracking-wide">Frame · 1440</span>
      <svg viewBox="-5 -5 130 90" className="h-full w-full overflow-visible">
        <rect x="0" y="0" width="120" height="80" fill="var(--color-paper)" stroke="currentColor" strokeWidth={1.5} />
        <text x="60" y="52" textAnchor="middle" fontSize="34" fontWeight="500" fill="currentColor">Aa</text>
        {handles.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="var(--color-paper)" stroke="currentColor" strokeWidth={1.5} />
        ))}
      </svg>
    </div>
  );
}

export function Cursor({ name }: { name: string }) {
  return (
    <div className="flex items-start">
      <svg viewBox="0 0 24 30" className="h-[30px] w-6 shrink-0">
        <path d="M3 2 L 3 25 L 9 19 L 13 28 L 17 26 L 13 17 L 21 17 Z" fill="currentColor" stroke="var(--color-paper)" strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
      <span className="mt-5 bg-ink px-2 py-0.5 text-[11px] font-medium text-paper">{name}</span>
    </div>
  );
}

export function StickyNote({ text }: { text: string }) {
  return (
    <div className="flex h-full w-full -rotate-6 flex-col justify-between border-2 border-ink bg-paper p-2 shadow-[4px_4px_0_0_var(--color-ink)]">
      <span className="text-[12px] font-medium uppercase leading-tight">{text}</span>
      <span className="self-end text-[10px]">— OM</span>
    </div>
  );
}

export function PhoneWireframe() {
  return (
    <svg viewBox="0 0 60 110" className="h-full w-full">
      <rect x="2" y="2" width="56" height="106" rx="9" {...line} />
      <path d="M22 9 H 38" {...line} />
      <rect x="9" y="18" width="42" height="26" {...line} strokeWidth={1.5} />
      <path d="M9 18 L 51 44 M51 18 L 9 44" {...line} strokeWidth={1} />
      <path d="M9 52 H 45 M9 59 H 37 M9 66 H 41" {...line} strokeWidth={1.5} />
      <rect x="9" y="78" width="42" height="11" rx="5.5" fill="currentColor" />
      <path d="M24 100 H 36" {...line} />
    </svg>
  );
}

export function Swatches() {
  const tones = ["#000", "#444", "#888", "#ccc"];
  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex">
        {tones.map((t, i) => (
          <span
            key={t}
            className="-ml-2 block size-8 rounded-full border-2 border-ink first:ml-0"
            style={{ background: t, zIndex: tones.length - i }}
          />
        ))}
      </div>
      <span className="text-[10px] font-medium uppercase tracking-wide">#000000</span>
    </div>
  );
}

export function ComponentIcon() {
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full">
      <path d="M30 4 L 40 14 L 30 24 L 20 14 Z M46 20 L 56 30 L 46 40 L 36 30 Z M30 36 L 40 46 L 30 56 L 20 46 Z M14 20 L 24 30 L 14 40 L 4 30 Z" {...line} />
    </svg>
  );
}

export function LayoutGrid() {
  return (
    <svg viewBox="0 0 110 70" className="h-full w-full">
      <rect x="1" y="1" width="108" height="68" {...line} strokeWidth={1.5} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={7 + i * 16.6} y="7" width="12" height="56" fill="currentColor" opacity={0.12} />
      ))}
      <path d="M7 7 H 103" {...line} strokeWidth={1} strokeDasharray="2 3" />
    </svg>
  );
}

/* ---------- Layout of one period (x from the left, bottom above the road) ---------- */

type Item = { x: number; bottom: number; w: number; h?: number; node: ReactNode };

const items: Item[] = [
  { x: 10, bottom: 0, w: 110, h: 120, node: <Signpost label="UX RESEARCH" /> },
  { x: 160, bottom: 70, w: 140, h: 84, node: <PenTool /> },
  { x: 330, bottom: 0, w: 120, h: 80, node: <SelectionFrame /> },
  { x: 480, bottom: 112, w: 90, node: <Cursor name="Omar" /> },
  { x: 500, bottom: 4, w: 70, h: 70, node: <StickyNote text="Ship it!" /> },
  { x: 620, bottom: 0, w: 120, h: 132, node: <Signpost label="PROTOTYPE →" /> },
  { x: 770, bottom: 0, w: 52, h: 96, node: <PhoneWireframe /> },
  { x: 850, bottom: 96, w: 120, node: <Swatches /> },
  { x: 880, bottom: 0, w: 100, h: 64, node: <LayoutGrid /> },
  { x: 1020, bottom: 60, w: 44, h: 44, node: <ComponentIcon /> },
  { x: 1090, bottom: 0, w: 90, h: 104, node: <Signpost label="UI KIT" /> },
];

/** The van driving down the road past design tools, recreated from the Framer “Projects x Car” section. */
export function RoadScene() {
  return (
    <div className="road-scene relative overflow-hidden border-b-2 border-ink pt-10" aria-hidden>
      {/* Drifting design scenery — repeats every PERIOD px so the loop is seamless */}
      <div
        className="road-strip absolute bottom-0 left-0 h-[190px] text-ink"
        style={{ width: PERIOD * COPIES }}
      >
        {Array.from({ length: COPIES }, (_, c) =>
          items.map((it, i) => {
            const style: CSSProperties = { left: c * PERIOD + it.x, bottom: it.bottom, width: it.w, height: it.h };
            return (
              <div key={`${c}-${i}`} className="absolute" style={style}>
                {it.node}
              </div>
            );
          }),
        )}
      </div>

      {/* The van, in black and white */}
      <div className="van relative z-10 mx-auto w-[min(425px,88vw)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={VAN} alt="" width={425} height={190} className="block h-auto w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={WHEEL} alt="" className="wheel absolute bottom-[6.6%] right-[20.5%] w-[10.35%]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={WHEEL} alt="" className="wheel absolute bottom-[6.6%] left-[19.3%] w-[10.35%]" />
      </div>
    </div>
  );
}
