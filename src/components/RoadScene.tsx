import { src } from "@/lib/image";

const IMG = (id: string) => src(`https://framerusercontent.com/images/${id}`);

const VAN = IMG("xfodcZzI74RckDDR9dpZMNstybE.png");
const WHEEL = IMG("xlDZvoblpcObpOiqsbtn64Fkr2A.png");
const SIGN = IMG("eALG3FzEBgjXvCvyaPScX2hM0.jpg");
const ROCKS = IMG("Jhlmc2DEGQFasWQR1FyZ879XiY.png");
const CACTUS = IMG("ZxdFcIZpJx4beLA3kA1rYeYG8E.png");
const BUSH = IMG("ypsXXIIvlI0jkk5bcdjK2RyEDw.png");

/** Scenery positions copied from the Framer "Background" strip (2384 × 145, drifts 1200px every 45s). */
const scenery: { kind: "sign" | "img"; src?: string; x: number; y: number; w: number; h: number }[] = [
  { kind: "sign", x: 951, y: -26.5, w: 70, h: 123 },
  { kind: "sign", x: 1864, y: -26.5, w: 70, h: 123 },
  { kind: "img", src: ROCKS, x: -48.5, y: 27, w: 179, h: 80 },
  { kind: "img", src: CACTUS, x: 121.5, y: -28.5, w: 179, h: 113 },
  { kind: "img", src: CACTUS, x: 338.5, y: -6.5, w: 179, h: 113 },
  { kind: "img", src: BUSH, x: 621, y: -55, w: 148, h: 96 },
  { kind: "img", src: CACTUS, x: 1019.5, y: -48.5, w: 179, h: 113 },
  { kind: "img", src: ROCKS, x: 489.5, y: 14, w: 123, h: 54 },
  { kind: "img", src: BUSH, x: 1577, y: -10, w: 108, h: 70 },
  { kind: "img", src: BUSH, x: 1500, y: -34, w: 108, h: 70 },
  { kind: "img", src: ROCKS, x: 816, y: 46, w: 124, h: 54 },
  { kind: "img", src: ROCKS, x: 1143, y: 21, w: 180, h: 80 },
  { kind: "img", src: CACTUS, x: 1910.5, y: -34.5, w: 179, h: 113 },
  { kind: "img", src: CACTUS, x: 2127.5, y: -12.5, w: 179, h: 113 },
  { kind: "img", src: BUSH, x: 2314, y: -71.5, w: 180, h: 117 },
  { kind: "img", src: ROCKS, x: 1680, y: 8, w: 124, h: 54 },
  { kind: "img", src: ROCKS, x: 2006, y: 40, w: 124, h: 54 },
];

/** The van driving through the desert, recreated from the Framer “Projects x Car” section. */
export function RoadScene() {
  return (
    <div className="road-scene relative overflow-hidden border-b border-line pt-10" aria-hidden>
      {/* Drifting scenery */}
      <div className="road-strip absolute left-0 top-12 h-[145px] w-[2384px] overflow-hidden">
        {scenery.map((s, i) =>
          s.kind === "sign" ? (
            <div
              key={i}
              className="absolute flex flex-col items-center px-2 pt-2"
              style={{ left: s.x, top: s.y, width: s.w, height: s.h }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SIGN} alt="" width={54} height={60} className="w-[54px]" />
              <span className="w-px flex-1 bg-ink" />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={s.src}
              alt=""
              className="absolute object-contain"
              style={{ left: s.x, top: s.y, width: s.w, height: s.h }}
            />
          ),
        )}
      </div>

      {/* The van */}
      <div className="relative z-10 mx-auto w-[min(425px,88vw)]">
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
