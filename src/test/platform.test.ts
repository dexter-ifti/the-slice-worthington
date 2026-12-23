import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  listeners: new Map<string, (data: { canGoBack: boolean }) => void>(),
  exitApp: vi.fn(async () => {}),
  setStyle: vi.fn(async () => {}),
  setBackgroundColor: vi.fn(async () => {}),
}));

vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => true, getPlatform: () => "android" },
}));
vi.mock("@capacitor/app", () => ({
  App: {
    addListener: async (name: string, listener: (data: { canGoBack: boolean }) => void) => {
      mocks.listeners.set(name, listener);
      return { remove: async () => {} };
    },
    exitApp: mocks.exitApp,
  },
}));
vi.mock("@capacitor/browser", () => ({ Browser: { open: vi.fn() } }));
vi.mock("@capacitor/splash-screen", () => ({ SplashScreen: { hide: async () => {} } }));
vi.mock("@capacitor/status-bar", () => ({
  StatusBar: { setStyle: mocks.setStyle, setBackgroundColor: mocks.setBackgroundColor },
  Style: { Dark: "DARK", Light: "LIGHT" },
}));

import { addBackHandler, setStatusBarAppearance, setupNativeListeners } from "@/lib/platform";

beforeEach(() => vi.clearAllMocks());

describe("Native shell", () => {
  it("closes an open overlay before the back button leaves the app", () => {
    const cleanup = setupNativeListeners();
    const closeMenu = vi.fn();
    const removeHandler = addBackHandler(closeMenu);
    const pressBack = () => mocks.listeners.get("backButton")?.({ canGoBack: false });

    pressBack();
    expect(closeMenu).toHaveBeenCalledOnce();
    expect(mocks.exitApp).not.toHaveBeenCalled();

    removeHandler();
    pressBack();
    expect(closeMenu).toHaveBeenCalledOnce();
    expect(mocks.exitApp).toHaveBeenCalledOnce();
    cleanup();
  });

  it("uses dark status bar text on light pages and light text on dark artwork", () => {
    setStatusBarAppearance("light");
    expect(mocks.setStyle).toHaveBeenLastCalledWith({ style: "LIGHT" });

    setStatusBarAppearance("dark");
    expect(mocks.setStyle).toHaveBeenLastCalledWith({ style: "DARK" });
  });
});
