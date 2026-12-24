import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import licenses from "@/data/licenses.json";

export const Route = createFileRoute("/licenses")({
  head: () => ({
    meta: [
      { title: "Open-Source Licenses — The Slice Worthington" },
      { name: "description", content: "Open-source software used in The Slice app." },
    ],
  }),
  component: Licenses,
});

function Licenses() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Open-Source Licenses</h1>
      <p className="mt-3 text-foreground/80">
        The Slice app is built with the open-source software below.
      </p>
      <ul className="mt-8 divide-y divide-border">
        {licenses.map(({ packages, text }) => (
          <li key={packages.join()}>
            <details className="py-4">
              <summary className="min-h-11 text-sm font-semibold break-words">
                {packages.join(", ")}
              </summary>
              <p className="mt-3 text-xs break-words whitespace-pre-wrap text-muted-foreground">
                {text}
              </p>
            </details>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
