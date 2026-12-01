# Consent, optional measurement and advertising

Updated 1 December 2026. This
document describes the application contract; account observations and release
evidence belong in the private owner report.

## Before permission

The consent bridge starts denied. It creates no optional visitor, page-view,
article or analytics-run identifiers and does not load the Google Analytics tag
or send first-party measurement RPCs. It also excludes the owner, administration,
preview hosts and the privacy-policy document as before. Existing bot exclusions
continue to apply to first-party counts. Necessary authentication, requested
games, results and security processing are separate.

The standalone Google Privacy & messaging tag is the exact publisher tag supplied
by the existing account. It initializes the certified Google CMP (CMP ID 300) and
the TCF/GPP privacy interfaces. The main application does not use AdSense ad units,
Auto ads, Offerwall, a recovery message or an error-protection script.
The CMP makes its own technical requests to present and remember privacy choices.

The native CMP's ad-blocking detector can also attempt to load advertising scripts.
An enforced `script-src-elem` policy allows the application, Google Analytics,
Privacy & messaging and Google's static resources, while excluding advertising
CDNs. It applies to both Cloudflare static-asset profiles and Worker error
responses. This keeps an indirect provider request from loading an ad SDK. The
existing inline theme/prerender scripts remain allowed; image, authentication,
game and measurement connections are not changed by this script-only policy.
The separate Adsterra placements use the consent checks below. Their two exact direct loader URLs are now allowed by this script policy, but are not requested before advertising permission. Other advertising CDNs remain excluded.

## Permission decisions

For European TCF consent, a loaded Google CMP and a settled `tcloaded` or
`useractioncomplete` event are required. Publisher consent to purposes 1 and 8
permits the content/visit counters. Purpose 9 and Google's explicit analytics
Consent Mode value `GRANTED` (1) are additionally required for Google Analytics.
Unknown, denied, not-applicable and not-configured values never grant analytics.
Legitimate interest does not grant these optional measurements.

Outside that flow, a successful Google TCF response must first establish
`gdprApplies === false`. The site then requests a separate opt-in for its own
counters, Google Analytics and Adsterra. A compact footer choice offers `Accept
all` and `Reject all`, each taking one action, with the services and their data
use named before the choice. Optional `Customize` retains independent unchecked
controls; `Save choices` applies only to this optional detailed flow. No permission
is inferred from ignoring or scrolling past the footer. The versioned
choice expires after 180 days. Without readable storage, an explicit choice lasts
for the current document only. A regional exemption alone never authorizes tags.

The application does not use the Ad Manager-only `overrideDnsLink` option in AdSense. Global Privacy Control keeps optional measurement and advertising off. Automatic Google messages are suppressed as described below; applicable GPP traffic remains ineligible for advertising.

Google Consent Mode is initialized denied before vendor loading. Google Analytics
uses basic loading: the tag is loaded only after the corresponding permission,
with manual sanitized SPA page views, advertising consent denied, advertising
redaction enabled and personalization/signals disabled. No pre-consent event queue
or denied-state cookieless analytics pings are intentionally sent.

## Adsterra advertising

The footer names Adsterra before its one-click `Accept all` action. The optional
detailed Adsterra checkbox starts unchecked for an undecided visitor. The first-party
`hq_adsterra_consent_v1` record holds the decision, its date and the preference
version for up to 180 days. Reading old analytics settings never grants
advertising. The controls at `/privacy#advertising` also allow immediate
withdrawal. The site observes changes in other tabs, GPC, CMP changes and expiry.
Opening Privacy settings stops the slot and, if a direct provider tag has run, reloads the document with the controls reopened. Removing a tag alone does not dispose of its JavaScript runtime.

For a live request the bridge requires all of the following:

- An explicit unexpired Adsterra opt-in, with GPC off.
- A loaded Google CMP (ID 300), a settled TCF event and `gdprApplies === false`.
- A loaded GPP CMP with a ready signal, no visible consent dialog (hidden, disabled or no display layer), and exactly
  `applicableSections: [-1]`, the GPP no-applicable-section value.

Where TCF or a GPP section applies, keep Adsterra off. The Google publisher
measurement purposes and Consent Mode settings do not establish Adsterra vendor
consent. No verified vendor registration, required purposes or supported
mechanism for passing those signals to these tags was supplied. To extend
delivery, obtain these details from Adsterra and confirm the vendor/purposes in
the deployed CMP. A missing GPP API or callback never qualifies. The site does
not create or edit a TC or GPP string.

Preview illustrations make no advertising requests and show by default. An
explicit refusal or GPC hides them. Direct loading initializes at most one advertising code per document. Leaving its route or losing permission removes the slot and reloads the document to dispose of provider code, including a pending loader. Router history state is retained. Revocation cannot recall requests already sent, provider unload processing, third-party cookies or previous processing. Use the provider's own tools and browser controls for
data already received.

- [Google Privacy & messaging callbacks and TCF/GPP APIs](https://developers.google.com/funding-choices/fc-api-docs)
- [IAB GPP CMP API and applicableSections](https://github.com/InteractiveAdvertisingBureau/Global-Privacy-Platform/blob/main/Core/CMP%20API%20Specification.md)
- [Adsterra privacy policy](https://adsterra.com/privacy-policy/)

## Withdrawal and failures

Privacy settings is always available. Each game header has a 44 px control with
an accessible name, so it neither overlaps image credits nor reduces field height.
Opening it immediately disables optional measurement, aborts active counter
requests, drops pending views and clears only optional analytics storage and GA
cookies. Necessary auth/game data is preserved. Other tabs receive a privacy
reset and must revalidate before collecting again. Earlier server measurements
are not erased by a browser withdrawal.

TCF errors, invalid CMP data, a failed tag and a 12-second loading timeout remain
denied. Users may keep playing and retry the privacy controls. The legacy
`?analytics=off` instruction remains a denial; `?analytics=on` only opens choices.

Google's documented controlled messaging callback immediately calls
`message.proceed(false)` for automatic messages, both during ordinary browsing
and gameplay. `Manage Google privacy choices` in manually opened settings
explicitly permits the native flow. This does not manufacture TCF or GPP consent.
New European visitors keep optional measurement off unless they request and
complete that native flow; returning valid permission is still evaluated.

The site's controls live in normal document flow inside the footer, without a
modal, backdrop, scroll lock, focus trap or automatic focus/scroll change. Only
an explicit settings action or settings URL moves focus to them. CMP failure, delayed
callbacks and another tab's withdrawal do not open new notices. Settings requested
from a running game wait until it ends; optional measurement is already off during
the wait. No automatic Google message resumes over the result. Events observed
before consent or after withdrawal are not replayed.

The fresh `/privacy` document loads neither CMP nor GA. Public links use a full
document navigation, and an internal SPA transition from an initialized CMP
reloads that policy document. Its settings link opens the controls on the home
page, as required by Google's privacy-policy URL guidance.

## Verification boundaries

Isolated browser tests exercise the documented Google/TCF callback protocol and
observe actual tag attempts, storage and counter requests. They cover explicit
grant/denial, partial purposes, repeat visits, unknown enums, malformed updates,
withdrawal during an in-flight request, cross-tab reset, storage failure, GPC,
late messages during gameplay, policy exclusions and responsive keyboard access.
Existing analytics attribution, restored game and admin-counter tests now supply
explicit consent fixtures where measurement is part of the test.

Fixture success does not prove Google's real regional message delivery. Release
verification must separately record the actual CMP's UI/API and network results,
the deployed revision and the absence of advertising requests. Do not claim site
review approval or legal compliance from the presence of a CMP alone.

## Browser diagnostics

The explicit home URL `/?privacy=diagnostics` exposes a 20-second, local-only
diagnostic panel. It samples the existing bridge without adding provider API
calls: tag load state, callback readiness, allowlisted native TCF fields, bridge
state and the first failure category. CSP script violations retain origins only.
Copying is an explicit user action; the application does not upload the report.
TC strings, purpose maps, storage values, identifiers and URL parameters are
excluded. The diagnostic mode blocks GA and first-party counters even when a
previous valid consent grants them, without replacing that stored choice.

Automatic Google messages remain suppressed. The separate non-European
site choice is not opened automatically over the report; the normal Privacy
settings action still works. The policy document never becomes a diagnostic
page and retains its CMP/GA exclusion. Normal page/game behaviour and the
advertising script policy are unchanged. A diagnostic result is evidence of
the browser state, not a claim that regional delivery has been repaired.

Sources checked 8 November 2026:

- [Privacy & messaging JavaScript API](https://developers.google.com/funding-choices/fc-api-docs)
- [European message configuration](https://support.google.com/adsense/answer/10960768?hl=en)
- [Google CMP and TCF](https://support.google.com/adsense/answer/12226986?hl=en)
- [Privacy-policy URL requirements](https://support.google.com/adsense/answer/10961370?hl=en-GB)
- [US state messages and GPP](https://support.google.com/adsense/answer/10961479?hl=en)

## Paused AdSense check — publication authorized

The separate Worker path `/api/privacy/adsense-check` is prepared for an
owner-approved integration test. It is not a change to the normal CMP loader
and does not establish that European message delivery has been repaired.
On 9 November the owner authorized the isolated static SDK load and publication
of this document after checks. Confirm the actual Cloudflare release separately.

This document does not load the React application, auth, games, first-party
counters or GA. Google resources start only after its explicit Start button.
Before inserting the publisher's official `adsbygoogle.js` tag, it sets the
documented `pauseAdRequests=1`; the page never resets it, creates ad slots,
or pushes an ad request. The existing standalone privacy tag is included
for comparison with the current integration. Only readiness/native status,
message-gate counts and sanitized CSP origins/directives can be copied.

The official AdSense tag retains `crossorigin="anonymous"`. The standalone CMP
uses its ordinary classic-script loading, matching the site's existing loader;
it does not require an additional CORS response header. A cross-origin local
HTTP regression test covers that distinction. This fixes the diagnostic loader's
unnecessary CORS requirement, not a confirmed cause of regional message failure.

`pauseRequestedBeforeSdk` records the readable value before script insertion.
The native SDK replaces that queue with a write-only pause setter, so a null
`pauseControlReadback` is not evidence that requests resumed. The report labels
that setter explicitly. `sdkAdLikeElements` counts every matching element;
`declaredAdSlotElements` counts only elements declaring `data-ad-slot`. The SDK
can insert a hidden initialization element with no declared slot. Neither DOM
count is proof of delivered advertising; native network verification is separate.

Its separate response has no-store/noindex headers and a restrictive CSP:
static AdSense/CMP scripts are allowed, while fetch/beacon, remote frames,
remote images, workers and form submissions are blocked. These restrictions
may also prevent native consent UI from rendering. An absent window here
must not be treated as proof that unrestricted AdSense integration fails.
Pausing ad requests still loads Google scripts; it is not equivalent to
blocking the SDK. The owner's approval covers this diagnostic document only.
The normal site's `security-policy.json` and static headers remain unchanged.

Official references checked 9 November 2026:

- [European message deployment troubleshooting](https://support.google.com/adsense/answer/14660912?hl=en)
- [Pausing AdSense requests](https://support.google.com/adsense/answer/7670312?hl=en)
- [Script CORS attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin)
