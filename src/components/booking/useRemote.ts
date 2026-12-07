"use client";

import { useEffect, useState } from "react";
import type { ZodType } from "zod";
import { request, type Failure, type Result } from "@/lib/client/booking";

export type Remote<T> =
  | { status: "loading" }
  | { status: "error"; failure: Failure }
  | { status: "ready"; data: T };

/** GETs `path` whenever it changes (or after `retry`). Loading is derived, never set in an effect. */
export function useRemote<T>(path: string, schema: ZodType<T>): { state: Remote<T>; retry: () => void } {
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<{ key: string; result: Result<T> } | null>(null);
  const key = `${attempt}:${path}`;

  useEffect(() => {
    const controller = new AbortController();
    request(path, schema, { signal: controller.signal }).then((result) => {
      if (!controller.signal.aborted) setSettled({ key, result });
    });
    return () => controller.abort();
  }, [key, path, schema]);

  let state: Remote<T> = { status: "loading" };
  if (settled?.key === key) {
    state = settled.result.ok ? { status: "ready", data: settled.result.data } : { status: "error", failure: settled.result };
  }
  return { state, retry: () => setAttempt((n) => n + 1) };
}
