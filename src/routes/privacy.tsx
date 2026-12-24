import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY } from "@/lib/links";

const LAST_UPDATED = "December 24, 2026";
const headingClass = "pt-2 text-lg font-semibold text-foreground";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — The Slice Worthington" },
      {
        name: "description",
        content: "How The Slice Worthington web and mobile apps handle data.",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>
      <div className="mt-6 space-y-4 text-foreground/80">
        <p>
          This policy covers The Slice Worthington web and mobile apps, provided by {LEGAL_ENTITY},{" "}
          {ADDRESS}.
        </p>
        <h2 className={headingClass}>What the apps collect</h2>
        <p>
          The apps do not require an account and do not collect booking or payment information. They
          do not use analytics or advertising trackers.
        </p>
        <h2 className={headingClass}>What stays on your device</h2>
        <p>
          Visit plans you save, including any notes, are stored only on your device. We cannot see
          them. If you share a plan, it goes to the app or person you choose. The web app also
          remembers if you dismissed its install prompt and may cache public pages for offline use.
        </p>
        <h2 className={headingClass}>Keeping and deleting data</h2>
        <p>
          Plans stay on your device until you delete them in Plan Your Visit, clear the app’s data
          or remove the app.
        </p>
        <h2 className={headingClass}>Our hosting provider</h2>
        <p>
          When you visit the web app, our hosting provider, Vercel, processes network information
          such as your IP address to deliver the site. Pages in the mobile apps load from your
          device.
        </p>
        <h2 className={headingClass}>Other services</h2>
        <p>
          When you follow a link to book a bay, get directions, visit Instagram, or use our main
          website, you are using Whoosh, Google Maps, Instagram, or thesliceworthington.com. Those
          services receive information from your browser and handle any information you provide
          under their own privacy policies.
        </p>
        <p>
          Waivers and group waiver links open on The Slice’s separate waiver website. It collects
          the details you enter there, such as your name, contact details, date of birth and
          signature. The apps do not receive or store them.
        </p>
        <h2 className={headingClass}>Children</h2>
        <p>
          The apps do not collect personal information from anyone, including children. A parent or
          guardian should handle bookings and waivers for a child.
        </p>
        <h2 className={headingClass}>Contact us</h2>
        <p>
          For privacy questions, or to ask us to access or delete information you gave The Slice,
          email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold break-words underline">
            {CONTACT_EMAIL}
          </a>{" "}
          or use our{" "}
          <Link to="/contact" className="font-semibold underline">
            contact page
          </Link>
          . We will update this page and its date if this policy changes.
        </p>
      </div>
    </PageShell>
  );
}
