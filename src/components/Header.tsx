"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 pt-3 backdrop-blur">
      <div className="shell">
        <div className="frame flex items-stretch justify-between bg-paper">
          <Link href="/" className="flex items-center px-4 py-2 text-2xl tracking-[0.12em] md:px-6" aria-label="Home">
            {site.shortName}
          </Link>

          <nav aria-label="Main" className="hidden items-stretch md:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center border-l border-line px-5 text-sm uppercase transition-colors hover:bg-ink hover:text-paper ${
                    active ? "bg-ink text-paper" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-3 border-l border-line bg-ink px-5 text-sm uppercase text-paper"
            >
              Hire me <span aria-hidden>→</span>
            </a>
          </nav>

          <button
            type="button"
            className="flex w-14 items-center justify-center border-l border-line bg-ink text-paper md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6" aria-hidden>
              <span
                className={`absolute left-0 h-px w-6 bg-paper transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-6 bg-paper transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="frame mt-[-1px] bg-paper md:hidden">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="block border-b border-line px-4 py-4 text-2xl uppercase last:border-b-0">
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center justify-between bg-ink px-4 py-4 uppercase text-paper">
              Hire me <span aria-hidden>→</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
