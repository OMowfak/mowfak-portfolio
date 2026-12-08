import Link from "next/link";
import { nav, site, socials } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="shell grid gap-12 py-14 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="display text-[18vw] leading-none text-paper/90 md:text-[9rem]" aria-hidden>
            {site.shortName}
          </p>
        </div>
        <p className="max-w-xs text-sm text-paper/80 md:justify-self-end">{site.footerBlurb}</p>

        <nav aria-label="Footer" className="flex flex-col gap-1">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => (
            <Link key={item.href} href={item.href} className="w-fit text-2xl hover:underline hover:underline-offset-4">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col justify-end gap-6 text-sm text-paper/80">
          <p>{site.footerNote}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 uppercase">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="self-end text-xs uppercase text-paper/50 md:justify-self-end">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
