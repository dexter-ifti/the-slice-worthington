# The Slice — Worthington

> Approachable golf, multisport games, great food, and a laid-back vibe in Worthington.

[![Web App](https://img.shields.io/badge/Web_App-Live-02C5FB?style=for-the-badge&logo=google-chrome&logoColor=black)](https://thesliceworthington.vercel.app/)
[![Android App](https://img.shields.io/badge/Download-Android_App-3DDC84?style=for-the-badge&logo=android&logoColor=black)](https://thesliceworthington.vercel.app/android)
[![Android Preview](https://img.shields.io/badge/Test-Android_on_Appetize-111111?style=for-the-badge&logo=android&logoColor=white)](https://appetize.io/app/nvnxfsmuzfo4ddkhqcq3x55rzi)
[![iOS Preview](https://img.shields.io/badge/Test-iOS_on_Appetize-111111?style=for-the-badge&logo=apple&logoColor=white)](https://appetize.io/app/pqc77gleqagn4gekgm3y4v64v4)

## Download and test

### Android

**[Download The Slice for Android](https://thesliceworthington.vercel.app/android)**

This link always downloads the newest version, so it never needs to change when a new build is released. Open it on an Android phone, tap the downloaded file, and allow installs from your browser if Android asks. A new version installs over the old one.

No Android phone? **[Open The Slice Android Preview](https://appetize.io/app/nvnxfsmuzfo4ddkhqcq3x55rzi)** to try the app in your browser.

Older builds and their `SHA256SUMS` checksums are on the [Releases](../../releases) page. The link is a redirect in `vercel.json`. Point it at the Google Play listing once the app is published.

### iOS

The iOS Simulator build is available through Appetize:

**[Open The Slice iOS Preview](https://appetize.io/app/pqc77gleqagn4gekgm3y4v64v4)**

This is a browser-based iOS Simulator preview, not an App Store or TestFlight build.

## Features

- Branded home experience for The Slice Worthington
- Golf simulator bay booking through Whoosh
- Simulator and multisport information
- Founders Club memberships
- Events and contact information
- External website, directions, and social links
- Responsive web experience
- Capacitor Android app shell
- Capacitor iOS Simulator build pipeline
- PWA support with installable icons

## Tech stack

- React 19
- TypeScript
- TanStack Start and TanStack Router
- Vite and Nitro
- Tailwind CSS
- Capacitor 8
- Android native project
- iOS Simulator builds through GitHub Actions
- Vitest and ESLint

## Local web development

Requirements: Node.js 22.22+ (22.x) or Node.js 24+, with npm.

```bash
git clone https://github.com/dexter-ifti/the-slice-worthington.git
cd the-slice-worthington
npm ci
npm run dev
```

Open the local development server shown by Vite.

## Android development

Requirements: Android Studio, Android SDK, and a compatible JDK.

```bash
npm ci
npm run cap:sync
npm run cap:open:android
```

The Android project is located in `android/`. Build the debug APK in Android Studio or with:

```bash
cd android
./gradlew assembleDebug
```

## Android release signing

1. Generate a new upload key on a maintainer-controlled machine. Keep the keystore and its passwords in the organization's credential store. Enroll in Play App Signing. For an existing Play app, register the new upload certificate through the upload-key reset process. [Play App Signing instructions](https://support.google.com/googleplay/android-developer/answer/9842756)
2. In the GitHub `production` environment, restrict deployments to `main` and configure required reviewers. Set `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` as environment secrets. The base64 value contains the full keystore and needs the same protection as the original file.
3. Dispatch **Android Release** from `main`. The artifact contains the upload-key-signed AAB, its SHA-256 checksum and a CycloneDX SBOM. Attach the SBOM when you create a GitHub Release. Bump Android's `versionCode` for each new Play upload. Upload the AAB to the internal testing track, then invite testers. [Play release instructions](https://support.google.com/googleplay/android-developer/answer/9859348)
4. Remove the old debug build from test devices before installing the Play build if Android rejects the signing change.

For local signing, set `ANDROID_KEYSTORE_PATH` and the three credential variables above, or use `SLICE_UPLOAD_STORE_FILE`, `SLICE_UPLOAD_STORE_PASSWORD`, `SLICE_UPLOAD_KEY_ALIAS` and `SLICE_UPLOAD_KEY_PASSWORD` in your user Gradle properties. Release signing is required by the distribution workflow.

## iOS Simulator build

GitHub Actions builds an unsigned Simulator `.app` from the checked-in Xcode project. The staging job can update the Appetize preview from `main`.

The workflow can be started from:

```text
GitHub → Actions → iOS Simulator Preview → Run workflow
```

The Appetize uploads read these repository settings. Each variable holds the key at the end of that app's preview link, so changing one changes which link gets updated. **Android Release** updates the Android preview.

```text
Secret:   APPETIZE_API_TOKEN
Variable: APPETIZE_PUBLIC_KEY           (iOS)
Variable: APPETIZE_ANDROID_PUBLIC_KEY   (Android)
```

## Repository security

- Require pull request reviews and passing **Web checks and dependency audit** and **Scan changes for secrets** on `main`. Restrict the release environments to `main` and require approval for production deployments.
- CodeQL and dependency review run on public repositories. For a private repository, enable GitHub Code Security and set the repository variable `SLICE_CODE_SECURITY_ENABLED=true`. Enable Dependabot alerts and security updates on the repository. [Dependency review setup](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependency-review-action)
- Install Gitleaks and run `git config core.hooksPath .githooks` to scan staged changes before committing.
- Treat all `VITE_` values as public. Keep service credentials in the server or CI environment.

## Useful commands

```bash
npm run build
npm test
npm run lint
npm run cap:sync
npm run cap:sync:ios
```

## Project structure

```text
src/                  Shared React application
android/              Android Capacitor project
ios/                  iOS Capacitor project
assets/               Capacitor icon and splash source assets
public/               Web/PWA assets
.github/workflows/    Android and iOS build workflows
capacitor.config.ts  Capacitor configuration
```

## Important links

- [Live web app](https://thesliceworthington.vercel.app/)
- [Privacy policy](https://thesliceworthington.vercel.app/privacy)
- [The Slice website](https://www.thesliceworthington.com/)
- [Whoosh booking](https://app.whoosh.io/patron/club/the-slice/agenda/simulators/today)
- [Instagram](https://www.instagram.com/thesliceworthington/)
- [Android app download](https://thesliceworthington.vercel.app/android)
- [Android Appetize preview](https://appetize.io/app/nvnxfsmuzfo4ddkhqcq3x55rzi)
- [iOS Appetize preview](https://appetize.io/app/pqc77gleqagn4gekgm3y4v64v4)

## Tests

```bash
npm test
npm run build
```

## Cloudflare Workers deployment

The Workers build uses Nitro's Cloudflare preset and writes its Wrangler configuration to
`.output-workers/server/wrangler.json`. The existing web and Capacitor build commands continue to
use their current targets.

- `npm run preview:workers` builds the preview and runs it locally in Wrangler.
- `npm run deploy:workers:preview` deploys the separate `the-slice-preview` Worker with
  `X-Robots-Tag: noindex`.
- `npm run deploy:workers` deploys the `the-slice` Worker. Set `VITE_PUBLIC_SITE_URL` to its public
  HTTPS origin at build time so social previews use the right hostname.

Use the Wrangler session for the intended Cloudflare account. Verify page loads, media, and
response headers on the preview Worker before attaching the production domain.
