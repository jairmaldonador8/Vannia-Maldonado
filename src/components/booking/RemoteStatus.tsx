import type { Remote } from "./useRemote";
import { failureMessage } from "@/lib/client/booking";

type Props = {
  state: Remote<unknown>;
  loading: string;
  /** Message once loaded; `null` keeps the live region silent. */
  ready: string | null;
  onRetry: () => void;
};

/** Polite live region for fetch progress, with a retry button on failure. */
export function RemoteStatus({ state, loading, ready, onRetry }: Props) {
  const message =
    state.status === "loading" ? loading : state.status === "error" ? failureMessage(state.failure.kind) : ready;
  return (
    <div role="status" aria-live="polite" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft">
      {message && <p className={state.status === "error" ? "font-medium text-ink" : undefined}>{message}</p>}
      {state.status === "error" && (
        <button type="button" onClick={onRetry} className="btn btn-ghost min-h-11 px-5">
          Reintentar
        </button>
      )}
    </div>
  );
}
