# Store submission worksheet

Complete this for the exact candidate after device QA. Keep test credentials in the consoles' reviewer-access fields and signing secrets in the team's credential store.

## Candidate record

| Field                               | Value to confirm                                                                                                                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App name and developer display name | The Slice; confirm availability and legal publisher                                                                                                                                   |
| Countries and price                 | US and free proposed; owner approval pending                                                                                                                                          |
| Android                             | `com.thesliceworthington.app`, version name/code, tested Play track, CI run, AAB checksum, App Signing certificate, QA result                                                         |
| iOS                                 | `com.thesliceworthington.app`, Apple team, SKU, version/build, device family, Xcode/SDK, TestFlight build, QA result                                                                  |
| Policy URL                          | [Current public policy](https://thesliceworthington.vercel.app/privacy). Confirm final host, approved content and public access.                                                      |
| Support                             | [Current venue contact page](https://www.thesliceworthington.com/contact-us). Confirm it loads and that the support contact is monitored and can handle app issues and data requests. |
| Approvals                           | Venue content and assets, privacy disclosures, release QA, and publication date                                                                                                       |

## Store assets and declarations

| Google Play                                                                                                                                         | Apple App Store                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| App name, short and full descriptions, category, contact details, privacy URL and release notes.                                                    | Name, subtitle, description, keywords, category, support URL, privacy URL, copyright and review contact. Include What's New for updates.          |
| 512×512 listing icon, 1024×500 feature graphic and at least two accepted screenshots. Check the Play Console guidance for each enabled form factor. | Validate the existing 1024×1024 app icon asset in Xcode. Upload accepted iPhone screenshots and iPad screenshots if the app retains iPad support. |
| Complete Data safety, app access, ads, target audience, content rating and other applicable App content items shown in the console.                 | Complete App Privacy, age rating, export compliance, content rights and other applicable declarations shown in App Store Connect.                 |
| Document organization verification and production-access status.                                                                                    | Document agreement status, signing and the approval/release method.                                                                               |

Use current release-candidate screenshots for the home page, simulator comparison, visit planning and any other shipped feature shown. Verify any food, beverage or alcohol references in screenshots, bundled content and outbound flows against the rating and policy questions. Describe a booking handoff as a link to Whoosh. [Play asset requirements](https://support.google.com/googleplay/android-developer/answer/9866151) · [Apple screenshot requirements](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) · [Apple required metadata](https://developer.apple.com/help/app-store-connect/reference/app-information/required-localizable-and-editable-properties)

## Data inventory to confirm

| Flow                                  | Repository observation                                                                                                                                   | Evidence needed before filing                                                                                                                                    |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Native launch and browsing            | Bundled pages, images, fonts and video. Browser/host requests may occur after a customer opens an external destination.                                  | Capture launch and route-navigation traffic on both signed builds. Check plugins, SDK manifests, system permissions, identifiers and logging.                    |
| Storage                               | Web install-prompt preference and web caches. Native code removes legacy PWA worker/cache entries. The proposed visit planner would add on-device state. | Verify what is stored in the final build, whether it leaves the device, and how users clear it.                                                                  |
| Booking and charge                    | Native booking opens Whoosh in the Capacitor Browser. The shared app source has no payment form or SDK.                                                  | Verify checkout redirects, account creation, data shared with the venue, any identifiers passed by the app, vendor privacy terms and the support/deletion route. |
| Contact, memberships, maps and social | Destinations open externally.                                                                                                                            | Check the final URLs, account/payment behavior and any data shared with The Slice.                                                                               |
| Hosted privacy and support            | The public pages can involve the hosting provider's network logs and the venue's support records.                                                        | Confirm host(s), purpose, retention and data-request process, then document how these differ from bundled native screens in the public policy.                   |

Confirm the final answers alongside the signed build and save the reviewed form responses with the release record. Review [Apple's collection definitions](https://developer.apple.com/app-store/app-privacy-details/) and [Google's collection and sharing definitions](https://support.google.com/googleplay/android-developer/answer/10787469) before selecting any no-data answer.

## Reviewer notes draft

Use these notes after implementing and verifying the visit-planning flow. Update the labels and steps to match the submitted build.

> The Slice helps guests plan a visit to our simulator venue in Worthington, Ohio. Open **[visit planning screen]** to view **[available hours/options]**, create a visit plan, then reopen the app to find the saved plan. **[List the screens that work offline.]** To view live simulator availability, tap **Book a Bay**. This opens Whoosh, our booking provider, for simulator time used at the venue. Close the browser to return to the app. **[Explain exactly where sign-in is required and how reviewers can inspect the flow without placing a real charge.]** The privacy policy is under **Contact → Privacy policy**.

Confirm that test access works from outside the venue. If Whoosh requires credentials to review, arrange a vendor-approved test route and provide private access instructions in the review fields. A successful HTTP response or page load alone does not validate availability, sign-in or checkout. [Apple App Review](https://developer.apple.com/app-store/review/) · [Play release instructions](https://support.google.com/googleplay/android-developer/answer/9859348)
