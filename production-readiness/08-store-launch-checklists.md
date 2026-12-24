# 08 — Store launch checklists: Google Play and App Store

Audited 22 December 2026 and updated 24 December 2026 after the code work. This is the item-by-item list. For how to carry out the steps, use the [release guide](./06-store-deployment-guide.md) and the [submission worksheet](./07-additional/store-submission-worksheet.md).

**Have** means confirmed in the repository or a build. **Verify** means it looks right but someone must confirm it. **Required** means submission cannot go ahead, or is likely to be rejected, without it.

| List             | Have | To do | Verify | Not needed |
| ---------------- | ---: | ----: | -----: | ---------: |
| Do once for both |   21 |    16 |      7 |          0 |
| Google Play      |    7 |    27 |      2 |          0 |
| App Store        |    8 |    29 |      2 |          2 |

## Order of work

1. **Now.** D-U-N-S for The Slice Worthington LLC, company email and domain. Venue answers on opening date and hours.
2. **While accounts are pending.** The code work is mostly done. Add hours, redeploy the web app, move the privacy policy and the waiver site to venue addresses, and test on real phones.
3. **Accounts approved.** Set up signing, create both app records, upload to Internal testing and TestFlight.
4. **Testing complete.** Final screenshots, declarations and listing text, all from the tested build.
5. **Booking is live.** Submit both, hold the release, then launch together.

## Do once for both

Decisions, content, code and assets that both stores need. Finish the required items here first.

### Decide first

- [x] **Name the legal entity that will own both store accounts** (Have, Venue)<br>The Slice Worthington LLC, confirmed on 24 December 2026. Use this exact name for both store accounts, D-U-N-S, the privacy policy and the copyright line. It becomes the public seller name. Accounts should belong to the venue, not to the agency or a developer.
- [ ] **Look up or request the entity's D-U-N-S number** (To do, Venue, **Required**)<br>Use the name The Slice Worthington LLC. The number is free and both organization accounts need it. Google says it can take up to 30 days, so start today. Name and address must match the registration documents exactly. [Source](https://support.google.com/googleplay/android-developer/answer/13628312)
- [ ] **Choose a company email on the same domain as the company website** (To do, Venue, **Required**)<br>Apple requires a work email that matches the organization's domain. Today the site is thesliceworthington.com but its emails are @thesliceamerica.com. Pick one pair and use it for both accounts. [Source](https://developer.apple.com/programs/enroll/)
- [ ] **Collect identity documents** (To do, Venue, **Required**)<br>Government ID of the person enrolling, an official organization document, a phone that can receive codes and a payment card in the right legal name.
- [ ] **Confirm the opening date and submit only when booking works** (To do, Venue, **Required**)<br>The opening date is not confirmed yet (24 December 2026), so there is no submission date. A reviewer who taps Book a Bay must reach real, bookable slots. An app whose main action leads nowhere risks an incomplete-app rejection. Account setup can start now.
- [ ] **Approve countries and price** (To do, Venue)<br>Proposed: United States only, free app. This also keeps EU rules out of scope.
- [x] **Decide: iPhone only, or iPhone and iPad** (Have, Venue + Dev)<br>Decided on 24 December 2026: iPhone only for version 1. It must still run acceptably on an iPad.
- [ ] **Confirm the permanent app ID** (Verify, Venue + Dev, **Required**)<br>com.thesliceworthington.app is set identically on Android and iOS. It can never change after the first upload.

### Make the app strong enough to approve

- [x] **Add at least one genuinely useful in-app feature** (Have, Dev)<br>Built on 24 December 2026: Plan Your Visit, in the menu and on the home page. Guests save a date, time, group, games and notes, tick off a visit checklist, and share the plan. It works offline. Apple still decides at review, and adding hours and rates would make it stronger. [Source](https://developer.apple.com/app-store/review/guidelines/#minimum-functionality)
- [ ] **Show opening hours and a direct contact in the app** (To do, Venue + Dev, **Required**)<br>Email (golf@thesliceamerica.com) and phone (614-368-2093) are now in Contact, taken from the venue's Membership Terms page. The venue must confirm both suit general enquiries and send the opening hours, which are not published anywhere.
- [x] **Remove “Opening Fall 2026”** (Have, Dev)<br>Removed from the Events and About pages.
- [x] **Prove the four testimonials are real, or remove them** (Have, Venue + Dev)<br>Confirmed real on 24 December 2026. They come from the venue's live website and stay on the About page. Keep the guests' permission on file. Replace the ones that say “as soon as it opens” or “week one” after opening day.
- [ ] **Approve every claim in the app** (Verify, Venue)<br>Founders Club perks, “limited memberships”, pizza, drinks, Full Swing simulators and multisport games must all be true on launch day.
- [ ] **Walk the whole Whoosh flow on a real phone** (To do, Venue + Dev, **Required**)<br>Check availability, sign-in, checkout, cancellation and return to the app. Find out if account creation is needed and get a test login for reviewers.

### Privacy, support and legal

- [x] **Privacy policy exists and is linked inside the app** (Have, Dev)<br>Contact → Privacy policy, and publicly at thesliceworthington.vercel.app/privacy without login.
- [x] **Complete the privacy policy text** (Have, Venue + Dev)<br>Rewritten and approved on 24 December 2026. It names The Slice Worthington LLC and covers contact, host, on-device plans, deletion and children. The web app must be redeployed before the public page shows it.
- [ ] **Publish the policy on a venue-owned address** (To do, Venue + Dev, **Required**)<br>The venue website has no privacy page (/privacy and /privacy-policy return 404). Use that domain instead of the vercel.app address, because the URL goes into both stores.
- [ ] **Make sure support messages are answered** (Verify, Venue, **Required**)<br>Email, phone and the contact form are all in the app. Name the person who answers them.
- [ ] **Move the waiver website to a venue-owned address** (To do, Venue + Dev)<br>The app opens waivers on a developer test address (the-slice-waiver.foxy-dev.workers.dev). It collects names, contact details, dates of birth and signatures, so it needs a venue address, its own privacy policy and clear rules on who can see the data.
- [ ] **Confirm the app itself creates no accounts** (Verify, Dev, **Required**)<br>None found in the code, so the in-app account deletion rule should not apply. Re-check after walking Whoosh. If the app ever adds sign-up, deletion inside the app becomes compulsory in both stores. [Source](https://developer.apple.com/support/offering-account-deletion-in-your-app/)
- [x] **Payments are allowed outside store billing** (Have, Dev)<br>Bay time and venue memberships are used in person, so both stores want them paid outside in-app purchase. Do not sell digital features through Whoosh. [Source](https://support.google.com/googleplay/android-developer/answer/9858738)
- [ ] **Collect image, video and trademark rights** (To do, Venue, **Required**)<br>Written permission for photos, hero video and identifiable guests, plus use of the Full Swing and Whoosh names. The home photo, also used in the Google feature graphic, shows branded golf clubs. Confirm ownership of “Approachable Golf ™”.
- [ ] **Check membership, booking and cancellation terms** (Verify, Venue)<br>The Memberships page in the app now links the venue's Membership Terms. The venue should check that the terms, booking and cancellation rules are current.
- [x] **Add open-source notices to the app** (Have, Dev)<br>Contact → Open-source licenses lists every package in the app. Run npm run licenses after changing one.

### Code and quality

- [x] **Secure connections only** (Have, Dev)<br>Android blocks cleartext traffic, iOS has no transport exceptions, and external links are limited to an HTTPS allowlist.
- [x] **Release debugging is off** (Have, Dev)<br>WebView debugging is disabled on both platforms, and Android release builds are non-debuggable and minified.
- [x] **App pages are bundled in the app** (Have, Dev)<br>No remote site is loaded as the app. All nine pages are packaged locally.
- [x] **Automated checks run** (Have, Dev)<br>Build, type check, tests, dependency audit and secret scan passed on the latest main run (21 December 2026).
- [x] **Add .env to .gitignore** (Have, Dev)<br>Git now ignores .env and its variants.
- [ ] **Put the signing key in the company password vault** (To do, Venue + Dev, **Required**)<br>slice-upload.jks sits in the project folder on one laptop. Git ignores it, but there must be a backup under venue control. An older keystore password was once committed, so confirm this is a new key with a new password.
- [ ] **Protect the main branch and production secrets** (To do, Dev)<br>The main branch of the origin repository has no protection, and the production environment has no required reviewer.
- [ ] **Choose the official repository** (To do, Venue + Dev)<br>Signing secrets and builds are in a personal public repository. The company repository is private. Decide which one releases the app and move the secrets.
- [x] **Fix status bar contrast on light pages** (Have, Dev)<br>The text colour now follows the page. Seen correct on the home page, menu and planner in an Android emulator.
- [x] **Add a clear offline message for online actions** (Have, Dev)<br>Online links now show “You're offline” with a Try again button. Covered by automated tests.
- [x] **Make the menu accessible** (Have, Dev)<br>The menu is now a labelled dialog that keeps keyboard focus, closes with Escape and closes with Android Back.
- [x] **Add a pause control to moving content** (Have, Dev)<br>The home video has a pause button and is hidden for people who reduce motion. Testimonials now move only when a guest taps the arrows.
- [ ] **Set up app.thesliceworthington.com, or remove it** (To do, Venue + Dev)<br>The address does not respond, and neither native project registers deep links, so version 1 has none. The unused handling code is harmless. Decide whether a later version needs it.
- [x] **Remove the unused desktop video from native builds** (Have, Dev)<br>Native builds now leave out hero-desktop.mp4, saving 1.4 MB.
- [x] **Decide how crashes will be seen** (Have, Dev)<br>Version 1 uses the crash reports built into Play Console and App Store Connect. No tool was added, so the privacy answers do not change.
- [ ] **Test on real devices** (To do, Dev, **Required**)<br>Still needed on physical phones. So far: an Android emulator for the main screens, and Chrome at small-phone and tablet sizes for every page with no sideways scrolling. Check old and new versions, large text, screen readers, slow network and returning from Whoosh.

### Listing copy and artwork

- [ ] **Approve the store name and check it is available** (Verify, Venue, **Required**)<br>Draft: The Slice Worthington. Both stores allow 30 characters. The name under the icon stays “The Slice”.
- [ ] **Approve the draft listing copy** (Verify, Venue, **Required**)<br>Ready-to-paste text is in the Listing drafts part of this checklist, now including Plan Your Visit.
- [x] **Get the original vector logo and re-export the icons** (Have, Dev)<br>The vector logo was already in the project. All icons were re-exported from it on 24 December 2026. The Android icon background changed from black to white, because the logo's dark strokes disappeared on black.
- [ ] **Capture screenshots from the final release build** (To do, Dev, **Required**)<br>Show the home page, Plan Your Visit, simulators and contact. Take them from the final build, once hours are in.

## Google Play

Everything specific to Android, from opening the Play Console account to the first public release.

### Create the account

- [ ] **Register a Google Play Console organization account** (To do, Venue, **Required**)<br>Use the venue's company Google account with 2-step verification. One-time US$25 fee, prepaid cards are not accepted, and the person registering must be 18 or older. [Source](https://support.google.com/googleplay/android-developer/answer/6112435)
- [ ] **Choose Organization, not Personal** (To do, Venue, **Required**)<br>New personal accounts must run a closed test with 12 testers opted in for 14 continuous days before production, and verify a real Android phone. The testing page names that rule only for personal accounts. [Source](https://support.google.com/googleplay/android-developer/answer/14151465)
- [ ] **Complete identity verification** (To do, Venue, **Required**)<br>D-U-N-S, government ID, organization document, website, email and phone codes. Details must exactly match the Google payments profile. Payment method checks can take up to five days, and no app can be submitted until verified. [Source](https://support.google.com/googleplay/android-developer/answer/10841920)
- [ ] **Set the public developer details** (To do, Venue)<br>Use The Slice Worthington LLC as the organization, plus contact email, phone and website. Organization details may be shown publicly, so do not use private numbers.
- [ ] **Invite the dev team with limited roles** (To do, Venue)<br>Give release and listing access. The venue keeps ownership.

### Build requirements in the code

- [x] **Targets Android 16 (API 36)** (Have, Dev)<br>Compulsory for new apps and updates since 31 August 2026. Confirmed in the released APK. Supports Android 7 (API 24) and later. [Source](https://support.google.com/googleplay/android-developer/answer/11926878)
- [x] **16 KB memory page support** (Have, Dev)<br>The current demo APK contains no native libraries, so it already complies. Re-check if a plugin adds one: updates that fail are refused from 1 February 2027. [Source](https://developer.android.com/guide/practices/page-sizes)
- [x] **Minimal permissions** (Have, Dev)<br>The app requests only internet access and network status, which drives the offline message, plus one internal Android permission. No location, camera, contacts or advertising ID.
- [x] **Signed release bundle is produced automatically** (Have, Dev)<br>The Android Release workflow succeeded on 21 December 2026 and makes the .aab file Google requires, a checksum and a parts list.
- [x] **Device backup is disabled** (Have, Dev)<br>android:allowBackup is false, so saved visit plans stay on one phone and do not move to a new one.
- [ ] **Test edge-to-edge layout on Android 15 and 16** (To do, Dev, **Required**)<br>The header, menu and Book a Bay button clear the system bars in an emulator running a newer Android version (API 37). Still to check on Android 15 and 16 phones. [Source](https://developer.android.com/about/versions/16/behavior-changes-16)
- [ ] **Test the back gesture** (To do, Dev, **Required**)<br>In the emulator, Back closes the open menu and stays in the app. Still to check every page, the swipe gesture and returning from Whoosh.
- [ ] **Test a tablet or foldable** (To do, Dev)<br>Every page fits tablet width in Chrome, in portrait and landscape. Still to check on a tablet or foldable, including rotation.
- [x] **Raise versionCode before every upload** (Have, Dev)<br>The Android Release workflow now uses its run number as the version code, so each new run is higher. Start a new run instead of re-running an old one. The version name is 1.0.0.

### Set up the app in Play Console

- [ ] **Create the app** (To do, Venue + Dev, **Required**)<br>Default language English (US), type App, price Free. An app published as free cannot later become paid.
- [ ] **Enroll in Play App Signing** (To do, Dev, **Required**)<br>Google holds the final signing key and you keep the upload key. Record both certificate fingerprints. [Source](https://support.google.com/googleplay/android-developer/answer/9842756)
- [ ] **Check package name registration** (Verify, Dev)<br>Android developer verification is rolling out globally in 2027. Play registers most apps automatically, so confirm com.thesliceworthington.app shows as registered. [Source](https://developer.android.com/developer-verification)
- [ ] **Upload the .aab to Internal testing** (To do, Dev, **Required**)<br>Install it from Play, not from the APK file. Remove the GitHub demo version first because its signature will differ.
- [ ] **Review the pre-launch report and bundle checks** (To do, Dev)<br>Fix crashes, accessibility findings and policy warnings.
- [ ] **Closed test, only if the account is Personal** (To do, Venue + Dev)<br>Recruit more than 12 testers so one leaving does not break the 14 days, collect feedback, then apply for production access. Review usually takes up to seven days.

### App content declarations

- [ ] **Privacy policy URL** (To do, Venue + Dev, **Required**)<br>Must be a public web page, not a PDF, and also be reachable inside the app.
- [ ] **Ads: answer No** (To do, Venue + Dev, **Required**)<br>No advertising code found.
- [ ] **App access: no login for the app itself** (To do, Venue + Dev, **Required**)<br>Explain that booking opens Whoosh. Add test credentials if a reviewer needs a Whoosh login.
- [ ] **Content rating questionnaire** (To do, Venue, **Required**)<br>Answer honestly about references to drinks or alcohol, and about links to outside websites. Unrated apps can be removed.
- [ ] **Target audience** (To do, Venue, **Required**)<br>Recommendation: 18 and over, because adults book and pay. Choosing any age group under 13 brings in the Families policy. The app mentions kids and all ages, so expect a question about appeal to children.
- [ ] **Data safety form** (To do, Venue + Dev, **Required**)<br>Likely answer: no data collected or shared by the app, since saved plans never leave the phone. The linked waiver website does collect personal details, so decide how to answer for it. Confirm by recording network traffic of the final build, and complete the data deletion questions too. The form is compulsory even when nothing is collected. [Source](https://support.google.com/googleplay/android-developer/answer/10787469)
- [ ] **Remaining declarations** (To do, Venue + Dev, **Required**)<br>Advertising ID: No. Government app: No. Financial features: none. Health: none. News: No. Complete any others the console displays.

### Store listing

- [ ] **App name, short and full description** (To do, Venue + Dev, **Required**)<br>30, 80 and 4,000 characters. No emoji, prices, rankings or ALL CAPS in the name. Anonymous testimonials are not allowed in the description. [Source](https://support.google.com/googleplay/android-developer/answer/9898842)
- [x] **Icon, 512 × 512** (Have, Dev)<br>Ready: store-assets/google-play-icon-512.png.
- [ ] **Feature graphic, 1024 × 500** (Verify, Dev, **Required**)<br>Draft ready: store-assets/google-play-feature-1024x500.png. The venue should approve it and the branded golf clubs visible in the photo. [Source](https://support.google.com/googleplay/android-developer/answer/9866151)
- [ ] **Two to eight phone screenshots** (To do, Dev, **Required**)<br>PNG or JPEG, up to 8 MB, each side 320 to 3,840 px, and the long side at most 2.3 times the short side. Add four tablet shots if promoting tablets.
- [ ] **Category, tags and contact details** (To do, Venue)<br>Recommendation: Sports. Add support email, website and phone.

### Submit and look after it

- [ ] **Promote the tested build to Production and submit** (To do, Venue + Dev, **Required**)<br>Choose United States, add release notes, and turn on managed publishing if it is available so you choose the launch moment.
- [ ] **Install the public version and smoke-test it** (To do, Dev)<br>Launch, booking, contact, privacy page, offline.
- [ ] **Watch Android vitals, reviews and policy emails** (To do, Venue + Dev)<br>Name one person to respond. Use staged rollout for later updates.
- [ ] **Plan the yearly target update** (To do, Dev)<br>Google raises the required Android version each August. Budget one maintenance release a year.

## App Store

Everything specific to iPhone, from Apple enrollment to the first public release.

### Create the account

- [ ] **Create the Apple Account for the enrolling person** (To do, Venue, **Required**)<br>Use the company email, turn on two-factor authentication and use their real legal name. An alias delays approval.
- [ ] **Enroll in the Apple Developer Program as an Organization** (To do, Venue, **Required**)<br>Enroll as The Slice Worthington LLC. The enrolling person must have legal authority to sign for the company. Needs D-U-N-S, a working public website and matching work email. Trade names and DBAs are not accepted. [Source](https://developer.apple.com/programs/enroll/)
- [ ] **Answer Apple's verification request** (To do, Venue, **Required**)<br>Apple may ask for business documents and will email the next step. Do not start this in launch week: Apple does not publish an approval time.
- [ ] **Pay US$99 per year and turn on renewal** (To do, Venue, **Required**)<br>Organizations pay after verification. If membership lapses, the app leaves the store.
- [ ] **Accept the latest agreements** (To do, Venue, **Required**)<br>The license agreement was updated in October 2026. Only the Account Holder can accept it. Paid-app tax and banking forms are not needed for a free app without in-app purchases.
- [ ] **Declare EU trader status** (To do, Venue)<br>Apple asks when a new app is submitted, even without EU distribution.
- [ ] **Invite the dev team** (To do, Venue)<br>App Manager or Developer roles, individual logins only.

### Build requirements in the code

- [x] **Supports iOS 15 and later** (Have, Dev)<br>Apple's minimum target has been iOS 13 since 9 September 2026. [Source](https://developer.apple.com/news/upcoming-requirements/)
- [x] **Simulator build passes automatically** (Have, Dev)<br>Built on macOS 26 in GitHub, with an Appetize preview. This build cannot be submitted to Apple.
- [x] **Privacy manifest is included** (Have, Dev)<br>PrivacyInfo.xcprivacy declares no tracking and no collected data. A scan found no use of the common restricted APIs in the installed Capacitor code.
- [ ] **Generate Xcode's privacy report from the final archive** (To do, Dev, **Required**)<br>This confirms the manifest covers every included library.
- [ ] **Export compliance is pre-answered** (Verify, Venue + Dev)<br>ITSAppUsesNonExemptEncryption is false in Info.plist. That suits an app using only standard HTTPS. Confirm it again if libraries change.
- [x] **No permission prompts or tracking consent needed** (Have, Dev)<br>The app uses no camera, location, contacts, photos or tracking. Adding any of these needs a clear purpose message.
- [x] **Sign in with Apple** (Not needed, Dev)<br>Not needed: the app has no login.
- [ ] **Get a Mac with Xcode 26 or later** (To do, Dev, **Required**)<br>Uploads must use the iOS 26 SDK or later. The project cannot be signed and archived on the current Linux machine.
- [ ] **Set the signing team and distribution certificate** (To do, Dev, **Required**)<br>No development team is set in the Xcode project. Automatic signing is already on. Do this after enrollment.
- [ ] **Set version 1.0.0 and increase the build number** (Verify, Dev, **Required**)<br>The version is now 1.0.0, matching Android and the web app. The build number is 1. Raise it in Xcode for every later upload.
- [x] **Replace armv7 with arm64 in Info.plist** (Have, Dev)<br>Info.plist now lists arm64.
- [x] **Apply the iPhone or iPad decision in Xcode** (Have, Dev)<br>Set to iPhone only in the Xcode project. The change still needs an iOS build to confirm it.
- [x] **Test or disable landscape** (Have, Dev)<br>The app is portrait only.
- [ ] **Check the iPhone Duo layout** (To do, Dev)<br>Apple starts requiring iPhone Duo screenshots in April 2027. Its two pages differ: one says all submissions, the other only apps built with the iOS 27.1 SDK or later. [Source](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)

### Set up App Store Connect

- [ ] **Register the bundle ID** (To do, Dev, **Required**)<br>com.thesliceworthington.app, explicit, with no extra capabilities.
- [ ] **Create the app record** (To do, Venue + Dev, **Required**)<br>Name, English (US), bundle ID and an internal SKU such as SLICE-IOS-001.
- [ ] **Archive, validate and upload** (To do, Dev, **Required**)<br>Run npm run cap:sync:ios, then Product → Archive in Xcode. Consider automating it later.
- [ ] **Test the same build in TestFlight** (To do, Venue + Dev, **Required**)<br>Internal testers first, on a physical iPhone. External testers need Apple's beta review.

### Privacy, rating and compliance answers

- [ ] **App Privacy labels** (To do, Venue + Dev, **Required**)<br>Likely answer: Data Not Collected, since saved plans never leave the phone. Confirm with network traffic of the final build, the Whoosh hand-off and the waiver website. [Source](https://developer.apple.com/app-store/app-privacy-details/)
- [ ] **Age rating questionnaire** (To do, Venue, **Required**)<br>Answer the alcohol question truthfully, and say there is no user content, messaging, gambling or AI.
- [ ] **Answer the two new declarations by 12 January 2027** (To do, Venue + Dev, **Required**)<br>Shared Location, and Dating and Relationships. Apple requires them for all apps. Both answers are No. [Source](https://developer.apple.com/news/?id=yxkh08us)
- [ ] **Content rights** (To do, Venue, **Required**)<br>Confirm you hold rights to any third-party photos, video or brands.
- [ ] **Price and availability** (To do, Venue, **Required**)<br>Free, United States only.

### Store listing

- [ ] **Name, subtitle, description and keywords** (To do, Venue + Dev, **Required**)<br>30, 30 and 4,000 characters, then 100 bytes for keywords. Keywords must not use competitor names.
- [ ] **Support URL and privacy policy URL** (To do, Venue + Dev, **Required**)<br>Both must open without login, and Support must show an easy way to make contact.
- [x] **App icon, 1024 × 1024** (Have, Dev)<br>Re-exported from the vector logo: correct size and no transparency. A copy is in store-assets/app-store-icon-1024.png.
- [ ] **iPhone screenshots** (To do, Dev, **Required**)<br>One to ten per size, JPEG or PNG, no transparency. Prepare 1206 × 2622 (medium Dynamic Island) and 1284 × 2778 (large). The large set is required unless large Dynamic Island shots are provided.
- [x] **iPad screenshots, only if iPad support stays** (Not needed, Dev)<br>Not needed: version 1 is iPhone only.
- [ ] **Category and copyright** (To do, Venue + Dev)<br>Recommendation: Sports. Copyright: 2026 The Slice Worthington LLC.

### Submit and look after it

- [ ] **Write the App Review notes** (To do, Venue + Dev, **Required**)<br>The draft now explains Plan Your Visit. Still missing: how to inspect booking without paying, any Whoosh test login, and a contact name, phone and email.
- [ ] **Choose manual release** (To do, Venue + Dev)<br>Lets you launch iPhone and Android together after approval.
- [ ] **Attach the tested build and submit** (To do, Venue + Dev, **Required**)<br>Keep Whoosh and the website working for the whole review. Reply to questions in App Store Connect.
- [ ] **Install the public version and smoke-test it** (To do, Dev)<br>Launch, booking, contact, privacy page, offline.
- [ ] **Watch crashes, reviews and Apple emails** (To do, Venue + Dev)<br>Use phased release for updates. Check Apple's upcoming requirements every quarter.

## Listing drafts

Text in square brackets must be filled in before submission.

**App name (both stores)** (limit 30 characters)

```text
The Slice Worthington
```

**Apple subtitle** (limit 30 characters)

```text
Golf simulators & group fun
```

**Google short description** (limit 80 characters)

```text
Explore golf simulators, multisport games and events at The Slice Worthington.
```

**Apple keywords** (limit 100 bytes)

```text
golf,simulator,indoor golf,tee time,golf bay,ohio,columbus,multisport,family,party,league,booking
```

**Description (both stores)** (limit 4000 characters)

```text
Welcome to Approachable Golf. The Slice is an indoor golf simulator venue in Worthington, Ohio, made for avid golfers, first-timers and everyone in between.

Use the app to:
• Plan your visit, tick off what’s left and share it with your group
• Explore our golf simulators and multisport games
• Get ideas for birthdays, family nights and group hangs
• See what comes with Founders Club membership
• Find directions and get in touch
• Open live bay booking in one tap

Booking and memberships are handled by our partner, Whoosh, and are for use at our Worthington venue. Saved plans stay on your device and work offline. An internet connection is needed to book.

The Slice Worthington LLC
121 W. Wilson Bridge Road, Suite 140, Worthington, Ohio 43085
```

**App Review notes** (limit 4000 characters)

```text
The Slice is a companion app for our indoor golf simulator venue in Worthington, Ohio. No login is needed to use the app.

1. Use the menu to open Plan Your Visit. Choose a date and tap Save plan. The plan appears under Saved plans, where you can tick off steps, share, edit or delete it. It is stored only on the device and works offline.
2. Use the menu to open Our Simulators, Events and Memberships.
3. Tap Book a Bay. This opens Whoosh, our booking provider, in an in-app browser. Close it to return.

All purchases are for simulator time and memberships used in person at the venue (Guideline 3.1.3(e)). To inspect booking without a charge: [steps and test login].
Privacy policy: Menu > Contact > Privacy policy.
```

## Check against the linked article

[App Store compliance checklist](https://lastapp.ai/blog/app-store-compliance-checklist), 17 November 2026. It covers Apple only. All 92 of its listed checks are answered here: 15 have, 19 to do, 29 verify, 29 not needed.

### App functionality and quality

| Check                                | Status | Note                                 |
| ------------------------------------ | ------ | ------------------------------------ |
| Launches without crashing            | Verify | Simulator and emulator only so far   |
| Works on oldest and latest iOS       | To do  | Real-device test                     |
| Every button, link and form works    | To do  | Test the final build                 |
| No placeholder or unfinished content | Verify | Old date removed, hours missing      |
| No endless loading screens           | Verify | None seen in code                    |
| Backend stays available in review    | To do  | Depends on Whoosh being live         |
| Network failures handled             | Have   | Offline message with retry           |
| More than a website                  | Verify | Plan Your Visit added, Apple decides |
| Enough original value                | Verify | Plan Your Visit added, Apple decides |
| No hidden functionality              | Have   | None found                           |

### Privacy and data collection

| Check                                           | Status     | Note                                      |
| ----------------------------------------------- | ---------- | ----------------------------------------- |
| Public privacy policy URL                       | Have       | Move to a venue domain                    |
| Policy accessible in the app                    | Have       | Under Contact                             |
| Policy covers use, retention, sharing, deletion | Have       | Rewritten and approved, needs redeploying |
| Privacy labels accurate                         | To do      | Not filed yet                             |
| Third-party SDKs disclosed                      | Verify     | No data-collecting SDK found              |
| Permission messages are clear                   | Not needed | No permissions used                       |
| Permissions asked only when needed              | Not needed | No permissions used                       |
| Denying permissions breaks nothing              | Not needed | No permissions used                       |
| Tracking consent                                | Not needed | No tracking                               |
| No unauthorized data sharing                    | Verify     | Check the Whoosh hand-off                 |
| Consent can be withdrawn                        | Not needed | No consent collected                      |

### Accounts and authentication

| Check                             | Status     | Note                             |
| --------------------------------- | ---------- | -------------------------------- |
| Login and registration work       | Not needed | No app login                     |
| Sign in with Apple                | Not needed | No social login                  |
| No forced extra login method      | Not needed | No app login                     |
| Private relay emails accepted     | Not needed | No app login                     |
| Account deletion in the app       | Not needed | No app accounts, re-check Whoosh |
| Deletion removes personal data    | Not needed | No app accounts                  |
| Logout clears credentials         | Not needed | No app login                     |
| Password reset works              | Not needed | No app login                     |
| Guests are not forced to register | Have       | App is open to everyone          |

### Payments and purchases

| Check                                 | Status     | Note                               |
| ------------------------------------- | ---------- | ---------------------------------- |
| Digital purchases use Apple's system  | Not needed | No digital purchases               |
| Physical services paid another way    | Have       | Whoosh                             |
| Subscription price and interval shown | Verify     | Venue memberships: check on Whoosh |
| Trial terms disclosed                 | Not needed | No trials                          |
| Renewal and cancellation terms shown  | Verify     | Terms now linked in the app        |
| Restore Purchases                     | Not needed | No in-app purchase                 |
| Features unlock after purchase        | Not needed | No in-app purchase                 |
| Entitlements stay in sync             | Not needed | No in-app purchase                 |
| First purchase products submitted     | Not needed | No in-app purchase                 |
| External payment links comply         | Verify     | In-person services only            |

### Listing and metadata

| Check                            | Status | Note                                                      |
| -------------------------------- | ------ | --------------------------------------------------------- |
| Name within 30 characters        | Verify | Draft ready                                               |
| Subtitle within 30 characters    | Verify | Draft ready                                               |
| Description is accurate          | Verify | Draft updated, needs approval                             |
| Keywords relevant                | Verify | Draft ready                                               |
| Screenshots show real features   | To do  | Not made                                                  |
| Screenshots use supported sizes  | To do  | Not made                                                  |
| Icon original and correct        | Have   | Re-exported from the vector logo                          |
| Support URL has a contact method | Verify | Email and phone are in the app, web app needs redeploying |
| Privacy URL works without login  | Have   | Loads publicly                                            |
| Category appropriate             | Verify | Sports proposed                                           |
| Age rating completed             | To do  | After account creation                                    |
| Third-party assets licensed      | To do  | Collect permissions                                       |
| No misleading claims             | Verify | Testimonials confirmed, venue to approve the rest         |

### Security and technical

| Check                                   | Status     | Note                                        |
| --------------------------------------- | ---------- | ------------------------------------------- |
| Supported Xcode and SDK                 | To do      | Needs a Mac with Xcode 26+                  |
| No private Apple APIs                   | Verify     | Apple validates on upload                   |
| No downloaded code that changes the app | Have       | Pages are bundled                           |
| Privacy manifest complete               | Verify     | Confirm with the archive report             |
| SDK manifests and signatures valid      | Verify     | Capacitor includes its own                  |
| No secrets in the app                   | Verify     | Secret scan passes, inspect the final build |
| Data sent over TLS                      | Have       | HTTPS only                                  |
| Tokens stored securely                  | Not needed | No tokens                                   |
| Transport exceptions limited            | Have       | None                                        |
| Background modes justified              | Have       | None used                                   |
| Deep links validated                    | Have       | Allowlist in code                           |
| Export compliance completed             | Verify     | Pre-answered in Info.plist                  |

### Moderation, AI and safety

| Check                                 | Status     | Note                  |
| ------------------------------------- | ---------- | --------------------- |
| Objectionable content filtered        | Not needed | No user content       |
| Users can report content              | Not needed | No user content       |
| Users can block others                | Not needed | No user interaction   |
| Contact for content complaints        | Not needed | No user content       |
| AI safeguards                         | Not needed | No AI                 |
| Consent before sharing with AI        | Not needed | No AI                 |
| Age limits cannot be bypassed         | Not needed | No user or AI content |
| Process to remove content             | Not needed | No user content       |
| Regulated content follows local rules | Verify     | Alcohol references    |

### Review readiness

| Check                              | Status | Note                            |
| ---------------------------------- | ------ | ------------------------------- |
| Demo account provided              | Verify | Only if Whoosh needs one        |
| Demo account active                | Verify | Same                            |
| Reviewer can reach paid flow       | To do  | Agree steps with Whoosh         |
| Notes explain purpose and audience | Verify | Draft ready                     |
| Notes explain non-obvious features | Verify | Plan Your Visit is in the draft |
| External services explained        | Verify | Whoosh is in the draft          |
| Special test instructions          | To do  | Whoosh steps missing            |
| Review contact is current          | To do  | Name a person                   |
| Agreements complete                | To do  | After enrollment                |
| Final build tested in TestFlight   | To do  | After signing                   |

### Changes for 2026 and 2027

| Check                                               | Status     | Note                                                                   |
| --------------------------------------------------- | ---------- | ---------------------------------------------------------------------- |
| Xcode 26 and iOS 26 SDK                             | To do      | Confirmed by Apple, needs a Mac                                        |
| Minimum iOS 13 target                               | Have       | Confirmed by Apple, app uses iOS 15                                    |
| Updated age rating questions                        | To do      | Confirmed by Apple                                                     |
| Location and Dating declarations by 12 January 2027 | To do      | Confirmed by Apple                                                     |
| Social media declaration                            | Not needed | No social features. Not found as a new rule on the Apple pages read    |
| iPhone Duo screenshots from April 2027              | To do      | Confirmed by Apple                                                     |
| iOS 27 SDK and iOS 15 minimum from April 2027       | Verify     | Not found on Apple's requirements page. The app already targets iOS 15 |
| EU trader status                                    | To do      | Apple asks every new app                                               |
