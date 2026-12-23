import type { MouseEvent } from "react";
import { isNativePlatform, openExternalUrl } from "@/lib/platform";

let blockedUrl: string | null = null;
const listeners = new Set<() => void>();

function setBlockedUrl(url: string | null) {
  blockedUrl = url;
  listeners.forEach((listener) => listener());
}

export function subscribeToBlockedUrl(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The external URL that could not be opened because the device is offline. */
export function getBlockedUrl(): string | null {
  return blockedUrl;
}

export function dismissBlockedUrl() {
  setBlockedUrl(null);
}

export function retryBlockedUrl() {
  if (!blockedUrl || !navigator.onLine) return;
  const url = blockedUrl;
  setBlockedUrl(null);
  void openExternalUrl(url);
}

/** Online web clicks keep the browser's own link behaviour. */
export function handleExternalClick(event: MouseEvent<HTMLAnchorElement>, url: string) {
  if (!navigator.onLine) {
    event.preventDefault();
    setBlockedUrl(url);
  } else if (isNativePlatform()) {
    event.preventDefault();
    void openExternalUrl(url);
  }
}
