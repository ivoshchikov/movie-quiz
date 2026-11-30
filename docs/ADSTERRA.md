# Adsterra placements

## Where ads can appear

| Placement | Location | Build setting |
| --- | --- | --- |
| Display 300 × 250 | Beside the Classic result on screens from 960 px, directly below its card on smaller screens | `VITE_ADSTERRA_DISPLAY_MODE` |
| Native | One per blog article, immediately after the second body paragraph | `VITE_ADSTERRA_NATIVE_MODE` |

Each setting accepts `off`, `mock` or `live`. Set one to `off` to disable it independently. Vite reads the values at build time. Rebuild and release through the existing Cloudflare workflow for a production setting to take effect. Unset means off on the canonical production origin and mock on other hosts. Explicit live is limited to `https://hard-quiz.com` and becomes mock elsewhere. Invalid values disable the format. A mock is a labelled layout sample with zero provider requests.

## Client and Worker

The result and article own the lifetime of their placement. Native is attached after the second rendered paragraph inside the article body, including paragraphs supplied by article components. It is remounted with the article and the insertion point is removed on unmount. A shorter article with one paragraph places it after that paragraph. Mounting reserves space and an intersection observer waits for the slot to approach the viewport. The Display creative is exactly 300 × 250 CSS pixels. The Classic result actions stay anchored when a placement appears or collapses. A reserved right-hand column holds Display on wide screens. Smaller screens stack it immediately under the result card. Native can report a rendered height. A loader error collapses the slot. A silent block or an empty loader response gets up to 60 seconds. An already rendered cross-origin iframe can conceal a no-fill response from the parent. Leaving the page or losing permission removes the frame. There is no automatic refresh or retry. The site cannot recall a completed request or erase a cookie created by another origin.

The main document keeps its existing HTTP script policy. The production Worker serves only two exact helper documents, `/api/ads/frame/display` and `/api/ads/frame/native`, and only at the canonical HTTPS origin. Each helper is non-indexable, uncacheable and sandboxed without same-origin access. A direct visit loads no advertising. A handshake between the owning app and that specific frame authorizes a single sandboxed creative document. Display's global options and its synchronous script live together there, allowing parser-time document writes inside the creative. The Native container exists before its asynchronous script runs. Both use the supplied URLs and placement keys. Both advertising scripts request low network priority. No provider preconnect, prefetch or site-wide script is included.

The creative policy in `frontend/security-policy.json` starts with `default-src 'none'`. The supplied loader host is the only external source currently permitted there. A creative served by another origin can consequently be blocked. Confirm the provider’s necessary origins by directive before widening that policy. The layout signal only controls reserved space. It cannot verify fill, billing or the count in the publisher dashboard.

## Permissions and account checks

Advertising has its own unselected, versioned provider preference in Privacy settings. Earlier analytics grants do not authorize ads. Live also requires a ready Google CMP decision outside TCF applicability, a ready GPP signal explicitly indicating no applicable section, and no Global Privacy Control opt-out. Unknown, European TCF and applicable GPP states keep ads off until a verified vendor and purpose mapping or supported publisher consent flow exists. A mock may appear on first preview to show placement, and an explicit rejection hides it. See [consent management](CONSENT_MANAGEMENT.md).

Before enabling either live setting:

1. In Adsterra **Websites → hard-quiz.com**, confirm both exact placements are active for this domain. Open **Native Banner → Get code** to configure the creative layout and colours. Request three items across on desktop and a single column on mobile. Verify whether this one placement supports both layouts at their respective widths. The site draws the outer label, rule and reserved space. The creative document uses a light canvas with dark default text in all site themes.
2. Confirm support for sandboxed operation and the required CSP origins. Check the provider’s consent instructions and onward vendors against the current Google CMP configuration. Ask for documentation if a compatible mapping is missing. The published tag URLs each returned HTTP 200 with an empty body in one non-executing inspection on 30 November 2026. This did not establish tag internals, display inventory or a counted impression.
3. Leave the existing Google line in `/ads.txt`. Adsterra’s publisher help says its advertisers do not require an entry. Add a record only if the account or support supplies exact seller data.
4. After owner approval, release through the existing Cloudflare process. Verify the public response headers and check organic network delivery and placement reports. Never click the site's own ads or manufacture repeated views for acceptance.

**Message for Adsterra publisher support**

> We are integrating two placements on hard-quiz.com, a React single-page quiz. Can Display placement 765d9f8b9fbe57d4b01acd9ad1312507 run once in a fresh parser-loaded sandboxed frame after a Classic game? Its parent cannot grant same-origin access. If the synchronous tag requires a different environment, please provide the official JSAsync tag and your supported SPA mount, dispose and no-fill handling.
>
> For Native placement 118dc0c5f92c45c50e59ea6cd105a6d7, please confirm support for the same sandbox, one mount per article, low network priority, and the dashboard settings for three columns on desktop and one on mobile. Please provide the required CSP origins by directive for both formats, a test placement or approved diagnostic that does not count impressions, and your supported consent mechanism including the legal vendor identity, GVL/Google ATP IDs where applicable, purposes and onward vendors, or the explicit publisher opt-in procedure.

Provider references: [Installing banners and ads.txt guidance](https://help-publishers.adsterra.com/en/articles/5210780-adding-ads-to-a-static-html-site), [sync vs JSAsync](https://adsterra.com/blog/how-to-add-ads-to-wix-website-with-ad-codes/), [Native layout options](https://adsterra.com/blog/turn-a-profit-with-native-banners/), [Adsterra privacy policy](https://adsterra.com/privacy-policy-managed/), [Google Additional Consent](https://support.google.com/adsense/answer/9681920?hl=en).

## Checking the change

Use only the fixture Supabase endpoint for browser and build tests. The existing build and CI instructions apply. The focused browser suite is `npx playwright test tests/adsterra-placements.spec.ts tests/adsterra-consent.spec.ts tests/consent.spec.ts`. Run `npm run test:ad-frame` for loader lifecycle coverage with local stand-ins and `npm run test:cloudflare` / `npm run test:cloudflare:production` on the corresponding prepared artifacts for HTTP headers. Account-side creative appearance, click-through behavior and credited impressions require separate publisher verification.

Compare Adsterra impressions and revenue by placement against comparable periods and device mixes. Use existing consented `quiz_start` and `quiz_end` events filtered to `game_mode=normal` for Classic. A subsequent distinct Classic run after an end in the same analytics session is a replay proxy. The site has no dedicated Play again click event. For the blog use article views, `article_to_quiz_click` and a linked start with the same `cta_id`. Provider impressions and consented analytics cover different populations. Record sample sizes and use longer matched intervals at low volume. See [analytics event definitions](ANALYTICS.md).
