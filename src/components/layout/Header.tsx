"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { BOOK_HREF, NAV_LINKS } from "./nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled((prev) => (prev === y > 24 ? prev : y > 24)));

  return (
    <>
      <motion.header
        initial={{ y: -16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled ? "bg-bone/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between">
          <Logo />
          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="link-underline py-1 text-[0.9rem] font-medium text-ink-soft hover:text-ink">
                {l.label}
              </Link>
            ))}
            <Link href={BOOK_HREF} className="btn btn-primary !min-h-11 !px-6">
              Agendar cita
            </Link>
          </nav>
          <button
            type="button"
            className="relative -mr-2 flex size-12 items-center justify-center lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[7px]">
              <span className="block h-px bg-ink" />
              <span className="block h-px w-4 self-end bg-ink" />
            </span>
          </button>
        </div>
      </motion.header>
      <MobileMenu open={open} onClose={close} />
    </>
  );
}
