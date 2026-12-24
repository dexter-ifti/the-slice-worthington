import { ADDRESS } from "@/lib/links";

export const ACTIVITIES = ["Golf", "Multisport games", "A bit of both"] as const;
export const OCCASIONS = [
  "Just for fun",
  "Practice",
  "Birthday party",
  "Family night",
  "Group hang",
] as const;
export const MAX_PLAYERS = 50;
export const MAX_NOTES = 500;

export const CHECKLIST = [
  { id: "book", label: "Book a bay" },
  { id: "waiver", label: "Everyone who plays has signed a waiver" },
  { id: "invite", label: "Share the plan with your group" },
] as const;

export interface VisitPlan {
  id: string;
  /** Local calendar date, `YYYY-MM-DD`. */
  date: string;
  /** Local time, `HH:MM`. */
  time: string;
  players: number;
  activity: string;
  occasion: string;
  notes: string;
  done: string[];
}

const STORAGE_KEY = "slice-visit-plans";

function isVisitPlan(value: unknown): value is VisitPlan {
  if (typeof value !== "object" || value === null) return false;
  const plan = value as Record<string, unknown>;
  return (
    typeof plan["id"] === "string" &&
    typeof plan["date"] === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(plan["date"]) &&
    typeof plan["time"] === "string" &&
    /^\d{2}:\d{2}$/.test(plan["time"]) &&
    typeof plan["players"] === "number" &&
    typeof plan["activity"] === "string" &&
    typeof plan["occasion"] === "string" &&
    typeof plan["notes"] === "string" &&
    Array.isArray(plan["done"]) &&
    plan["done"].every((id) => typeof id === "string")
  );
}

/** Plans live only on this device. Unreadable data is ignored. */
export function loadPlans(): VisitPlan[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter(isVisitPlan) : [];
  } catch {
    return [];
  }
}

/** Returns false when the device refuses to store the plans. */
export function savePlans(plans: VisitPlan[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
    return true;
  } catch {
    return false;
  }
}

export function sortPlans(plans: VisitPlan[]): VisitPlan[] {
  return [...plans].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
}

export function toDateInputValue(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Whole calendar days from `now` to the plan. Negative once the day has passed. */
export function daysUntil(date: string, now = new Date()): number {
  // Compare as UTC so a daylight-saving change cannot shift the count.
  const today = Date.parse(`${toDateInputValue(now)}T00:00Z`);
  return Math.round((Date.parse(`${date}T00:00Z`) - today) / 86_400_000);
}

export function countdownLabel(date: string, now = new Date()): string {
  const days = daysUntil(date, now);
  if (days < 0) return "Past visit";
  if (days === 0) return "Today";
  return days === 1 ? "Tomorrow" : `In ${days} days`;
}

export function formatPlanDate(plan: Pick<VisitPlan, "date" | "time">): string {
  return new Date(`${plan.date}T${plan.time}`).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function playersLabel(players: number): string {
  return `${players} ${players === 1 ? "player" : "players"}`;
}

export function planShareText(plan: VisitPlan): string {
  return [
    "The Slice Worthington",
    formatPlanDate(plan),
    `${playersLabel(plan.players)}, ${plan.activity}, ${plan.occasion}`,
    plan.notes,
    ADDRESS,
    "This is a plan, not a booking.",
  ]
    .filter(Boolean)
    .join("\n");
}
