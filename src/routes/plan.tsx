import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Share2, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { ExternalLink } from "@/components/external-link";
import { PageShell } from "@/components/page-shell";
import { GROUP_WAIVER_URL, WAIVER_URL } from "@/lib/links";
import {
  ACTIVITIES,
  CHECKLIST,
  countdownLabel,
  formatPlanDate,
  loadPlans,
  MAX_NOTES,
  MAX_PLAYERS,
  OCCASIONS,
  planShareText,
  playersLabel,
  savePlans,
  sortPlans,
  toDateInputValue,
  type VisitPlan,
} from "@/lib/visit-plans";

const description =
  "Plan a visit to The Slice in Worthington: pick a day, your group and your games. Saved plans work offline.";

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title: "Plan Your Visit — The Slice Worthington" },
      { name: "description", content: description },
      { property: "og:title", content: "Plan Your Visit — The Slice" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plan,
});

const fieldClass =
  "mt-1 block h-12 w-full min-w-0 rounded-xl border border-input bg-card px-4 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const iconButtonClass =
  "inline-flex h-11 touch-manipulation items-center gap-2 rounded-full border border-border px-4 text-sm font-medium active:scale-[0.97]";

function emptyPlan(): VisitPlan {
  return {
    id: "",
    date: "",
    time: "18:00",
    players: 2,
    activity: ACTIVITIES[0],
    occasion: OCCASIONS[0],
    notes: "",
    done: [],
  };
}

function Plan() {
  const [plans, setPlans] = useState<VisitPlan[]>([]);
  const [draft, setDraft] = useState(emptyPlan);
  const [today, setToday] = useState<string>();
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // Pages are prerendered, so the date and saved plans are read on the device.
  useEffect(() => {
    setToday(toDateInputValue(new Date()));
    setPlans(sortPlans(loadPlans()));
  }, []);

  const store = (next: VisitPlan[], success: string) => {
    if (!savePlans(next)) {
      setMessage("Your device could not save this. Check its free storage and try again.");
      return false;
    }
    setPlans(sortPlans(next));
    setMessage(success);
    return true;
  };

  const update = (change: Partial<VisitPlan>) => setDraft((plan) => ({ ...plan, ...change }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const plan = { ...draft, id: draft.id || String(Date.now()), notes: draft.notes.trim() };
    const others = plans.filter(({ id }) => id !== plan.id);
    if (store([...others, plan], "Plan saved on this device.")) setDraft(emptyPlan());
  };

  const edit = (plan: VisitPlan) => {
    setDraft(plan);
    setMessage("");
    formRef.current?.scrollIntoView({ block: "start" });
    formRef.current?.querySelector("input")?.focus({ preventScroll: true });
  };

  const remove = (plan: VisitPlan) => {
    if (!window.confirm(`Delete the plan for ${formatPlanDate(plan)}?`)) return;
    store(
      plans.filter(({ id }) => id !== plan.id),
      "Plan deleted.",
    );
    if (draft.id === plan.id) setDraft(emptyPlan());
  };

  const toggle = (plan: VisitPlan, step: string) => {
    const done = plan.done.includes(step)
      ? plan.done.filter((id) => id !== step)
      : [...plan.done, step];
    store(
      plans.map((item) => (item.id === plan.id ? { ...plan, done } : item)),
      "",
    );
  };

  const share = async (plan: VisitPlan) => {
    const text = planShareText(plan);
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: "Our visit to The Slice", text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setMessage("Plan copied. Paste it into a message to your group.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("This device could not share the plan.");
    }
  };

  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Plan Your Visit</h1>
      <p className="mt-3 text-foreground/80">
        Set up your day, tick off what’s left and share it with your group. Plans stay on this
        device and work offline. A plan does not hold a bay, so book to reserve your time.
      </p>

      <form ref={formRef} onSubmit={submit} className="mt-8 scroll-mt-6 space-y-5">
        <h2 className="text-xl font-semibold">{draft.id ? "Edit plan" : "New plan"}</h2>
        <div className="grid grid-cols-2 gap-3">
          <label className="min-w-0 text-sm font-medium">
            Date
            <input
              type="date"
              required
              min={today}
              value={draft.date}
              onChange={(event) => update({ date: event.target.value })}
              className={`${fieldClass} appearance-none`}
            />
          </label>
          <label className="min-w-0 text-sm font-medium">
            Time
            <input
              type="time"
              required
              value={draft.time}
              onChange={(event) => update({ time: event.target.value })}
              className={`${fieldClass} appearance-none`}
            />
          </label>
        </div>
        <label className="block text-sm font-medium">
          Players
          <input
            type="number"
            inputMode="numeric"
            required
            min={1}
            max={MAX_PLAYERS}
            value={draft.players || ""}
            onChange={(event) => update({ players: event.target.valueAsNumber || 0 })}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-medium">
          What will you play?
          <select
            value={draft.activity}
            onChange={(event) => update({ activity: event.target.value })}
            className={fieldClass}
          >
            {ACTIVITIES.map((activity) => (
              <option key={activity}>{activity}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Occasion
          <select
            value={draft.occasion}
            onChange={(event) => update({ occasion: event.target.value })}
            className={fieldClass}
          >
            {OCCASIONS.map((occasion) => (
              <option key={occasion}>{occasion}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Notes (optional)
          <textarea
            rows={3}
            maxLength={MAX_NOTES}
            value={draft.notes}
            onChange={(event) => update({ notes: event.target.value })}
            className={`${fieldClass} h-auto py-3`}
          />
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="h-12 touch-manipulation rounded-full bg-primary px-8 font-semibold text-primary-foreground active:scale-[0.97]"
          >
            Save plan
          </button>
          {draft.id && (
            <button
              type="button"
              onClick={() => setDraft(emptyPlan())}
              className="h-12 rounded-full px-4 font-medium"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <p role="status" className="mt-4 min-h-6 text-sm font-medium">
        {message}
      </p>

      <section aria-labelledby="saved-plans" className="mt-4">
        <h2 id="saved-plans" className="text-xl font-semibold">
          Saved plans
        </h2>
        {plans.length === 0 && (
          <p className="mt-2 text-sm text-muted-foreground">Your saved plans will appear here.</p>
        )}
        <ul className="mt-4 space-y-4">
          {plans.map((plan) => (
            <li key={plan.id} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-sm font-medium text-muted-foreground">
                {countdownLabel(plan.date)}
              </p>
              <h3 className="text-lg font-semibold">{formatPlanDate(plan)}</h3>
              <p className="text-sm text-muted-foreground">
                {playersLabel(plan.players)} · {plan.activity} · {plan.occasion}
              </p>
              {plan.notes && (
                <p className="mt-2 text-sm break-words whitespace-pre-line">{plan.notes}</p>
              )}
              <ul className="mt-3">
                {CHECKLIST.map((step) => (
                  <li key={step.id}>
                    <label className="flex min-h-11 items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={plan.done.includes(step.id)}
                        onChange={() => toggle(plan, step.id)}
                        className="size-5 shrink-0 accent-black"
                      />
                      {step.label}
                    </label>
                  </li>
                ))}
              </ul>
              <ExternalLink
                href={plan.players > 1 ? GROUP_WAIVER_URL : WAIVER_URL}
                className="inline-flex min-h-11 items-center text-sm font-semibold underline"
              >
                {plan.players > 1 ? "Create a group waiver link" : "Sign your waiver"}
              </ExternalLink>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" onClick={() => void share(plan)} className={iconButtonClass}>
                  <Share2 aria-hidden className="size-4" /> Share
                </button>
                <button type="button" onClick={() => edit(plan)} className={iconButtonClass}>
                  <Pencil aria-hidden className="size-4" /> Edit
                </button>
                <button type="button" onClick={() => remove(plan)} className={iconButtonClass}>
                  <Trash2 aria-hidden className="size-4" /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
