"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type DeferredPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const noop = () => () => {};
const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/**
 * Private install helper, only rendered on the unlinked /instalar page.
 * Chromium: real install button (beforeinstallprompt). iOS Safari: manual steps.
 */
export function InstallPanel() {
  const standalone = useSyncExternalStore(noop, isStandalone, () => false);
  const ios = useSyncExternalStore(noop, isIos, () => false);
  const [deferred, setDeferred] = useState<DeferredPrompt | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as DeferredPrompt);
    };
    const onInstalled = () => {
      setDone(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!deferred) return;
    const prompt = deferred;
    setDeferred(null); // the event can only be used once
    await prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === "accepted") setDone(true);
  }

  if (standalone || done) {
    return <p className="t-lead" role="status">La app ya está instalada en este dispositivo.</p>;
  }

  return (
    <div className="space-y-12">
      <div>
        <h2 className="t-h3">Android y computadora (Chrome, Edge)</h2>
        <button type="button" onClick={() => void install()} disabled={!deferred} className="btn btn-primary mt-5 !rounded-none">
          Instalar app
        </button>
        {!deferred && (
          <p className="mt-4 max-w-prose text-sm text-ink-soft" role="status">
            Si el botón no se activa, abre el menú del navegador (⋮) y elige <strong>Instalar app</strong> o <strong>Agregar a la pantalla de inicio</strong>.
          </p>
        )}
      </div>
      <div className={ios ? "" : "opacity-80"}>
        <h2 className="t-h3">iPhone y iPad (Safari)</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-5 text-[0.9375rem] text-ink-soft">
          <li>Abre esta página en <strong>Safari</strong>.</li>
          <li>
            Toca <strong>Compartir</strong>{" "}
            <svg aria-hidden="true" className="inline-block size-4 align-[-2px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
            </svg>
          </li>
          <li>Elige <strong>Agregar a inicio</strong> y confirma con <strong>Agregar</strong>.</li>
        </ol>
      </div>
    </div>
  );
}
