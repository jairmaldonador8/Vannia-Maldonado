"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Wordmark } from "@/components/brand/Wordmark";
import { MobileMenu } from "./MobileMenu";
import { BOOK_HREF, NAV_LEFT, NAV_RIGHT } from "./nav";

const linkCls = "t-nav link-underline py-2 text-ink hover:text-mocha-deep";

export function Header() {
  const home = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled((prev) => (prev === y > 8 ? prev : y > 8)));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-500 ${scrolled || !home ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}
      >
        <div className="mx-auto grid h-[var(--header-h)] max-w-[120rem] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 sm:px-8">
          <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
            {NAV_LEFT.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>{l.label}</Link>
            ))}
          </nav>
          <span className="lg:hidden" />

          {/* centre: docked wordmark (the home overlay travels to #wm-slot) */}
          {home ? (
            <span id="wm-slot" aria-hidden="true" className="wm-docked block h-4" />
          ) : (
            <Link href="/" aria-label="Dra. Vannia Maldonado — inicio" className="wm-docked block text-ink">
              <Wordmark />
            </Link>
          )}

          <div className="flex items-center justify-end gap-8">
            <nav aria-label="Secundaria" className="hidden items-center gap-8 lg:flex">
              {NAV_RIGHT.map((l) => (
                <Link key={l.href} href={l.href} className={linkCls}>{l.label}</Link>
              ))}
              <Link href={BOOK_HREF} className="t-nav border border-ink px-4 py-2.5 text-ink transition-colors hover:bg-ink hover:text-white">
                Agendar cita
              </Link>
            </nav>
            <button
              type="button"
              className="t-nav -mr-2 px-2 py-4 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Menú
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  );
}
