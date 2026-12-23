import { WifiOff, X } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  dismissBlockedUrl,
  getBlockedUrl,
  retryBlockedUrl,
  subscribeToBlockedUrl,
} from "@/lib/external-navigation";

export function OfflineNotice() {
  const blockedUrl = useSyncExternalStore(subscribeToBlockedUrl, getBlockedUrl, () => null);
  if (!blockedUrl) return null;

  return (
    <div
      role="alert"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60] mx-auto max-w-md rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-lg"
    >
      <button
        type="button"
        onClick={dismissBlockedUrl}
        aria-label="Dismiss"
        className="absolute top-1 right-1 grid size-11 place-items-center text-muted-foreground"
      >
        <X className="h-4 w-4" />
      </button>
      <p className="flex items-center gap-2 pr-10 font-semibold">
        <WifiOff aria-hidden className="h-5 w-5 shrink-0" /> You’re offline
      </p>
      <p className="mt-1 pr-10 text-sm text-muted-foreground">
        This link needs an internet connection. Reconnect, then try again.
      </p>
      <button
        type="button"
        onClick={retryBlockedUrl}
        className="mt-3 h-11 rounded-full bg-black px-6 text-sm font-semibold text-white active:scale-[0.97]"
      >
        Try again
      </button>
    </div>
  );
}
