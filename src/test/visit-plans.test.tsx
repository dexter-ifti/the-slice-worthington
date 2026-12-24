import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType, ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/page-shell", () => ({
  PageShell: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

import { Route } from "@/routes/plan";
import { countdownLabel, daysUntil, loadPlans, planShareText } from "@/lib/visit-plans";

const Plan = Route.options.component as ComponentType;

function savePlan(date: string) {
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: date } });
  fireEvent.change(screen.getByLabelText("Players"), { target: { value: "4" } });
  fireEvent.click(screen.getByRole("button", { name: "Save plan" }));
}

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Visit plan dates", () => {
  it("counts calendar days across a daylight-saving change", () => {
    const lateEvening = new Date(2027, 2, 13, 23, 30);
    expect(daysUntil("2027-03-15", lateEvening)).toBe(2);
    expect(countdownLabel("2027-03-13", lateEvening)).toBe("Today");
    expect(countdownLabel("2027-03-14", lateEvening)).toBe("Tomorrow");
    expect(countdownLabel("2027-03-12", lateEvening)).toBe("Past visit");
  });
});

describe("Plan Your Visit", () => {
  it("saves a plan that is still there when the page is reopened", () => {
    render(<Plan />);
    savePlan("2099-05-01");
    expect(screen.getByText(/4 players · Golf/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Book a bay" }));

    cleanup();
    render(<Plan />);
    expect(screen.getByText(/4 players · Golf/)).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Book a bay" })).toBeChecked();
  });

  it("edits a plan in place and deletes it after confirmation", () => {
    render(<Plan />);
    savePlan("2099-05-01");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    savePlan("2099-06-02");
    expect(loadPlans().map(({ date }) => date)).toEqual(["2099-06-02"]);

    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(loadPlans()).toHaveLength(1);
    confirm.mockReturnValue(true);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(loadPlans()).toHaveLength(0);
  });

  it("says so when the device cannot store a plan", () => {
    render(<Plan />);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    savePlan("2099-05-01");
    expect(screen.getByRole("status")).toHaveTextContent("could not save");
    expect(screen.queryByRole("checkbox")).toBeNull();
  });

  it("ignores damaged saved data", () => {
    localStorage.setItem("slice-visit-plans", '[{"id":1},null]');
    expect(loadPlans()).toEqual([]);
    localStorage.setItem("slice-visit-plans", "{oops");
    expect(loadPlans()).toEqual([]);
  });

  it("shares a plan without implying it is a booking", () => {
    render(<Plan />);
    savePlan("2099-05-01");
    const [plan] = loadPlans();
    expect(plan && planShareText(plan)).toContain("This is a plan, not a booking.");
  });
});
