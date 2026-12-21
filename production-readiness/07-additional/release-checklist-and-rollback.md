# Store release checklist and rollback

Use this with the [release guide](../06-store-deployment-guide.md) and [submission worksheet](./store-submission-worksheet.md).

## Before uploading

- [ ] Record the candidate commit and approved store regions, app IDs and device families.
- [ ] Run build, native sync, typecheck, tests, lint and the production dependency audit against the release lockfile.
- [ ] Confirm the owner approved venue content, policy and support URLs, booking flow and listing assets.
- [ ] Increment version fields in the native projects as applicable before uploading. Current builds use project settings for versioning.
- [ ] Save the upload-key-signed Android AAB, checksum and SBOM from the Android Release workflow. Archive and upload the signed iOS device build from Xcode Organizer. Record the build IDs and symbols/mapping files available for the release.

## Before public review

- [ ] Install the candidate from Play internal testing and TestFlight. Run the real-device, offline, accessibility and booking checks from the [release guide](../06-store-deployment-guide.md#shared-release-checks).
- [ ] Resolve blocking findings in Apple validation and the Play bundle/pre-launch reports. Check Android 16 KB support and inspect the iOS archive privacy report.
- [ ] Complete the applicable Play closed test and confirm production access. Use external TestFlight review if testing with external users.
- [ ] Check privacy and app content declarations against the candidate. Confirm any reviewer access instructions and capture screenshots of features in the submitted build.
- [ ] Record the QA and owner approvals. Submit the tested builds. Choose manual iOS release and Play Managed publishing where available to coordinate publication.

## Publication and monitoring

- [ ] Confirm both listings and downloads in the approved countries. Install the public versions and smoke-test launch, visit planning, Whoosh, support and privacy.
- [ ] Watch Android vitals, App Store Connect/TestFlight crash reports, store feedback and support for launch or booking failures. Assign an owner for triage.
- [ ] For updates, halt a Play staged rollout or pause an Apple phased release when a serious regression is found. First releases use the selected store regions and normal publication controls. [Play rollouts](https://support.google.com/googleplay/android-developer/answer/6346149) · [Apple phased releases](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/)

## Recovery

| Failure                        | Response                                                                                                                                                                                                               |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web deploy regression          | Use the active host's rollback control and test the public policy, support and booking links. A hosted rollback affects web visitors. Already installed store builds contain their own assets.                         |
| Android release regression     | Halt a staged update if available. Prepare a fixed build, or rebuild the last good commit, with a higher `versionCode`. Retest and resubmit. Customers who already installed the faulty version need a new update.     |
| iOS release regression         | Pause phased release if applicable. Archive a fixed or rebuilt known-good version with a new build number and an incremented App Store version if the faulty version is already live. Test on TestFlight and resubmit. |
| Whoosh or external URL failure | Contact the provider or restore the destination if the venue controls it. If a bundled link must change, patch the link, retest the handoff and publish new native builds.                                             |
