import Link from "next/link";
import { src } from "@/lib/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const logoSrc = (url: string) => (url.startsWith("/") ? `${basePath}${url}` : src(url));
import { achievements, decor, workedWith } from "@/data/site";
import { Img } from "./Img";

export function PageTitle({ children }: { children: string }) {
  return (
    <div className="frame border-t-0 px-4 py-6 md:px-8 md:py-10">
      <h1 className="display rise break-words text-[15vw] uppercase md:text-[9.5rem]">{children}</h1>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-10">
      <div className="mb-10 flex items-center justify-between">
        <p className="eyebrow">{eyebrow}</p>
        {action && (
          <Link href={action.href} className="btn-ghost">
            {action.label} <span aria-hidden>→</span>
          </Link>
        )}
      </div>
      <h2 className="heading max-w-3xl text-4xl md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-pretty text-base md:text-lg">{intro}</p>}
    </div>
  );
}

export function Achievements() {
  return (
    <section className="shell py-24" aria-labelledby="achievements">
      <SectionHead
        eyebrow="Recognitions"
        title="Achievements & certifications"
        intro="Milestones that shaped how I work — competing at IEEE Victoris, mentoring 25+ designers at CAT Reloaded, and continuously sharpening my craft with Uxcel."
      />
      <ol className="frame">
        {achievements.map((a, i) => (
          <li
            key={`${a.title}-${a.detail}`}
            className="flex items-center gap-4 border-b border-line px-4 py-4 transition-colors last:border-b-0 hover:bg-ink hover:text-paper md:px-6"
          >
            <span className="w-10 font-mono text-sm tabular-nums">[{i + 1}]</span>
            <span className="heading flex-1 text-2xl md:text-4xl">{a.title}</span>
            <span className="border border-current px-3 py-1 text-sm">{a.detail}</span>
            <span aria-hidden className="hidden text-xl sm:inline">
              ★
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WorkedWith() {
  return (
    <section className="shell py-24" aria-labelledby="worked-with">
      <div className="frame px-4 py-12 text-center md:py-16">
        <p className="eyebrow mb-6">Worked with</p>
        <h2 id="worked-with" className="heading mx-auto max-w-3xl text-4xl md:text-6xl">
          Teams and products I’ve helped shape.
        </h2>
      </div>
      <ul className="grid grid-cols-2 gap-px border-x border-b border-line bg-line md:grid-cols-4 lg:grid-cols-6">
        {workedWith.map((c) => (
          <li
            key={c.name}
            tabIndex={0}
            className="logo-cell group relative flex min-h-32 items-center justify-center overflow-hidden bg-paper px-6 pb-9 pt-7 outline-none md:min-h-40"
            style={c.hoverBg ? ({ ["--hover-bg" as string]: c.hoverBg } as React.CSSProperties) : undefined}
            data-dark={c.hoverBg ? "" : undefined}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc(c.logo)}
              alt={c.name}
              loading="lazy"
              className={`logo ${c.invert ? "logo-invert" : "logo-mono"} h-auto w-auto max-w-full object-contain ${
                c.size === "lg" ? "max-h-16 md:max-h-20" : "max-h-10 md:max-h-12"
              }`}
            />
            <span className="logo-name pointer-events-none absolute inset-x-0 bottom-3 px-2 text-center text-[11px] font-medium uppercase tracking-wide">
              {c.name}
            </span>
          </li>
        ))}
        <li className="col-span-1 bg-ink">
          <Link
            href="/contact"
            className="flex h-full min-h-32 flex-col items-center justify-center gap-2 px-4 text-center text-paper md:min-h-40"
          >
            <span className="flux-label text-xl leading-none md:text-2xl">Your product?</span>
            <span className="text-[11px] font-medium uppercase tracking-wide">Let’s talk →</span>
          </Link>
        </li>
      </ul>
      <p className="mx-auto mt-8 max-w-md text-center text-sm">
        From BNPL fintech and hospital systems to student communities, I’ve designed across Fintech, Healthcare, HR,
        Governance, EdTech, and Tourism.
      </p>
    </section>
  );
}

export function RoadBanner({
  eyebrow,
  title,
  cta,
  image = decor.road,
}: {
  eyebrow?: string;
  title: string;
  cta?: { href: string; label: string };
  image?: string;
}) {
  return (
    <section className="relative isolate flex h-[100svh] min-h-[560px] items-start justify-center overflow-hidden border-y border-line">
      <Img url={image} alt="" className="-z-10" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-paper/70 via-paper/10 to-transparent" />
      <div className="shell flex flex-col items-center pt-16 text-center">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="heading max-w-4xl text-4xl md:text-7xl">{title}</h2>
        {cta && (
          <Link href={cta.href} className="btn mt-8">
            {cta.label} <span aria-hidden>→</span>
          </Link>
        )}
      </div>
    </section>
  );
}
