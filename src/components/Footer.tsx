import Link from "next/link";
import { nav, site, socials } from "@/data/site";

/** Footer laid out like the Framer version: blurb top-right, menu left, socials, note, Hire me and copyright along the bottom. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="shell grid grid-cols-1 gap-10 px-4 pb-8 pt-10 md:grid-cols-[1fr_1fr_20rem] md:px-8">
        <p className="max-w-xs text-sm text-paper/85 md:col-start-3">{site.footerBlurb}</p>

        <nav aria-label="Footer" className="flex flex-col md:col-span-3 md:mt-10">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => (
            <Link key={item.href} href={item.href} className="w-fit text-2xl font-medium leading-snug hover:opacity-60">
              {item.label}
            </Link>
          ))}
        </nav>

        <ul className="flex flex-col gap-0.5 self-end text-xs uppercase">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="max-w-sm self-end text-sm text-paper/85">{site.footerNote}</p>
        <div className="flex flex-col gap-6 self-end md:items-end">
          <a href={`mailto:${site.email}`} className="btn-ghost text-base">
            Hire me <span aria-hidden className="ml-6">→</span>
          </a>
          <p className="text-xs uppercase text-paper/50 md:self-start">
            © {year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
