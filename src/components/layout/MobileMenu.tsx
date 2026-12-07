"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { content } from "@/content";
import { whatsappLink } from "@/lib/client/site";
import { useLenisRef } from "@/components/motion/Providers";
import { BOOK_HREF, NAV_ALL } from "./nav";

const FOCUSABLE = 'a[href], button:not([disabled])';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const skipRestore = useRef(false);
  const lenis = useLenisRef();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const smooth = lenis?.current;
    smooth?.stop();
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    // Menu is mobile-only: close it (and release the scroll lock) when the viewport becomes desktop.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) {
        skipRestore.current = true;
        onClose();
      }
    };
    desktop.addEventListener("change", onDesktop);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      smooth?.start();
      if (!skipRestore.current) previous?.focus();
      skipRestore.current = false;
    };
  }, [open, onClose, lenis]);

  // Following a link moves the user elsewhere: do not pull focus back to the hamburger.
  const navigate = () => {
    skipRestore.current = true;
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="fixed inset-0 z-[70] flex flex-col bg-white px-6 pb-8 pt-3"
          data-lenis-prevent
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: reduce ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex h-12 items-center justify-between">
            <span className="t-nav">Menú</span>
            <button type="button" onClick={onClose} aria-label="Cerrar menú" className="-mr-2 flex size-12 items-center justify-center">
              <span aria-hidden="true" className="relative block size-5">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-ink" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-ink" />
              </span>
            </button>
          </div>
          <nav aria-label="Móvil" className="mt-10 flex flex-1 flex-col justify-center gap-1">
            {NAV_ALL.map((l, i) => (
              <motion.div key={l.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                <Link href={l.href} onClick={navigate} className="t-h2 block py-2 hover:text-mocha-deep">
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <Link href={BOOK_HREF} onClick={navigate} className="btn btn-primary w-full !rounded-none">
              Agendar cita
            </Link>
            <a href={whatsappLink()} className="btn btn-ghost w-full !rounded-none" target="_blank" rel="noopener noreferrer">
              WhatsApp · {content.doctor.phoneDisplay}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
