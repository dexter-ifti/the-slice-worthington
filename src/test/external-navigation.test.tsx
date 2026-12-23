import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BookBayCta } from "@/components/book-bay-cta";
import { ExternalLink } from "@/components/external-link";
import { OfflineNotice } from "@/components/offline-notice";
import { getBookingUrl, whooshProvider } from "@/lib/booking";
import { dismissBlockedUrl } from "@/lib/external-navigation";
import { WAIVER_URL } from "@/lib/links";

const openWindow = vi.fn();

function setOnline(online: boolean) {
  vi.spyOn(window.navigator, "onLine", "get").mockReturnValue(online);
}

beforeEach(() => {
  vi.stubGlobal("open", openWindow);
});

afterEach(() => {
  cleanup();
  dismissBlockedUrl();
  openWindow.mockReset();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Booking interface", () => {
  it("sends the booking button to the active provider", () => {
    render(<BookBayCta />);

    expect(getBookingUrl()).toBe(whooshProvider.getBookingUrl());
    expect(screen.getByRole("link")).toHaveAttribute("href", getBookingUrl());
  });
});

describe("External links", () => {
  it("leaves the browser to follow the link when online", () => {
    setOnline(true);
    render(
      <>
        <ExternalLink href={WAIVER_URL}>Sign a waiver</ExternalLink>
        <OfflineNotice />
      </>,
    );
    const link = screen.getByRole("link");
    // Stop jsdom from attempting the navigation after React has handled the click.
    let prevented: boolean | undefined;
    window.addEventListener(
      "click",
      (event) => {
        prevented = event.defaultPrevented;
        event.preventDefault();
      },
      { once: true },
    );

    fireEvent.click(link);

    expect(prevented).toBe(false);
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("explains an offline booking tap and opens it once reconnected", () => {
    setOnline(false);
    render(
      <>
        <BookBayCta />
        <OfflineNotice />
      </>,
    );

    expect(fireEvent.click(screen.getByRole("link"))).toBe(false);
    expect(screen.getByRole("alert")).toHaveTextContent("You’re offline");

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(openWindow).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toBeInTheDocument();

    setOnline(true);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(openWindow).toHaveBeenCalledWith(getBookingUrl(), "_blank", "noopener,noreferrer");
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
