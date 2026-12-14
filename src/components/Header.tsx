"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site, socials } from "@/data/site";
import { AudioToggle } from "./AudioToggle";

/** Framer-style header: a black bar with a white frame holding the logo, the “Play & scroll” music button, and a menu square that opens a full menu panel. */
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 pt-4">
      <div className="shell">
        <div className="relative">
          <div className="frame flex items-stretch justify-between border-paper bg-ink text-paper">
            <Link
              href="/"
              className="flex items-center py-2 pl-5 text-2xl font-bold tracking-tight focus-visible:outline-paper md:pl-8 md:text-[28px]"
              aria-label={`${site.name} — home`}
            >
              {site.shortName}
            </Link>
            <div className="flex items-stretch">
              <AudioToggle />
              <button
                type="button"
                className="m-1.5 flex h-11 w-11 items-center justify-center border border-paper bg-ink text-paper focus-visible:outline-paper"
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="relative block h-3.5 w-6" aria-hidden>
                  <span
                    className={`absolute right-0 h-px bg-paper transition-all duration-300 ${
                      open ? "top-[7px] w-6 rotate-45" : "top-0 w-4"
                    }`}
                  />
                  <span
                    className={`absolute right-0 top-[7px] h-px w-6 bg-paper transition-opacity ${open ? "opacity-0" : ""}`}
                  />
                  <span
                    className={`absolute right-0 h-px w-6 bg-paper transition-all duration-300 ${
                      open ? "top-[7px] -rotate-45" : "top-[14px]"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          <div
            id="site-menu"
            className={`absolute inset-x-0 top-full origin-top border border-t-0 border-paper bg-ink p-6 text-paper transition-[opacity,transform] duration-300 md:p-8 ${
              open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-10 md:flex-row">
              <nav aria-label="Main" className="flex flex-col gap-1 md:w-[70%]">
                {[{ href: "/", label: "Home" }, ...nav].map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`w-fit text-4xl font-medium leading-tight transition-opacity hover:opacity-60 ${
                        active ? "underline underline-offset-8" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="flex flex-1 flex-col justify-between gap-8 text-sm">
                <p className="text-paper/80">{site.footerBlurb}</p>
                <ul className="flex flex-col gap-1 text-xs">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={`mailto:${site.email}`} className="btn w-fit bg-paper text-ink">
                  Hire me <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
