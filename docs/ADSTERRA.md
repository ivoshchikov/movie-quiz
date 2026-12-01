# Adsterra placements

## Consent interface — 1 December 2026

The footer's `Accept all` action explicitly covers the named audience counters, Google Analytics and Adsterra in one click, storing each purpose separately. `Reject all` is equally direct. Optional `Customize` retains independent unchecked controls. Earlier analytics-only choices never grant Adsterra permission. The controls occupy normal footer space and do not cover content, lock scrolling, steal focus or show a second advertising prompt. Automatic Google messages are suppressed; its native choices are available only on an explicit settings request. All existing regional/CMP/GPP/GPC restrictions remain. See [consent management](CONSENT_MANAGEMENT.md).

## Limited production rollout — 1 December 2026

The owner requested real advertising on production while the Data Protection reply is pending. Release the existing direct-loading candidate with the two production **build** settings set to `live`, preserving every existing consent and regional gate. This is a limited rollout, not approval of unverified vendor consent handling in all regions. The source defaults remain off, and each placement remains independently switchable. Actual merge, build, deployment revision and observations are recorded in PR #99.

The owner has sent the question to legal@adsterra.com. The reply remains necessary before extending delivery to European TCF or applicable GPP traffic. No country-wide eligibility promise is made: the current bridge checks the CMP/GPP decisions, the separate provider opt-in and GPC. Unknown or absent signals continue to keep requests off.

Publisher support, in the reply supplied by the owner on 30 November, explicitly prohibited wrapping its advertising code in a publisher iframe. The earlier sandbox implementation has been removed. Its former `/api/ads/frame/display` and `/api/ads/frame/native` URLs return 404, including on the canonical production origin. No exception to that instruction is assumed.

## Where ads can appear

| Placement | Location | Build setting |
| --- | --- | --- |
| Display 300 × 250 | Beside the Classic result from 960 px, directly below its card on smaller screens | `VITE_ADSTERRA_DISPLAY_MODE` |
| Native | Once in an article, immediately after its second body paragraph | `VITE_ADSTERRA_NATIVE_MODE` |

Each setting accepts `off`, `mock` or `live`. Vite reads it at build time; changing it requires a rebuild and release through the existing Cloudflare workflow. Unset means off on the canonical production origin and mock on other hosts. Live is limited to `https://hard-quiz.com` and becomes mock elsewhere. Invalid values disable the format. Mock is a labelled local layout sample with no provider requests. Each format can be disabled independently.

## Direct loading and document lifecycle

The supplied script is appended directly to the placement in the top-level page, after advertising permission is ready. Display first sets the supplied `atOptions`; Native first creates the supplied `container-118dc0c5f92c45c50e59ea6cd105a6d7` element. The original keys, URLs and `data-cfasync="false"` remain. The application does not intercept `document.write`, rewrite the provider response, proxy it or create a publisher iframe. It does not change the provider's own creative iframe, including the supplied Display `format: 'iframe'`. There is no viewport/idle delay, automatic refresh or retry. One queued task prevents React StrictMode's initial probe from causing duplicate requests.

At most one advertising code is initialized per document. A second placement cannot start in that same document. Navigating away after initialization reloads the destination document. React Router's existing `history.state` is retained, including Play again's category and difficulty. No additional provider code is run just because of a rerender. This document boundary is necessary because removing a script tag does not remove the provider's event listeners, timers or globals.

Loss of permission removes the slot and reloads the current document to dispose of the provider runtime, including a script that is still downloading. If Privacy settings caused the change, the fresh document reopens those controls. Requests already sent and any provider unload processing cannot be recalled; this mechanism is not a provider consent/revocation API. Cookies set by third parties cannot be erased by this application.

Display reserves 300 × 250 without scaling, clipping or CSS changes to the creative. Native reserves a minimum height and expands with its own content; the application does not force its rows, columns or iframe dimensions. A script error collapses the slot. If no visible creative element appears, the slot collapses after 60 seconds without retrying. A visible provider frame may still contain no fill; its presence and the script's load event do not prove inventory or a counted impression.

The site's script CSP now permits only the two exact supplied Adsterra loader URLs in addition to the existing application/Google sources. No wildcard or `unsafe-eval` was added. Other provider script origins remain blocked until verified as necessary. This changes the main page's script allowlist; it does not itself start a request or establish complete compatibility with downstream creatives.

## Provider inspection and limits

On 30 November both exact supplied loader URLs returned JavaScript in a non-executing download. Each downloaded response was then exercised separately in an empty top-level fixture document with **all onward network requests blocked**. In the observed paths neither called `document.write` or replaced the page. Display created its own 300 × 250 iframe; Native found its expected container and attempted to request data. These observations support preparing direct loading. They do not guarantee every future loader version or every response path.

No creative inventory or impression endpoint was allowed through in this inspection. No ad was clicked. Successful fixture execution is not a claim of delivery, credited impressions, account approval or legal compliance. Do not commit downloaded vendor scripts, generated visitor identifiers or full tracking request URLs.

## Consent restrictions and release checks

Advertising still requires its own explicit, versioned provider preference, settled non-European Google CMP state, a ready GPP no-applicable-section signal and no Global Privacy Control opt-out. Old analytics preferences do not grant advertising. Unknown signals, European TCF applicability and applicable GPP sections keep delivery off. See [consent management](CONSENT_MANAGEMENT.md).

1. In **Adsterra → Websites → hard-quiz.com**, confirm the two existing placements are active. Do not create duplicate codes to hide one with CSS. Request the provider's responsive Native settings if the desired three desktop columns and one mobile column need account-side configuration.
2. Before extending the limited rollout to additional regional flows, obtain the supported consent mechanism for these exact tags. Support directed this question to **legal@adsterra.com**. Ask how consent and withdrawal are communicated, the relevant entities and partners, and vendor IDs only where applicable. A Google analytics choice is not evidence of Adsterra consent. Keep affected regions off until this is resolved.
3. Validate real downstream delivery in an authorized controlled check, including script CSP failures and supported interactions. The observed top-level fixture alone does not establish creative compatibility. Do not click the owner's advertisements or manufacture repeated views.
4. Keep the existing Google line in `/ads.txt`. Adsterra's publisher help does not require its own entry; add one only if the account or support supplies exact seller data.
5. The 1 December instruction authorizes this limited production release. Merge through the existing main/Cloudflare process, verify the source revision, exact loader CSP entries and consent-denied behavior on the published site, then use organic placement reports to verify actual fill and credited impressions. Do not equate an enabled build setting with a counted impression.

### Draft question for Adsterra Data Protection

Recipient: legal@adsterra.com. The owner confirmed sending the question; the text below is retained as a reference.

> Subject: Consent integration for Adsterra banners on hard-quiz.com
>
> Hello,
>
> Publisher support referred us to you. We are preparing direct top-level integration on hard-quiz.com for Display placement 765d9f8b9fbe57d4b01acd9ad1312507 and Native placement 118dc0c5f92c45c50e59ea6cd105a6d7. Advertising is not live yet.
>
> What consent mechanism do these exact tags support for EEA/UK/Swiss visitors? Do they read IAB TCF signals, accept explicit parameters, or rely on a different publisher opt-in procedure? Please provide the implementation instructions, required purposes and applicable vendor identifiers, if any.
>
> Please also identify the relevant Adsterra entity, partner/disclosure information for the publisher's privacy notice, and the supported way to communicate withdrawal and applicable US privacy opt-outs. We already have Google Privacy & messaging, but do not assume that its analytics consent authorizes Adsterra.
>
> Thank you.

## Verification

Use fixture Supabase endpoints and local provider stand-ins for automated tests. `npm run test:ad-loader` checks direct top-level loading, StrictMode, the exact configuration/container, natural Native height, document disposal, history state, withdrawal/settings reopening, failure without refresh/retry and no provider traffic in off/mock. The focused application suite includes `tests/adsterra-placements.spec.ts`, `tests/adsterra-consent.spec.ts` and `tests/consent.spec.ts`. Use `npm run test:cloudflare` and `npm run test:cloudflare:production` with freshly prepared matching artifacts for HTTP headers and retired endpoints.

Compare placement reports against matched traffic/device periods. Existing consented `quiz_start`/`quiz_end` events with `game_mode=normal` describe Classic; a later distinct run in the same analytics session is a replay proxy, not a Play again click event. Article views, `article_to_quiz_click` and the linked start's `cta_id` describe the blog path. Provider and consented analytics populations differ. See [analytics event definitions](ANALYTICS.md).

Provider references: [Installing banners and ads.txt](https://help-publishers.adsterra.com/en/articles/5210780-adding-ads-to-a-static-html-site), [sync and JSAsync alternatives](https://adsterra.com/blog/how-to-add-ads-to-wix-website-with-ad-codes/), [Native settings](https://adsterra.com/blog/turn-a-profit-with-native-banners/), [privacy policy](https://adsterra.com/privacy-policy-managed/). The Stack Overflow links supplied by support are examples, not specifications for our exact loader versions.
