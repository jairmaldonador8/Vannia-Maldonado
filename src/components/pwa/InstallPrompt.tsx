"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { closeIosSheet, dismissInstall, promptInstall, useInstallState } from "./install-store";

export { InstallButton } from "./InstallButton";

function IosSheet({ open }: { open: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal(); // native focus trap, Esc, and focus return
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="ios-install-title"
      onClose={closeIosSheet}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto w-[min(92vw,26rem)] rounded-3xl bg-bone p-0 text-ink shadow-lift backdrop:bg-ink/40 max-sm:mb-0 max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
    >
      <div className="p-6">
        <h2 id="ios-install-title" className="font-display text-2xl italic">
          Instala la app en tu iPhone
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-mocha-deep">
          <li>
            Toca el botón <strong>Compartir</strong>{" "}
            <svg aria-hidden className="inline-block h-4 w-4 align-[-2px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
            </svg>{" "}
            en la barra de Safari.
          </li>
          <li>
            Desplázate y elige <strong>&ldquo;Añadir a pantalla de inicio&rdquo;</strong>.
          </li>
          <li>
            Confirma con <strong>Añadir</strong>.
          </li>
        </ol>
        <div className="mt-6 flex justify-end">
          <button type="button" className="btn btn-primary" onClick={() => ref.current?.close()} autoFocus>
            Entendido
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function InstallPrompt() {
  const { canInstall, eligible, dismissed, iosOpen, deferred } = useInstallState();
  const reduce = useReducedMotion();
  const show = canInstall && eligible && !dismissed && !iosOpen;

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.aside
            key="install-card"
            role="complementary"
            aria-label="Instalar aplicación"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 rounded-2xl border border-line bg-bone p-4 shadow-lift sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-80"
          >
            <p className="font-display text-lg italic text-ink">Instalar app</p>
            <p className="mt-1 text-sm text-mocha-deep">
              Añade a la Dra. Vannia a tu pantalla de inicio para agendar y consultar casos más rápido.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button type="button" className="btn btn-primary" onClick={() => void promptInstall()}>
                {deferred ? "Instalar" : "Cómo instalar"}
              </button>
              <button type="button" className="btn btn-ghost" onClick={dismissInstall}>
                Ahora no
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      <IosSheet open={iosOpen} />
    </>
  );
}
