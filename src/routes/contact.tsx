import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { PageShell } from "@/components/page-shell";
import {
  ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_US_URL,
  LEGAL_ENTITY,
  MAPS_URL,
  WEBSITE_URL,
} from "@/lib/links";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Slice Worthington" },
      {
        name: "description",
        content:
          "Questions? We're all ears. Find The Slice at 121 W. Wilson Bridge Road, Worthington, Ohio.",
      },
      { property: "og:title", content: "Contact The Slice" },
      {
        property: "og:description",
        content:
          "Questions? We're all ears. Find The Slice at 121 W. Wilson Bridge Road, Worthington, Ohio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl font-semibold">Questions? We’re All Ears.</h1>
      <p className="mt-3 text-foreground/80">
        Whether you’re planning a birthday party, asking about Founders Club memberships, looking
        into group events, or just curious about what’s coming to Worthington, we’d love to hear
        from you.
      </p>
      <div className="mt-8 space-y-3">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="flex gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <Mail className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="font-semibold">Email us</p>
            <p className="text-sm break-words text-muted-foreground">{CONTACT_EMAIL}</p>
          </div>
        </a>
        <a
          href={`tel:+1-${CONTACT_PHONE}`}
          className="flex gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <Phone className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="font-semibold">Call us</p>
            <p className="text-sm break-words text-muted-foreground">{CONTACT_PHONE}</p>
          </div>
        </a>
        <ExternalLink
          href={CONTACT_US_URL}
          className="flex gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <MessageSquare className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div>
            <p className="font-semibold">Drop us a message</p>
            <p className="text-sm text-muted-foreground">
              Contact form on thesliceworthington.com — we’ll follow up soon.
            </p>
          </div>
        </ExternalLink>
        <ExternalLink
          href={MAPS_URL}
          className="flex gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div>
            <p className="font-semibold">Visit us</p>
            <p className="text-sm text-muted-foreground">{ADDRESS}</p>
          </div>
        </ExternalLink>
        <ExternalLink
          href={WEBSITE_URL}
          className="flex gap-4 rounded-2xl border border-border bg-card p-5"
        >
          <Globe className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div>
            <p className="font-semibold">Website</p>
            <p className="text-sm text-muted-foreground">thesliceworthington.com</p>
          </div>
        </ExternalLink>
      </div>
      <p className="mt-6 text-sm">
        <Link to="/privacy" className="font-semibold underline">
          Privacy policy
        </Link>
        <Link to="/licenses" className="ml-6 font-semibold underline">
          Open-source licenses
        </Link>
      </p>
      <p className="mt-4 text-sm text-muted-foreground">© 2026 {LEGAL_ENTITY}</p>
    </PageShell>
  );
}
