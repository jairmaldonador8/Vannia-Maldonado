"use client";

import { useSyncExternalStore } from "react";

type InstallChoice = { outcome: "accepted" | "dismissed"; platform: string };
export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<InstallChoice>;
};

type InstallState = {
  deferred: BeforeInstallPromptEvent | null;
  ios: boolean;
  standalone: boolean;
  installed: boolean;
  iosOpen: boolean;
  /** Dismissed within the last 14 days. */
  dismissed: boolean;
  /** Engaged: booked, or spent enough time AND scrolled past the story. Never true on first paint. */
  eligible: boolean;
};

const DISMISS_KEY = "vm:install-dismissed";
const VISITS_KEY = "vm:visits";
const SESSION_KEY = "vm:visit-counted";
const DISMISS_MS = 14 * 24 * 60 * 60 * 1000;
const DELAY_FIRST_MS = 45_000;
const DELAY_RETURN_MS = 15_000;
const SCROLL_VIEWPORTS = 2;

const SERVER_STATE: InstallState = {
  deferred: null,
  ios: false,
  standalone: false,
  installed: false,
  iosOpen: false,
  dismissed: true,
  eligible: false,
};

let state: InstallState = SERVER_STATE;
const listeners = new Set<() => void>();
let started = false;

function set(patch: Partial<InstallState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function safeGet(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(storage: Storage, key: string, value: string) {
  try {
    storage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode): degrade silently */
  }
}

function detectIos(): boolean {
  const ua = navigator.userAgent;
  const iDevice = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  return iDevice && safari;
}

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;

  const dismissedAt = Number(safeGet(localStorage, DISMISS_KEY) ?? 0);
  let visits = Number(safeGet(localStorage, VISITS_KEY) ?? 0);
  if (!safeGet(sessionStorage, SESSION_KEY)) {
    visits += 1;
    safeSet(localStorage, VISITS_KEY, String(visits));
    safeSet(sessionStorage, SESSION_KEY, "1");
  }

  set({
    ios: detectIos(),
    standalone: isStandalone(),
    dismissed: Date.now() - dismissedAt < DISMISS_MS,
    eligible: false,
  });

  // Engagement gate: time on page AND scrolled well past the hero/story.
  let timeOk = false;
  let scrolled = false;
  const check = () => {
    if (timeOk && scrolled) set({ eligible: true });
  };
  window.setTimeout(() => {
    timeOk = true;
    check();
  }, visits >= 2 ? DELAY_RETURN_MS : DELAY_FIRST_MS);
  const onScroll = () => {
    if (window.scrollY > window.innerHeight * SCROLL_VIEWPORTS) {
      scrolled = true;
      window.removeEventListener("scroll", onScroll);
      check();
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    set({ deferred: e as BeforeInstallPromptEvent });
  });
  window.addEventListener("appinstalled", () => set({ installed: true, deferred: null }));
  window.matchMedia("(display-mode: standalone)").addEventListener("change", (e) => set({ standalone: e.matches }));
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useInstallState(): InstallState & { canInstall: boolean } {
  const s = useSyncExternalStore(subscribe, () => state, () => SERVER_STATE);
  return { ...s, canInstall: !s.standalone && !s.installed && (s.deferred !== null || s.ios) };
}

export async function promptInstall(): Promise<void> {
  const { deferred, ios } = state;
  if (deferred) {
    set({ deferred: null }); // the event can only be used once
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === "dismissed") dismissInstall();
  } else if (ios) {
    set({ iosOpen: true });
  }
}

/** A completed booking is the best moment to offer the app (reminders, easy return). */
export function notifyBookingSuccess() {
  start();
  set({ eligible: true });
}

export function closeIosSheet() {
  set({ iosOpen: false });
}

export function dismissInstall() {
  safeSet(localStorage, DISMISS_KEY, String(Date.now()));
  set({ dismissed: true, iosOpen: false });
}
