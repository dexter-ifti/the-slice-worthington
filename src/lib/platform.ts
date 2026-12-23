import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { getAllowedExternalUrl, getAppLinkPath } from "@/lib/links";

export function isNativePlatform(): boolean {
  if (typeof window === "undefined") return false;
  return Capacitor.isNativePlatform();
}

export function getPlatform(): "android" | "ios" | "web" {
  if (typeof window === "undefined") return "web";
  return Capacitor.getPlatform() as "android" | "ios" | "web";
}

export async function openExternalUrl(url: string, target = "_blank"): Promise<void> {
  const allowedUrl = getAllowedExternalUrl(url);
  if (!allowedUrl) return;

  if (isNativePlatform()) {
    try {
      await Browser.open({
        url: allowedUrl.href,
        presentationStyle: "popover",
        toolbarColor: "#000000",
      });
      return;
    } catch (error) {
      if (import.meta.env.DEV) console.warn("Capacitor Browser failed", error);
    }
  }

  if (typeof window !== "undefined") {
    window.open(allowedUrl.href, target, "noopener,noreferrer");
  }
}

/** `dark` describes the content behind the status bar, so its text turns light. */
export function setStatusBarAppearance(appearance: "dark" | "light") {
  if (!isNativePlatform()) return;
  const isDark = appearance === "dark";
  void StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => {});
  void StatusBar.setBackgroundColor({ color: isDark ? "#000000" : "#FBFAF8" }).catch(() => {});
}

const backHandlers: Array<() => void> = [];

/** Lets an open overlay take the Android back action before page navigation. */
export function addBackHandler(handler: () => void): () => void {
  backHandlers.push(handler);
  return () => {
    const index = backHandlers.indexOf(handler);
    if (index !== -1) backHandlers.splice(index, 1);
  };
}

export function setupNativeListeners(onNavigate?: (path: string) => void): () => void {
  if (!isNativePlatform()) return () => {};

  void SplashScreen.hide({ fadeOutDuration: 300 }).catch(() => {});

  const backHandlerPromise = App.addListener("backButton", ({ canGoBack }) => {
    if (typeof window === "undefined") return;

    const overlayHandler = backHandlers.at(-1);
    if (overlayHandler) {
      overlayHandler();
      return;
    }

    const isRoot = window.location.pathname === "/" || window.location.pathname === "";
    if (!isRoot && canGoBack) {
      window.history.back();
    } else {
      void App.exitApp();
    }
  });

  const appUrlPromise = App.addListener("appUrlOpen", (data) => {
    const path = getAppLinkPath(data.url);
    if (path !== null) onNavigate?.(path);
  });

  return () => {
    void backHandlerPromise.then((handle) => handle.remove());
    void appUrlPromise.then((handle) => handle.remove());
  };
}
