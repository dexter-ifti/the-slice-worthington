# Legal & Compliance Checklist

> For current store declarations, policy URLs, and evidence to collect, use the [store submission worksheet](./store-submission-worksheet.md). The bundled privacy page now exists. The venue owner still needs to confirm the final published policy and its data-handling details.

> ⚖️ This is an engineering-side checklist, **not legal advice**. Have counsel review the Privacy Policy and Terms before launch.
> Working assumption for v1 is a single Ohio venue with US distribution. Confirm the regions with the venue owner. Sections 2 onward are retained from the November 2026 report and need revalidation before adoption.

## 1. Privacy, support and terms for release

| Item | Current status | Release action |
|---|---|---|
| Public privacy policy | [Public policy](https://thesliceworthington.vercel.app/privacy) responds and the app includes a policy link under Contact. | Confirm the final public URL and owner-approved contents, then enter it in both stores. |
| Support URL | [Venue contact page](https://www.thesliceworthington.com/contact-us) responds. | Verify it provides monitored contact details for app support and privacy requests. |
| Terms and licenses | Apple supplies its standard EULA unless a custom one is provided. The current booking flow opens Whoosh. | Confirm venue membership, booking and cancellation terms at their point of use and verify distributed font, software and media licenses. |

Approve the policy with the venue owner using the final [data inventory](./store-submission-worksheet.md#data-inventory-to-confirm). Cover the app and web data flows, third-party booking and contact handoffs, retention and deletion, the responsible legal entity, and how users make a request. Review actual handling before including statements about children, tracking, sale or sharing. [Apple App Privacy](https://developer.apple.com/help/app-store-connect/reference/app-information/app-privacy/) · [Google user data policy](https://support.google.com/googleplay/android-developer/answer/10144311) · [Apple standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)

## 2. Privacy regulations: applicability matrix

| Law | Applies? | Reasoning | Actions |
|---|---|---|---|
| **CCPA/CPRA** (California) | **Probably not** (thresholds: ~$26.6M+ revenue, or buying/selling/sharing PI of 100k+ consumers, or 50 %+ revenue from selling PI) **[verify revenue]** | A single venue is unlikely to meet the thresholds | Adopt CCPA-style disclosures anyway ("we do not sell or share"). Revisit if accounts or ad SDKs are added. |
| **Other US state privacy laws** (Virginia, Colorado, Texas, etc.) | Probably not (consumer-count thresholds) | Ohio had no comprehensive consumer privacy law in force at last check **[verify]** | Monitor. Revisit when accounts or loyalty launch. |
| **GDPR / UK GDPR** | **Only if offered in the EU/UK** | The app targets Ohio residents. The web is reachable globally, but it isn't *targeted* at the EU. | Limit store availability to the US. Self-host fonts. If the EU is ever added: lawful basis, a consent banner for analytics, DPA with Sentry/PostHog, EU representative. |
| **India DPDP Act 2023 (+ DPDP Rules 2025)** | **Low / conditional** | Applies to processing of digital personal data *within India*, or outside India in connection with offering goods/services to people in India. The app doesn't target India. **However, if an India-based development team accesses personal data (e.g., Sentry events with IPs), that processing may happen in India.** **[verify with counsel]** | Keep Sentry/analytics free of personal data (IP scrubbing, no user IDs). Sign a data-processing agreement between The Slice and the agency defining the agency as processor. Limit console access. |
| **COPPA** (US, under-13) | Not directed to children, so no, provided **no data is collected from known children** | Family-oriented venue | Don't target under-13 in Play's Target Audience. No child-directed features. No analytics identifiers. |
| **CAN-SPAM / TCPA** | Only if email or SMS marketing is added | — | Push notifications are not TCPA-regulated, but use opt-in and an easy opt-out anyway. |
| **State data-breach notification laws** (Ohio R.C. 1349.19, etc.) | Applies to personal information if ever stored | Not applicable today | Incident runbook P7 |

## 3. Consumer-protection and content

| Item | Status | Priority | Action |
|---|---|---|---|
| **FTC Rule on Consumer Reviews and Testimonials** (16 CFR Part 465, in force since Oct 2024) prohibits fake or misrepresented testimonials | ⚠️ **Risk**: `src/routes/about.tsx:65-86` shows named, anticipatory pre-opening quotes ("We'll be there week one") | 🔴 Critical | Confirm each testimonial is a **real, consented** statement. Otherwise remove it or replace it with real reviews (with permission). Keep written consent records. |
| Accurate opening status and dates | ⚠️ "Opening Fall 2026" (`about.tsx:21`, `events.tsx:53`) | 🟠 High | Update the copy. Stale claims also risk store rejection (2.3.1). |
| Membership claims ("Exclusive Founders pricing", "Limited memberships") | `memberships.tsx:27-31,39` | 🟡 Medium | Make sure the claims are true and the terms are linked (the membership page on the website). |
| Alcohol promotion | If menu or promo content features alcohol | 🟡 Medium | Follow Ohio liquor-control advertising rules for drink specials (e.g., limits on drink-special timing) **[verify OAC 4301:1-1-50]**. Answer the store age-rating questions accordingly. Don't push-notify alcohol promos to users who may be under 21. |
| **ADA / accessibility** | Gaps (menu dialog, carousel; see E7) | 🟠 High | US businesses with public websites and apps face a steady volume of ADA Title III lawsuits. Target **WCAG 2.2 AA**. Publish an accessibility statement. |
| Trademarks | "Full Swing" (third party), "Approachable Golf ™" (`index.tsx:108`), Whoosh, Instagram | 🟡 Medium | Use "Full Swing" only descriptively. Confirm The Slice owns or has filed "Approachable Golf" (otherwise drop the ™). Follow Instagram brand guidelines if its glyph is used. |
| Imagery rights | Webflow-hosted photos and video | 🟡 Medium | Confirm photographer licences cover app-store use. Confirm model releases for identifiable guests in `TS VibeImages`. |

## 4. Third-party and open-source licenses

All direct runtime dependencies are permissive. A notice is still required for distribution.

| Component | License | Obligation |
|---|---|---|
| React, React DOM | MIT | Include the notice |
| TanStack Router / Start / Query | MIT | Include the notice |
| Capacitor core and plugins | MIT | Include the notice |
| lucide-react | ISC | Include the notice |
| clsx, tailwind-merge, Tailwind CSS | MIT | Include the notice (CSS output) |
| **Montserrat** font (if self-hosted) | **SIL OFL 1.1** | Include the OFL text. Don't sell the font by itself. |
| AndroidX libraries | Apache-2.0 | Include the notice (the Play OSS licenses plugin automates this) |
| Radix UI, recharts, etc. | MIT | **Remove** (unused) rather than attribute |

**How:**
- [ ] `npx license-checker-rseidelsohn --production --summary` in CI. Fail on GPL/AGPL/unknown.
- [ ] Generate `THIRD_PARTY_NOTICES.md` per release. Expose it on the in-app info screen (E6.4).
- [ ] Android: `com.google.android.gms:oss-licenses-plugin` or include the generated notices in the web screen.
- [ ] Attach the CycloneDX SBOM to GitHub Releases.

## 5. Contracts and ownership

- [ ] **IP assignment and source handover** between the agency and The Slice (code, design, store accounts, signing keys). `PROJECT_ESTIMATE.md:75` lists "signing-key handoff documentation" as in scope.
- [ ] **Data Processing Agreements** with Sentry, the analytics provider and the hosting provider (standard online DPAs).
- [ ] Review the **Whoosh terms** for linking and branding (deep-linking to a club agenda URL) and any API terms if integration is pursued.
- [ ] Apple Developer Program License Agreement and Google Play Developer Distribution Agreement are accepted **by The Slice's legal entity**.
- [ ] Domain ownership (`thesliceworthington.com`) is held by The Slice. DNS access is documented.
