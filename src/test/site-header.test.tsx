import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) => (
    <a href={to} {...props} />
  ),
  useLocation: () => ({ pathname: "/" }),
}));

import { SiteHeader } from "@/components/site-header";

afterEach(cleanup);

describe("Menu", () => {
  it("keeps keyboard focus inside and returns it when Escape closes the menu", () => {
    render(<SiteHeader />);
    const menuButton = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(menuButton);

    const dialog = screen.getByRole("dialog", { name: "Menu" });
    const closeButton = screen.getByRole("button", { name: "Close menu" });
    const lastLink = screen.getByRole("link", { name: /Contact/ });
    expect(closeButton).toHaveFocus();

    fireEvent.keyDown(dialog, { key: "Tab", shiftKey: true });
    expect(lastLink).toHaveFocus();
    fireEvent.keyDown(dialog, { key: "Tab" });
    expect(closeButton).toHaveFocus();

    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(menuButton).toHaveFocus();
  });
});
