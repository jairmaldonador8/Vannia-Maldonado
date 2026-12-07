"use client";

import { useSyncExternalStore } from "react";

/** SSR-safe media query hook (false on the server and first paint). */
export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True when the user asked the browser to save data (skip autoplaying video). */
export function useSaveData(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true,
    () => false,
  );
}
