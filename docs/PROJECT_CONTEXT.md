## Practice, sharing and Classic results — 18 December 2026

The home and category pages offer three practice questions each. This or That has three practice matchups on either board. Four existing guides offer a local reader round and the thriller guide calculates a time budget. These interactions stay on the page. Only the normal start controls enter live games. A result can be shared by the player across all four modes. The message includes a public entry link, never play credentials, private votes or the Daily answer.

Live availability and clock examples use the existing catalogues. The [published comparison](https://hard-quiz.com/how-to-play#quiz-statistics) uses a separate dated snapshot of 4,481 recorded answers. See [method and sources](seo/practice-sources.md). The four original article URLs, dates and artwork stay in place. The home guide list adds the Scrooge comparison. Release evidence belongs in the feature PR.

## Search recovery and playable examples — 15 December 2026

Classic on the home page shows a public example for the selected category. Each of the four category pages has the same sample as its home selection, including a [licensed TV example](seo/tv-series-sample.md). Changing category clears the sample answer. Only Play enters a timed game. Difficulty values still come from the live catalogue.

The rules page compares time limits, the task and guest access before the detailed rules. The home page links to six editorial guides in the initial response. A build check compares those titles and URLs to the post catalogue. Every article footer offers all four picture quizzes. The December cinema calendar, the thriller watchlist and the Whalefall explainer keep their original publication dates and URLs. The science fiction guide only changes a calendar link.

The [growth report](seo/growth-analytics.md) breaks out known AI referral sessions by landing page. It uses existing aggregates and excludes regular Google and Bing search from that breakdown. Search Console generative AI figures overlap web search. Keep both separate from named recommendations and from crawler visits. Track changes to impressions, visits and qualified games independently. The deployment check verifies HTTP publication only.

## Cloudflare Web Analytics — 5 December 2026

The owner requested configuring browser Web Analytics after reviewing edge HTTP statistics. Use Cloudflare's zone-level automatic injection for hard-quiz.com, with worldwide coverage (lite=false), rather than inserting a second beacon into React. The beacon has built-in SPA navigation measurement. Permit only its script origin, https://static.cloudflareinsights.com, in the existing script-src-elem policy; automatic collection uses /cdn-cgi/rum on the site's origin.

The privacy page distinguishes this cookie-free aggregate measurement from GA4 and the existing permission-based first-party counters. No GA4 consent grants, advertising permissions, identifiers or overlay flows change. Web Analytics visits and page views are not exact unique-human counts, and old edge traffic is not backfilled into browser reports. Runtime activation, deployed revision and receipt checks must be verified separately from these source changes.

## One-click privacy choices without content interruptions — 1 December 2026

The owner requires no more than one action to accept consent, with no additional notices obstructing content. Replace the automatic site modal with a compact choice in the normal footer flow. `Accept all` explicitly records permission for the named audience counters, Google Analytics and Adsterra in one action; `Reject all` declines them in one action. Independent, initially unchecked purposes remain available under optional `Customize`. Existing analytics records never imply Adsterra permission. Saved choices are not requested again until they expire or the visitor explicitly reopens settings.

Suppress automatic Google messages using its documented controlled-messaging callback. Native Google choices open only on an explicit request from settings. New European visitors therefore keep optional measurement off unless they request and complete that native flow; existing valid consent is still evaluated. This does not enable European advertising or relax CMP/GPP/GPC requirements. Loading failures and cross-tab withdrawals do not produce automatic notices or overlays. Requested settings wait until gameplay ends; no deferred automatic Google message appears on the result. The policy page remains CMP/GA-free. Release evidence belongs in the implementation PR.

## Limited Adsterra production rollout — 1 December 2026

The owner requested release while the provider Data Protection reply is pending. Enable both existing production build settings, retaining the current separate Adsterra opt-in, settled non-European CMP decision, explicit GPP no-applicable-section signal and GPC exclusion. Do not relax unknown/European/applicable GPP restrictions or promise a country list. This supersedes the earlier requirement to wait for the email before any rollout; the reply is still needed for extending regional handling. Source defaults stay off. Actual merge, published revision and verification belong in PR #99. See [Adsterra release details](ADSTERRA.md).

## Adsterra review candidate — 30 November 2026

One Display 300 × 250 placement is beside the Classic result from 960 px and below its card on smaller screens. One Native placement follows the second article paragraph. Both default to off on production; preview uses local samples. Publisher support prohibited a publisher iframe wrapper. The candidate now loads the exact tags directly, initializes at most one code per document, and uses a fresh document after navigation or loss of permission while retaining router state. Old advertising helper endpoints were removed. The site CSP allows only the two exact loader URLs. European and applicable GPP delivery remain off pending the provider consent flow. No production release, real creative fill, counted impression or legal compliance has been established. See [Adsterra placements and release checks](ADSTERRA.md).

## Original blog editorial approach — 21 November 2026

The owner made an original approach to selection and writing the first editorial priority. The Hard Quiz house voice notices a supported film detail, explains its consequence and helps the reader choose between actual alternatives. Each article needs its own organising question; a genre keyword or a target count is insufficient. The voice is an observant enthusiast with a clear position and occasional dry humour, with no fictional critic, personal-screening claim or invented biography.

The full thirteen-article archive has received substantive editorial revisions: selection arguments, comparative passages, concrete observations and useful reservations. Release guides remain previews based on announced information. The aspect-ratio article adds a directly observable frame walkthrough and crop arithmetic. Publication dates and stable URLs remain; substantive modifications are dated November 21. Older streaming checks keep their own dates, while fresh source checks are identified specifically.

Read [AUTHORIAL_STYLE.md](blog/AUTHORIAL_STYLE.md) for every future article or rewrite. The instruction is also scoped in `frontend/src/blog/AGENTS.md`. Per-article findings and factual-check limits are recorded in [the archive review](blog/editorial-review-2026-11-21.md). Validation and actual publication evidence belong in the implementation PR; these editorial improvements do not establish AdSense approval.

## Faster first load and Classic start — 13 November 2026

The guest Classic landing loads Daily, results, account forms and account menu code when those features are used. Starting Classic from its setup screen reuses the category and level already read from Supabase. Entry points that provide only IDs still resolve them through the catalog. The server sets the game rules and confirms the result. Classic and Time Attack update the timer bar with a transform so the browser can skip recalculating layout for each width change.

Five fresh Chromium loads per build on a 390×844 viewport used 150 ms network latency, 1.6 Mbit/s download, 4× CPU slowdown and identical simulated API responses. The baseline was main at `b2bd37e`. The optimized build moved Play readiness from 2.41 to 2.15 seconds and Play-to-answer readiness from 0.88 to 0.74 seconds. Initial JavaScript shrank from 184,497 to 151,922 bytes with gzip. During three seconds of active Classic play, the median browser layout count dropped from 30 to 5. These are controlled browser measurements. Field Core Web Vitals were unavailable.

Cloudflare now generates a one-year immutable cache rule for the build's content-hashed `/assets/` files. The production-profile integration tests cover that rule, document revalidation and the game, account and admin response policies. Daily includes its stylesheet in the initial document. Classic can resume deferred privacy messages while the result code is loading. Release evidence belongs in the pull request.

## Paused AdSense check — publication authorized

A separate, noindex/no-store Worker document at `/api/privacy/adsense-check`
is prepared for an explicit AdSense/CMP integration check. It loads no site
application or analytics. Its Start button sets `pauseAdRequests=1` before
loading Google's static SDK and CMP scripts; no slots or ad push/resume calls
are added. A separate restrictive CSP blocks other network channels. The
ordinary site's loader and ad-script policy are unchanged. These restrictions
may also block Google UI, so the check is not proof of normal EU delivery.
On 9 November the owner authorized an isolated live load of the two static
AdSense SDK files and publication of this separate document after checks.
Source, successful CI, Cloudflare publication and regional delivery remain
distinct verification steps. Ad serving is not authorized by this check.

The diagnostic's official AdSense tag uses anonymous CORS; its separate CMP tag
uses classic loading, as on the normal site. The latter must also work when the
script response has no CORS header, covered by an actual cross-origin local HTTP
test. This diagnostic correction does not establish regional message delivery.

## Privacy browser diagnostics — 9 November 2026

The explicit home URL `/?privacy=diagnostics` provides a local 20-second report
of the existing CMP bridge. It blocks optional measurement even with an earlier
grant, preserves that choice, and offers an explicit copy action. Only load/
readiness status, safe native TCF fields, failure categories and CSP origins
are included; no TC strings, identifiers, storage values or URL parameters.
Normal privacy controls remain available and the ad-script exclusion stays in
force. Regional delivery remains a separate verification gate; this diagnostic
does not establish that the European message is delivered.

## Consent before optional analytics — 8 November 2026

Stage 11 replaces the earlier opt-out model with prior permission for GA4 and
the separate visitor/page-view counters. Google Privacy & messaging supplies
TCF/Consent Mode choices; a confirmed non-European flow asks for independent
site-counter and GA opt-ins. Unknown, denied, failed and expired choices stay off.
Privacy settings stops measurement synchronously, aborts active counter requests,
clears optional identifiers and defers its full dialog until an active game ends.
The privacy-policy document loads neither CMP nor GA. Advertising remains off;
no ad SDK or placement is intentionally added, and the enforced script policy
blocks indirect advertising-script loads by providers. See
[Consent management](CONSENT_MANAGEMENT.md) for the mapping and test boundaries.
Source, CI, merge, live publication and regional Google delivery are separate
verification gates recorded in the owner report.

## AdSense ownership preparation — 8 November 2026

Stage 10 uses the signed-in existing publisher `pub-7817531684692124` and
existing `hard-quiz.com` site entry. The application shell now supplies the
passive account-verification meta tag to prerendered first-response HTML;
`/ads.txt` publishes the matching direct-seller record as plain text. No ad
loader, slots, CMP or advertising requests are introduced. Keep advertising off
during preparation. Account-specific onboarding, verification and settings
observations belong in the private owner report, with specific authorization
for any required account changes. Site ownership,
Google crawl/ads.txt recognition, review and HTTP publication are distinct gates.
See [AdSense preparation](ADSENSE_PREPARATION.md) for scope and verification.

## Retained recovery configuration — 8 November 2026

Owner-session acceptance and provider/account observations are maintained in the
private owner report. The repository keeps the existing recovery configuration.

`frontend/vercel.json` now disables automatic Git deployments for all branches.
Its existing routes remain as compatibility input for Cloudflare preparation
and recovery. The publication workflow accepts the trusted Cloudflare build or
manual main dispatch; its old Vercel deployment-status event/commit fallback is
removed. The script still requires the source SHA to be merged into main before
checking canonical production. No browser, analytics, auth or gameplay behavior
changes. Actual merge/release and no-new-Vercel-build evidence belongs in the PR
and roadmap. [Retirement snapshot](verification/vercel-retirement-2026-11-08.json).

Earlier sections below record the accepted migration stages before retirement.

## Cloudflare publication verifier compatibility — 8 November 2026

Task 7 found a post-build verification defect: the live Cloudflare manifest
contains preparation metadata absent from the generic source build. The exact
JSON comparison rejected the correct `1b17bb9` release before checking any page
(run 42484771017), despite the independent 29 HTTP checks passing.

The verifier now compares source identity/catalog exactly and separately checks
the Cloudflare extension: production profile, no fixture data and a valid
header fingerprint. A prepared expected build also requires the same fingerprint.
It continues to reject stale revisions, altered catalogs, staging and fixture
releases, and only records publication after the complete HTML/XML/image checks.
Deployment artifact guards remain unchanged. Regression coverage uses the real
HTTP verifier against isolated fixtures, including preservation of prior evidence
on failures. Live post-merge results are recorded in PR #77 and the roadmap.

Vercel and Cloudflare post-build events previously shared one cancelling
concurrency group: Vercel's later event cancelled the Cloudflare verification.
Group by event type so both can finish independently during the transition.
Keep the recovery deployment and genuine owner-login gate described below.

## Cloudflare production acceptance evidence — 8 November 2026

The historical task 7 source release in PR #76 passed all seven workflows and automatically published main
revision `1b17bb98f92ca676afdbc7b65da18e7de01e0180` through a push-event Workers
Build. The live production release passed 29 HTTP checks: all 22 public pages,
release manifest, sitemap, feed, robots and three crawler user-agent probes.
Metadata/JSON-LD match the source build. Those probes do not prove a real Google
crawl or AdSense approval.

Invocation diagnostics use query redaction, without custom application logging or
an external export destination. Query redaction does not mean that all other
request metadata is removed. Operational query results, measurement delivery and
provider-account observations are maintained in the private owner report; they
are distinct from the source contract and isolated browser tests.

Twelve alternating cold-browser loads compared Cloudflare and Vercel at the
same `1d92566` source under identical proxy/network/CPU conditions and fixture
APIs/images, with analytics opted out. Median LCP differed by +80 ms on desktop
and -56 ms on mobile; CLS matched. This limited lab comparison found no material
hosting regression. Proxy-dominated absolute timing, fixture data and three
loads per provider/viewport do not establish field Core Web Vitals or INP.

The anonymous OAuth preflight uses the existing callback and production-profile
return URL, stopping before provider sign-in. It does not establish owner-session
acceptance. Operational session checks are recorded privately. Keep a deliberate
recovery configuration while validating a hosting migration.

## Cloudflare production diagnostics configuration — 8 November 2026

Task 7 is in progress. PR #75 was merged after all seven checks passed; a
push-event Workers Build automatically published main revision
`1d92566de8410e7926cb194dbcb7457473fe2c24`. The production manifest, homepage,
article, sitemap and feed were read back from Cloudflare. No manual Deploy was
needed. This validates the connected main publication path independently of
source configuration alone.

Production configuration now enables persisted invocation logs at full sampling
and traces at 10%, with query strings redacted from request URLs. It keeps the
Free plan, existing Worker bindings, routing, runtime compatibility, app source
and all Supabase/authentication/analytics identities. Deployment and live-query
evidence are recorded in the PR and roadmap; preparing configuration alone does
not establish historical logs or a completed task 7.

Owner acceptance, diagnostic query results and account-dependent reporting
availability are tracked privately. Keep the retained recovery configuration and
distinguish deployment, analytics delivery and field performance evidence.

## Cloudflare production domain cutover — 8 November 2026

Roadmap task 6 is complete. The owner connected Cloudflare and authorized the
prepared switch. `hard-quiz.com` is now the enabled Custom Domain of production
Worker `hard-quiz`; www uses the proxied originless A and the enabled native 308
redirect, preserving path/query and HTTP upgrades. The Worker serves source
`ecd124edabfb955bae4922932a2d51ac54a92fd4`. Runtime/provider resource identifiers
and account inspection results are kept in the private owner report. Existing
Vercel recovery configuration is retained.

Seventeen selected HTTP checks from Cloudflare and 14 DNS checks at two resolvers
passed; TXT/nameservers are unchanged and DNSSEC validates. Public pages retain
their canonical/indexing, private/error routes retain exclusions, 404 and HSTS,
and assets/XML feeds work. Encoded query and legacy normalization checks passed.
Initial cached Vercel responses were retained as propagation observations rather
than hidden. Chrome rendered the homepage and article; visual www navigation
was blocked by a browser-service timeout and was verified over HTTP instead.

No production game attempts, Supabase/auth/schema, tracking identity or paid-plan
changes were made. Actual owner sign-in, analytics event delivery, performance,
ongoing publication and retirement of Vercel remain task 7, before ads.
[Runbook](CLOUDFLARE_DNS_CUTOVER.md) and
[sanitized evidence](verification/cloudflare-cutover-2026-11-08.json).

Earlier Cloudflare sections below record preparation before this executed switch.

## Cloudflare manual production build recovery — 8 November 2026

The owner created production Worker `hard-quiz`, selected main, root `/frontend`
and the intended production commands/variables. Its first manual build stopped
at `SEO build revision must be a full Git SHA` before deployment. The supplied
log establishes invalid revision metadata, not its exact value. The public
site still serves the verified Vercel release; the domain has not switched.

A focused follow-up resolves the full source revision from the checked-out Git
commit before automatic provider metadata. Explicit `SEO_BUILD_REVISION` stays
strict; source archives can use a complete provider SHA. No remote branch lookup,
short-hash padding or weakened deployment guard is introduced. Git reads trust
only the detected checkout path for that command, preserving shared-container
compatibility without global Git configuration changes. Regression tests
exercise real temporary repositories, archive behavior and the actual SEO
prerenderer. Publication/remote-build evidence is recorded in the fix PR and the
roadmap; preparation alone does not establish a successful Cloudflare deploy.

## Cloudflare production preparation — 8 November 2026

Roadmap task 6 is in progress. A separate `hard-quiz` production Worker config
uses `dist-production`; staging remains globally noindex on its own Worker.
Public production pages allow indexing, private/game/error exclusions remain,
and static plus Worker-generated responses preserve the current HSTS. Alternate
workers.dev/version URLs are disabled with a Host-specific noindex fallback.
The deploy commands reject wrong-profile, fixture, changed-header and
unidentified artifacts. No domain routes are declared, so the initial deploy
does not change DNS; the Custom Domain is attached after account preflight.

Production copies the existing public Supabase configuration and GA4 identity.
Supabase, game rules, authentication callback, Daily timezone and ads are unchanged.
The native redirect draft now covers HTTP apex as well as www, preserving path
and query with 308. Source/CI/merge evidence belongs in PR #73; owner Cloudflare
setup, private certificates/rules/routes inspection and the actual cutover are
still required. Vercel remains the public host until that switch is observed.
[Production setup](CLOUDFLARE_PRODUCTION.md) and
[DNS/recovery runbook](CLOUDFLARE_DNS_CUTOVER.md) distinguish those steps.

## Cloudflare DNS preparation — 8 November 2026

Roadmap task 5 preparation is complete. The owner's three-record zone export was
matched against 28 live queries from Google and Cloudflare DoH; root DNSSEC and
the www CNAME validate and the parent DS matches RDAP. Production remains on
Vercel at `88a840ca5ae703f99f3b9a5090bd0658428bfe4a`; the READY production
deployment and original A/CNAME are pinned for recovery. Twelve HTTP checks
confirm production, www/query-preserving 308, HTTPS upgrades, real 404 and the
separate noindex staging deployment.

The prepared task-6 plan uses a production Worker Custom Domain for the apex,
plus a proxied originless www record and a native 308 Single Redirect. The rule
JSON is a disabled draft, not deployed. Rollback restores only the changed web
records/binding/rule; it does not replace the zone or alter NS/DNSSEC. No live
settings were changed. The cloud dashboard still has a sign-in error, so private
rules/routes/certificate/quota checks are explicit task-6 gates, not completed
account checks. The original export is retained privately; live observations
cannot enumerate unknown newly added hostnames. Runbook and evidence:
[CLOUDFLARE_DNS_CUTOVER.md](CLOUDFLARE_DNS_CUTOVER.md). Next is task 6; its
production artifact must remove staging-only noindex before domain attachment.

## Cloudflare staging acceptance — 8 November 2026

Roadmap task 4 is complete. Automated frontend checks on the hosted Worker passed:
34 desktop/mobile functional cases and two JavaScript-disabled checks covering
all 22 public documents. Games use intercepted, in-memory API responses; a
deny-by-default context guard prevents synthetic API writes. Classic's reload
termination, Daily save/retry, Time Attack resume/deadline, This or That's ten
pairs, result privacy, rankings, profile and non-admin guards were checked.
Mobile screenshots were inspected. Eight local workerd groups, full lint,
application TypeScript and two existing Daily fixture regressions passed.

The owner confirmed real Google and email sign-in on the controlled staging
host on 8 November. The supplied Magic Link screenshot supports email receipt;
the assistant did not collect/open sign-in links. The exact dashboard allowlist
was not independently inspected. All seven CI workflows passed at code revision
`e078cbdf637e28dc0bbaf41c0d1ba1ac6ee4c81d`, including both full Node 22 browser
runs. A documentation-only follow-up records these results. Performance limits
and verification scope: [CLOUDFLARE_ACCEPTANCE.md](CLOUDFLARE_ACCEPTANCE.md).
Task 5 preparation is subsequently recorded above. Production remains
on Vercel and the staging PR remains a draft; DNS and ads have not switched.

## Cloudflare staging published — 8 November 2026

Roadmap task 3 is complete in `feat/cloudflare-staging`, based on main `88a840ca5ae703f99f3b9a5090bd0658428bfe4a`. Workers with Static Assets preserve prerendered HTML, 33 legacy HTML redirects, private-route headers and true root/blog 404s. Five social cards are generated during the existing postbuild; eight current WebP covers stay intact. Legacy OG endpoints serve prebuilt images. Known assets bypass the small Worker; only legacy API and error/missing paths need it.

This is a staging-only configuration, with noindex on all responses and no custom domain. Production remains on Vercel; DNS, Supabase and monetization settings are unchanged. The owner connected GitHub and selected the staging branch. A subsequent branch push automatically deployed to https://hard-quiz-staging.i-voschikov.workers.dev/. Workers Builds succeeded; the public release identity matched the pushed commit and Chrome loaded category/difficulty controls without starting a game. All seven implementation CI workflows passed on Node 22. The current verification revision is recorded in PR #73 and the roadmap. Hosted game/authentication/mobile acceptance was subsequently completed at task 4, recorded above. Setup, checks and the www redirect dependency before cutover: [CLOUDFLARE_DEPLOYMENT.md](CLOUDFLARE_DEPLOYMENT.md).

## Result photo privacy — 7 November 2026

Classic, Time Attack and Daily results display scores/outcomes with replay controls. They omit the former image-credit gallery. Migration `20261107202508_result_image_answer_privacy.sql` rejects guessing-mode credit requests for old clients as well, regardless of session ownership or completion. `GameImageCredits` accepts only public comparison portraits. Admin image sources and licence records are retained. Current credited images have public This or That counterparts, where names and attribution are already displayed. This shared-image mode permits cross-mode visual matching. Delivery evidence is recorded in the implementation PR.

## Classic v2 — единый банк на категорию

Classic делает снимок всех действующих корректных вопросов выбранной категории, независимо от метки сложности вопроса. Время на вопрос и стартовые жизни: Easy 45/5, Medium 30/3, Hard 20/1. Сервер выдаёт отдельный дедлайн каждому вопросу и принимает только один исход раунда. Вопросы, вес выбора и начисление очков одинаковы для трёх уровней.

Миграция `20261103090649_classic_category_bank.sql` маркирует новые сессии версией 2; начатые ранее сессии завершаются с прежними снимками и параметрами. Текущие рекорды хранятся в `classic_bests`, прежние остаются в `user_best`. Рейтинги и профиль открывают текущую версию по умолчанию; `rules=legacy` открывает архив. Доступ к личным рекордам ограничен владельцем, публичный рейтинг выдаёт ограниченный список и точное место аккаунта. Time Attack, Daily и This or That сохраняют свои контракты. Статус выкладки фиксируется в PR.

В Admin → Question bank сводка показывает количество записей и доступных в Classic вопросов по категориям. Игровой счётчик использует тот же вызов `count_questions(category_id, null)`, что и Classic. Время и жизни берутся из текущих настроек уровней. Поле **Difficulty tag** остаётся доступно в фильтрах, карточках вопросов и импорте.

## Traffic bot filtering — 2 November 2026

Owner requested bot filtering for the private visitor and page-view panels. Both first-party collection streams now skip known automation UAs and WebDriver in the browser; both existing ingestion RPCs independently reject known/blank HTTP UAs. Ordinary visits need no interaction. Public crawling and gameplay remain available, GA4 is unchanged. The panels label the result as bot-filtered estimates, since disguised bots cannot be ruled out.

Migration `20261102075258_filter_automated_traffic.sql` preserves RPC signatures, owner cleanup, private-table grants, aggregate guards and retention. Exclusion reasons support precise log-supported historical corrections; unclassified visits remain. Contract and limits: [ADMIN_VISITORS.md](ADMIN_VISITORS.md). Installed migration, correction totals, CI and actual publication are recorded separately in the implementation PR.

## UI-15 — фильтры Admin и приватное табло посетителей

Фильтры опубликованы отдельно через [PR #56](https://github.com/ivoshchikov/movie-quiz/pull/56), merge 1900a1280b3691492e4391fda9a82e3d7254ccc3; production Vercel success подтверждён. Общий native-select сохраняет picker/клавиатуру, использует отступы под SVG-шеврон и не обрезает значения на телефоне. Исправлена ширина Add questions на компьютере. Подробная проверка выпуска фиксируется в PR #56.

Табло Online now / Today / Last 7 days / Last 30 days реализовано в [PR #55](https://github.com/ivoshchikov/movie-quiz/pull/55). Серверная миграция `20261101174455_admin_visitor_stats.sql` установлена 1 ноября 2026; итоговая публикация клиента подтверждается отдельно в PR. Уникальность — по браузеру гостей/игроков, онлайн — видимая вкладка за две минуты, периоды — Chicago-даты, сбор — с момента выпуска. Закрытый агрегат проверяет Isildur через существующий is_admin, владелец исключается сервером. Контракт и ограничения — [ADMIN_VISITORS.md](ADMIN_VISITORS.md).

Прежний сбой подтверждения Supabase устранён после возобновления задачи: миграция выполнена через существующее подключение без изменения разрешений и новых ключей. Проверены RLS и закрытые таблицы, Isildur-only агрегат, ограничения публичного heartbeat и активная очистка через cron. Данные начинают собираться после публикации клиента; прежние посещения не восстанавливаются. Время последнего обновления явно содержит CST/CDT. Подтверждение CI, merge и Vercel фиксируется в PR #55.

## Блог: точечные обновления U01/U02 — 23 октября 2026

Владелец поручил применить две готовые правки из контент-плана этапа SEO №7. В `fix/blog-viewing-updates` календарь November 2026 получает подтверждённый Disney рейтинг PG для Hexed; раздел Whalefall о просмотре сообщает о текущем кинопрокате в США, билетных ссылках и PG-13 по странице 20th Century Studios. На странице студии нет даты подписочного стриминга. Обе официальные страницы проверены 23 октября 2026.

Исходные даты публикации (18 и 15 октября), адреса и остальные сведения сохранены; `modified` обеих статей — 23 октября. Примечания точно ограничивают повторную проверку рейтингом Hexed и просмотром Whalefall: полный календарь November и книжные источники заново не проверялись. Сборка, CI и фактическая публикация подтверждаются в PR; подготовленный код сам по себе не означает выпуск. Следующая задача блога — N01 (Movies Like Knives Out); новые статьи, полный пересмотр календаря и SEO №8 в эти две правки не входят.

## SEO: мобильная скорость и изображения — 23 октября 2026

Владелец пропустил этап 5 текущей SEO-очереди и поручил этап 6. В `feat/seo-mobile-images` подготовлены адаптивные WebP для 16 постеров August/September 2025 и существующего примера Classic/Time Attack. Общие компоненты используют `srcset`, размеры отображения и стабильные размеры изображений; тексты, даты статей и игровые данные сохраняются. Методика, исходные мобильные замеры, инвентарь и ограничения — [seo/mobile-performance-2026-10-23.md](seo/mobile-performance-2026-10-23.md). Подтверждения CI, публикации и сравнение после выпуска фиксируются в PR; подготовка кода сама по себе не подтверждает production. About/Contact/Editorial Policy остаются отложенными, не выполненными.

## SEO: главная и страницы режимов — 22 октября 2026

Этап 4 SEO-роадмапы реализуется в `feat/seo-game-landings` от main после PR #46. Подтверждения проверок, merge и production фиксируются отдельно в PR этого этапа.

Главная объясняет продукт заголовком Movie & Actor Quiz и короткой строкой об угадывании фильмов по кадрам, актёров по фото и бесплатном гостевом Classic. На прямых страницах Time Attack, This or That и Daily заголовки и описания называют содержание режима. `pageMetadata.json` содержит общие `heading`/`intro` для UI и HTML-пререндеринга, а также согласованные title/description для поисковых и социальных превью.

`GameModeLinks` даёт обычные ссылки на остальные страницы режимов, включая HTML до JavaScript. На Daily ссылка Daily rules ведёт к существующим правилам; дополнительные ссылки не выводятся во время попытки или неподтверждённого сохранения. Переключатель режимов, визуальные примеры, параметры выбора, условия входа, явный Start и действующие правила сохраняются.

## Выбор режимов и упрощение интерфейса — 20 октября 2026

Владелец выбрал вариант «Переключатель», утвердил сокращение повторяющихся текстов на остальных страницах и добавил визуальные примеры режимов. Реализация — ветка `feat/mode-switcher-ui`; результаты CI, merge и подтверждённого production-деплоя фиксируются в pull request этой ветки.

На `/` четыре равноправных режима: Classic, Time Attack, This or That и Daily. Переключатель — четыре позиции на компьютере, 2×2 на телефоне. Под ним только выбранные настройки и основной запуск. `mode`, Classic `category`/`difficulty`, Time Attack `attack-category`/`level` хранятся в URL и переживают Back/Forward и вход. Обычный квиз использует фактические время и жизни каталога; списки категорий сохраняют прежние проверки доступности. Прямые `/time-attack`, `/this-or-that`, `/daily`, игровые маршруты и старые якоря рейтингов сохранены.

Иллюстрации — небольшие статичные UI-примеры: публичный кадр с четырьмя условными ответами, кадр с общим таймером, два публичных портрета и закрытая карточка Daily. Они не содержат ключей правильных ответов, не загружают банк, не раскрывают сегодняшний Daily и не запускают попытки. При ошибке изображения остаётся спокойная графическая заглушка. Сводка Daily на главной вызывает только read-only `daily_status`; начало по-прежнему требует явного действия на `/daily`.

Навигация: Games / Rankings / Blog. `/leaderboard?mode=…` объединяет независимые представления Classic, Time Attack, Daily streaks и actor favourites (это рейтинг актёров, а не игроков). `/profile?mode=…` разделяет результаты по режимам; Classic-рекорды первыми, подробная статистика раскрывается отдельно, календарь Daily находится в Daily. Серверные правила, форматы рекордов, права Isildur и America/Chicago не меняются.

Избыточные вступления, инвентарные числа вроде «200 actors · 19,900 possible pairs», повторные подсказки во время игры и дублирующие действия убраны. Методики рейтингов, определения статистики, подробные правила и общие ограничения черновиков доступны в disclosures. Существенные ошибки, подтверждения сохранения, предупреждения о таймере, штрафы, неизменяемый публичный ник, пути файлов, сжатие и опасные административные действия сохраняются. Блог ведёт одной кнопкой Choose a game; атрибуция к следующему фактическому Classic/Daily/Time Attack сохраняется, переход к выбору не выдаётся за старт. HTML-пререндер, canonical, метаданные, RSS и sitemap согласованы с новым UI.

## This or That — первый выпуск

Реализация — [PR #41](https://github.com/ivoshchikov/movie-quiz/pull/41). Маршруты `/this-or-that` и `/this-or-that/play`, код `src/thisThat/`, четыре миграции `20261019200201`, `20261019202710`, `20261019203942`, `20261019204920`. Production-база и закрытая Edge-функция v3 проверены; фронтенд публикуется через GitHub → Vercel, подтверждение конкретного деплоя записывается в PR.

Игра использует 200 текущих актёров и 19 900 случайных пар; вопросы/очки/статистика обычной игры, Daily и Time Attack не меняются. Проверены 542 браузерных сценария, 83 SQL-контракта, 22 приватных проверки расчёта и миллион искусственных голосов в изолированной модели. Рейтинг не создаёт вымышленных мест до достаточного количества настоящих голосов. Полные правила и эксплуатация — [THIS_OR_THAT.md](THIS_OR_THAT.md).


## Главная и навигация

Обновление 20 октября 2026 заменило прежнюю компоновку Classic + Daily общим переключателем четырёх режимов; актуальное поведение описано в начале файла. Короткая ссылка на статью и доступ к результатам сохраняются.

| Область | Файл / маршрут |
|---|---|
| Главная, наличие вопросов и запуск | `frontend/src/components/StartScreen.tsx` / `/` |
| Каталог, порядок и подписи категорий | `frontend/src/hooks/useQuizCatalog.ts` |
| Выбор категории и сложности | `frontend/src/components/QuizFilters.tsx` |
| Навигация и меню аккаунта | `frontend/src/components/Layout.tsx` |
| Стили нового интерфейса | `frontend/src/homepage.css` |
| Публичный рейтинг | `frontend/src/pages/LeaderboardPage.tsx` / `/leaderboard` |
| Личные рекорды | `frontend/src/pages/ProfilePage.tsx` / `/profile` |
| Первоначальный выбор ника | `frontend/src/components/NicknameModal.tsx` |
| Маршруты и защита профиля | `frontend/src/App.tsx`, `frontend/src/PrivateRoute.tsx` |

Категории и сложности загружаются из базы. Главная скрывает категории без вопросов, но рейтинг и профиль сохраняют доступ к историческим результатам всех категорий. `Movie Stills` — подпись существующей категории `All movies`; ID не меняется. Из выбранного уровня отображаются фактические `time_limit_secs` и `lives`.

Состояния загрузки, ошибки и пустого набора предусмотрены. Проверка наличия вопросов блокирует запуск до успешного ответа. Запоздавшие ответы предыдущего выбора игнорируются. Ошибки можно повторно проверить кнопкой Try again.

Личный профиль использует существующий `user_best`. Рейтинг использует RPC `get_leaderboard`. Смена ника удалена решением UI-05; первоначальный выбор описан ниже. Гость направляется на вход с сохранением целевого `/profile`.

Часовой пояс Daily — `America/Chicago`. Обновление UI-03 описано ниже. Миграции и административные изменения базы не требуются.

## Обычная игра — /play

`GameScreen.tsx` отображает один компактный блок: категория/уровень/номер вопроса, целое изображение, таймер с подписью Time left, четыре ответа, результат выбора, Score/Lives и Elapsed. На `/play` Layout скрывает обычные навигацию, футер и автоматическое окно ника. Сам игровой экран содержит бренд и Exit quiz с подтверждением.

`src/game/useNormalGame.ts` управляет явными состояниями загрузки настроек, вопроса, картинки, готовности, проверки ответа, обратной связи, ошибок и завершения. Таймер стартует после картинки, использует абсолютный дедлайн и продолжает идти в другой вкладке. Ответ блокируется синхронно. После ошибки/таймаута правильный вариант не раскрывается. API-ошибка проверки повторяет уже выбранный ответ; жизни за сетевые ошибки не снимаются. Паузы — 900/1800 мс.

`get_question` получает `p_exclude_ids`; повтор или некорректные данные вызывают восстановимую ошибку. Исчерпание набора завершает игру с причиной `completed`; пустой начальный набор показывает выбор другой игры. Рабочая трёхпараметровая сигнатура проверена чтением API, серверные определения функций не менялись.

`src/game/resultStorage.ts` сохраняет точный итог до отправки, повторяет неудачные записи `upsert_user_best` для исходного пользователя и хранит последний результат гостя на устройстве. `pagehide` использует `keepalive`; перезагрузка/возврат в завершённую запись истории показывают результат, без продолжения сеанса. Сервер по-прежнему хранит личные рекорды, а не новую историю всех попыток. Очередь не переносит гостевые или чужие результаты в аккаунт. Для восстановления документа до `pagehide` в собственном sessionStorage поддерживается контрольный снимок.

`src/game/navigationGuard.ts` устанавливает проверку браузерного Back до обработчика BrowserRouter: отмена возвращает исходную запись истории, сохраняя игру и её таймер.

`src/game.css` учитывает `100dvh`, безопасные отступы и низкие экраны. Картинки любых пропорций используют `contain`, названия ответов переносятся без многоточия. В горизонтальном окне изображение и ответы располагаются рядом. Для очень низкого вертикального окна используются два столбца ответов.

## Результат игры — /result

`ResultScreen.tsx` и `src/result.css` реализуют компактную карточку в стиле главной: категория и сложность, причина завершения, крупный счёт, Quiz duration, личный рекорд вошедшего пользователя, Play again и Back to home. View leaderboard открывает `/leaderboard?category=<id>&difficulty=<id>`; рейтинг проверяет параметры по текущему каталогу и сохраняет их после перезагрузки. Ручная смена фильтров остаётся доступной.

`GameResult` сохраняет прежние счёт, время, настройки, владельца и причины `out-of-lives` / `completed` / `exit`. Новые необязательные поля содержат названия режима, время завершения и подтверждённые данные рекорда. Результаты предыдущего выпуска остаются читаемыми; подписи для них восстанавливаются из каталога.

До обычной отправки `upsert_user_best` считывается предыдущий рекорд, после успешной отправки — фактический серверный рекорд. Поздравление отображается только при подтверждённом первом или улучшенном рекорде этой свежей попытки. При равном счёте улучшение времени определяется по фактическому изменению серверного значения, без предположения о направлении сортировки. Ошибка чтения не блокирует отправку и не создаёт награду. Запрос `pagehide` с keepalive отправляется сразу, без ожидания сравнения.

UI различает Syncing, Synced with your account, локальную запись гостя и ошибку отправки с Retry. Гостевые результаты не отправляются в аккаунт и рейтинг; приглашение Log in сохраняет возврат на /result и объясняет пользу для следующих игр. Недоступное хранилище не выдаётся за успешную запись. Для аккаунта повторяется неизменный итог исходного пользователя; поздняя отправка старой попытки не заменяет последний результат и обновляет показ личного рекорда.

При загрузке авторизации результат не подменяется гостевым. Данные маршрута и устройства проверяются по владельцу и структуре. Повторный просмотр обозначается Last quiz result; при отсутствии данных показываются No result yet и Start a quiz, без фиктивных нулей. Локальная запись не является новой серверной историей всех попыток.

## Daily — /daily

Один центральный блок заменяет прежние вложенные панели. Для гостя — правила, Log in to play и возможность обычной гостевой игры. Игра Daily требует авторизации; возврат после входа ведёт на `/daily`. Персональный результат проверяется до запроса вопроса: уже сыгранный Daily показывает сохранённый итог без повторного `start_daily_session`.

`src/daily/useDailyGame.ts` управляет подготовкой, явным Start Daily / Continue Daily, загрузкой картинки, подтверждением начала, ответом, сохранением, подтверждённым результатом и восстановимыми ошибками. Картинка скрыта и ответы недоступны до подтверждения начала. Активный экран использует кнопки, `contain`, компактный Layout и клавиши 1–4 обычной игры; рейтинг и личная статистика появляются после ответа, а не отвлекают во время него.

Answer time — отдельное абсолютное время конкретного Daily, без лимита. Оно начинается после готовности картинки и `start_daily_session`, фиксируется при выборе и передаётся существующим `submit_daily_result` как `p_time`. `get_my_daily_result.time_spent` служит источником сохранённого времени. Правильный ответ продлевает серию дней, не таймер. Новый день US Central начинает новую попытку с нуля. Countdown вычисляет действительную следующую полночь, включая 23/25-часовые дни DST.

`src/daily/dailyStorage.ts` сохраняет начало, порядок вариантов и выбранный ответ отдельно по user ID / Chicago date. Незавершённую попытку можно продолжить на том же устройстве в тот же день; часы продолжают идти при переключении вкладки и закрытии страницы. Выход сам по себе не записывает ошибку. Back, Leave Daily и обновление/закрытие имеют подтверждение, когда браузер его поддерживает. Возврат на другом устройстве не обещает восстановления клиентского времени: API чтения серверного начала отсутствует.

Выбранный ответ блокируется синхронно до запросов. Сбой чтения статуса не считается разрешением на новую попытку; ошибка отправки/подтверждения оставляет исходный выбор, дату и время с Retry saving. Повтор сначала читает серверный результат, затем при необходимости повторяет неизменный RPC. Подтверждённое сохранение требуется для итогового статуса. Неподтверждённый ответ предыдущего дня остаётся привязан к исходной дате даже после полуночи и перезагрузки. Можно открыть сегодняшнее задание отдельно, не переносить старый ответ на него. Web Locks сериализуют старт и отправку между вкладками одного браузера там, где доступны; сервер остаётся источником подтверждённого результата.

Правильный ответ после ошибки не раскрывается. Итог остаётся на `/daily`, показывает правильность и сохранённое Answer time, обновляет серверную личную серию, позволяет перейти к обычной игре и открыть черновик Share on X без ответа. Сохраняются честные состояния отсутствующих метрик, ошибок, пустого задания, испорченных/чужих данных, запрета localStorage, смены аккаунта и запоздавших запросов. Недоступное хранилище не обещает восстановление после закрытия.

Your streak содержит Current / Best в днях и второстепенное число правильных Daily. Streak leaderboard по умолчанию свёрнут; внутри Active today / All-time best, 5/20 строк, собственная строка и Retry. Неверные/устаревшие ответы API не подменяют актуальную вкладку и пользователя. Подтверждённый результат получает клавиатурный фокус. Мобильные результаты допускают естественную прокрутку; активный вопрос проверен на девяти размерах, включая 320×480 и 568×320.

SQL, RLS, сигнатуры RPC и серверные правила Daily не менялись и без их определений не объявляются проверенными. Тестовые попытки используют изолированный API; рабочая одноразовая попытка пользователя не расходуется. `NicknameModal` дополнительно не превращает успешное сохранение ника в ошибку из-за запрета удаления локального кэша.

Проверки UI-03: 112 Chromium E2E, включая 42 новых сценария Daily и все прежние сценарии обычной игры, результата, главной, входа, профиля, рейтинга, админки и блога. ESLint — 0 ошибок / 0 предупреждений; TypeScript, production-сборка и `git diff --check` проходят. UI-04 `/leaderboard` остаётся следующим отдельным пунктом, остальные предложения не утверждаются этим выпуском.

## Публичный рейтинг — /leaderboard

UI-04 согласован 7 октября, реализован в `feat/leaderboard-screen` и опубликован в commit `aed9bcf4888970159f610c8b2e2bdffe5490549f` на https://hard-quiz.com/leaderboard. `LeaderboardPage.tsx`, `Leaderboard.tsx`, `leaderboard/useLeaderboard.ts` и `leaderboard.css` формируют компактную карточку с фильтрами, 10/20 строками, личным рекордом, Play this quiz и приглашением войти. Категории/сложность синхронизированы с query string; при неверных ID используются реальные варианты каталога, Back/Forward работают без локального рассогласования фильтров.

Рейтинг получает существующий get_leaderboard с одной дополнительной строкой к видимому лимиту. Доступность отдельно проверяется по точному count вопроса для категории + сложности. Нулевой банк не скрывает исторические результаты. Неизвестный count — ошибка с Retry; личный рекорд использует getPersonalBest и не блокирует публичные данные. Запросы имеют AbortSignal, 10-секундный таймаут и защиту от устаревших результатов. Общие wrappers каталога/count принимают необязательный сигнал; старые вызовы сохраняются, отсутствие метаданных count больше не выдаётся за пустой квиз.

Quiz duration — существующее best_time в секундах. Общее время игры считается от начала настроенного сеанса до завершения, включая загрузки/обратную связь/фон; итоговое elapsedSecs отправляется как upsert_user_best.p_time. Этот выпуск не меняет подсчёт или соревновательные правила. Таблица сохраняет серверный порядок, точное правило равенства не выводится без определения SQL.

Публичный production RPC проверен чтением 7 октября: nickname, best_score, best_time, updated_at; user_id отсутствует. Личная карточка достоверно привязана к аккаунту. Подпись You предусмотрена только для настоящего совпадающего user_id, не по никнейму. Точное место во всём списке, идентификация строк и проверка tie-break записаны в DECISIONS.md как GAME-DATA-01 и отложены владельцем до отдельного обсуждения логики. Это может потребовать расширения серверного чтения, без изменения схемы или механики; SQL/RLS сейчас не меняются.

Проверки UI-04: все 142 Chromium E2E на итоговом коде, включая 30 сценариев рейтинга. ESLint — 0 ошибок / 0 предупреждений; TypeScript, production-сборка и `git diff --check` проходят. Протестированы семь размеров экрана, URL / Back / Forward, клавиатура, таймауты и ошибки API, смена владельца и сохранение длительности игры. Из-за внутренней ошибки GitHub-коннектора при создании PR выпуск завершён обычным fast-forward обновлением main с проверкой предыдущего SHA. Оба GitHub Actions workflow для выпущенного commit успешны: CI `37656140053`, Playwright Tests `37656139886`. Vercel подтвердил успешное развёртывание, опубликованный интерфейс проверен в браузере; main, CI, Vercel и живая страница повторно сверены после восстановления работы. Документационное уточнение статуса не меняет код приложения. После рейтинга реализован UI-05 /profile, описанный ниже; следующий отдельный аудит — UI-06 /how-to-play.

## Личный профиль — /profile

UI-05 реализован в `feat/profile-screen` по 12 согласованным пунктам. Одна компактная карточка содержит подтверждённую идентификацию игрока, небольшой Daily и личные рекорды. Ник отображается целиком; email/user ID не выводятся. Смена ника удалена из меню и страницы.

`ProfilePage.tsx` / `profile.css` группируют все записи user_best по каталогу и сложности. Счёт выделен, best_time подписано Quiz duration, дата updated_at второстепенна; некорректная дата не выдумывается. Показано фактическое число записей. Отсутствие истории отличается от ошибки. Каталог не фильтрует пустые категории; неизвестные ID сохраняют историю с нейтральными названиями и без ошибочных переходов.

Play again использует существующее состояние маршрута /play и проверяет count точной пары категория/сложность. View leaderboard передаёт оба ID в URL. Исторический рекорд доступен и при нулевом банке, но запуск отключён. Непроверенная доступность имеет собственный Retry. Daily берёт get_daily_user_streak, показывает Current / Best streak, обновляется при смене Chicago date и возвращении во вкладку; просмотр не запускает Daily.

`hooks/useReadRequest.ts` предоставляет отменяемые запросы с таймаутом 10 секунд, ключом владельца и сохранением подтверждённых данных при повторной загрузке. Рекорды, каталог, аккаунт, Daily и доступность независимы. Refresh results повторяет все чтения; ошибки не подменяются пустыми списками или нулями. RESULT_UPDATED с saveStatus=saved обновляет только профиль исходного аккаунта, включая реальную отложенную запись обычной игры.

Layout отличает успешное чтение пустого профиля от ошибки; сбой не открывает выбор имени. Daily при сбое проверки аккаунта предлагает Retry profile и не разрешает начало попытки. Имя и Admin в меню привязаны к текущему user ID, поздние ответы прежнего аккаунта игнорируются.

`NicknameForm.tsx` объединяет первоначальную настройку и окно в английскую форму с постоянной подписью. chooseInitialNickname повторно читает профиль и не меняет заполненный ник. Отсутствующая строка создаётся INSERT; существующая пустая — PATCH только nickname с условием is null, без перезаписи аватара. Конкурентный первый выбор подтверждается чтением. Чтение/занятость/запись должны завершиться успешно; отмена и таймаут защищают от зависания, сохранение блокирует повторный submit и закрытие окна. NicknameModal используется только для первоначального выбора.

Клиентские записи и интерфейс исключают штатную смену ника. Серверная неизменяемость требует актуальных SQL/RLS и административного доступа; она записана отдельно как GAME-DATA-02. SQL, зависимости и игровые правила этим выпуском не менялись. UI-08 сохраняет отдельный аудит оставшейся первоначальной настройки, включая возвращение к исходному сценарию.

Проверки UI-05: все 188 Chromium E2E проходят, включая 46 новых сценариев профиля. Проверены семь размеров экрана, клавиатура, сохранение истории, независимые ошибки и Retry, таймауты и поздние ответы, переключение/выход аккаунтов, первоначальный ник и конкурентная запись, Chicago midnight и реальная отложенная отправка обычного результата. ESLint — 0 ошибок / 0 предупреждений; TypeScript, production-сборка с SEO и git diff --check проходят. Тесты используют изолированный API и не записывают результаты в production.

## SEO и проверки

Canonical, RSS, Organization JSON-LD и социальные метаданные сохраняются. Публичный `/leaderboard` включён в генератор sitemap; приватный `/profile` имеет noindex и не входит в sitemap.

Для UI-02 проходят 70 Chromium E2E, включая 25 проверок результата, 5 размеров экрана результата и прежние сценарии игры, авторизации, Daily, профиля, админки и блога. Проверены ошибки синхронизации и чтения рекорда, повторная отправка, отсутствие/повреждение результата, смена аккаунта, отказ доступа к хранилищу, клавиатурный повторный запуск и запоздавшая отправка старого результата. ESLint — 0 ошибок / 0 предупреждений; typecheck и production-сборка проходят. Тесты используют изолированный API, без записи тестовых рекордов в production.

Команды в `frontend/`:

```sh
npm ci
npm run build
npx tsc --noEmit -p tsconfig.app.json
npm run typecheck
npm run lint
npm run test:e2e
```

Playwright перехватывает запросы Supabase и использует тестовые ответы. Локальный сервер тестов всегда запускается с изолированным тестовым URL и placeholder, даже если CI передал production secrets: keepalive после закрытия страницы не должен попасть в рабочую базу. Существующий сервер не переиспользуется. Production по-прежнему получает настройки из Vercel.

`tests/game-screen.spec.ts` проверяет задержки изображения, единственный ответ/клавиши, неправильный ответ/таймаут без раскрытия, абсолютный дедлайн при фоне, сетевые ошибки и повторение, последний шанс, прохождение банка, подтверждение выхода, закрытие вкладки, перезагрузку, неизменность повторно отправленного итога и изоляцию аккаунтов. Геометрия проверяется на десяти размерах, включая 320×480, 320×568, 568×320 и 844×390, с длинным названием и разными пропорциями картинки. Ошибки и обратная связь дополнительно проверяются на тесных экранах.

`npm run lint` использует `--max-warnings=0` и проверяет весь актуальный код, включая Edge API и тесты. Архив `exports/`, сгенерированные `.cache/`, сборка `dist/` и отчёты тестов исключены. `npm run typecheck` проверяет приложение и конфигурацию Vite. Workflow CI запускает обе проверки, production-сборку и E2E.

`src/AuthProvider.tsx` содержит только провайдер-компонент; `src/AuthContext.ts` содержит общий контекст, типы и `useAuth`. Пути импортов `useAuth` у потребителей сохраняются. Аналогично `GalleryCollector.tsx` содержит провайдер, `galleryContext.ts` — контекст и регистрацию постеров. Галерея получает ключ статьи, чтобы автоматическая обложка не использовала изображения предыдущей публикации.

`src/api.ts` описывает используемые клиентом поля профилей, серий Daily и истории администратора. Возвращаемые данные неиспользуемых RPC с непроверенной структурой остаются `unknown`. Это клиентская типизация, не подтверждение серверных определений или новая валидация SQL.

GA-команды и параметры типизированы в `src/analytics/ga.ts`. Единственное исключение `prefer-rest-params` сохраняет официальный `dataLayer.push(arguments)` и не отключает правило в остальных файлах. Браузерный тест проверяет форму очереди и события начала, ответа и завершения игры.

`tests/site-regression.spec.ts` дополнительно проверяет email/Google redirects на локальном API, локальный выход и защиту профиля, создание ника, Daily и его серии, историю/поиск админки, автоматическую галерею между статьями и загрузку публичных маршрутов без JS-исключений. Тестовый GA ID изолирован; запросы Google tag заглушены.

Архивные `frontend/exports/` и сборочные `backend/static/` не являются целевыми исходниками этого изменения.

## Инструкция — /how-to-play

UI-06 согласован и реализован 8 октября 2026 года в `feat/how-to-play-screen`. Локальные проверки завершены; публикация подтверждается отдельно состоянием PR/Vercel и действующим сайтом.

`HowToPlay.tsx` и `how-to-play.css` формируют центральную карточку, три шага, основные правила, живую таблицу сложности, отдельное объяснение Time left / Quiz duration, завершения партии, гостевых результатов и Daily. Числа и названия читаются через getDifficultyLevels, без статических настроек и новых RPC. useReadRequest ограничивает чтение 10 секундами; неправильные и пустые данные отличаются от ошибки, правила и действия не зависят от успешности запроса. Нормальная игра и Daily остаются существующими.

`public/how-to-play-game.png` — настоящий снимок текущего GameScreen с изолированным примером и собственной `tests/assets/how-to-play-scene.svg`. Снимок раскрывается по желанию; подпись поясняет иллюстративные данные. Обновление не требует действий владельца или записи в БД. Для регенерации из frontend/:
`HQ_CAPTURE_DEMO=1 npx playwright test tests/how-to-play.spec.ts -g 'capture the current game demonstration' --workers=1`.
Тестовый сервер использует только fixture origin, выбор и сохранение результата не выполняются.

`src/howToPlayMetadata.json` — общий источник метаданных React и сборки. В postbuild generate-seo.cjs создаёт отдельный how-to-play.html; точный маршрут Vercel отдаёт его для /how-to-play, а прямой технический .html возвращает 301 на публичный адрес. Title/description/canonical/OG/Twitter доступны в HTML до JS; приложение и правила продолжают загружаться штатно. data-rh связывает базовые теги index.html с Helmet, исключая повторные description/OG/Twitter/robots после запуска и навигации. Базовый index, follow в App переопределяется страницами с noindex. Существующие RSS, Organization JSON-LD и остальные маршруты сохраняются.

Проверки: 212 Chromium E2E, включая 24 новых сценария инструкции; ESLint без ошибок/предупреждений, TypeScript, сборка с SEO и git diff --check. Проверены семь размеров, клавиатура, длинные имена, loading/error/empty/malformed/timeout/retry, API-параметры, отсутствие автоматического начала игр, метаданные при прямом открытии/SPA-навигации и общий набор прежних сценариев. Сгенерированный HTML и маршруты проверены отдельно. Дальше — UI-07 /login и окно входа.

По просьбе владельца добавлен отдельный SEO-01: полный аудит и улучшение SEO всего сайта. Его статус — в плане, до отдельного анализа; UI-06 закрывает только текущую страницу и необходимое владение общими метатегами.

## Вход — /login и окно входа

UI-07 согласован владельцем полностью вместе с тестированием и production-публикацией. Общий `LoginForm.tsx` используется страницей и Headless UI Dialog; `login.css` задаёт центральную карточку шириной до 440 px в стиле остальных страниц. Google и email доступны в обоих местах. Объяснены сохранение личных рекордов, Daily, вход без пароля и обычная гостевая игра; гостевой итог не переносится в аккаунт после входа.

`AuthProvider` проверяет возвращаемые `.error` Supabase OAuth/OTP/сессии. Запрос ограничен 10 секундами, блокирует повторное действие и другой способ входа; поздний ответ не меняет закрытую форму и не отправляет пользователя в Google. API-подтверждение письма показывает Check your email, адрес, Spam/Junk, ручной Resend link и Use another email. Минимальная пауза 60 секунд сохраняется в памяти при закрытии/открытии формы и повторном вводе того же адреса. Таймаут/сетевой сбой не объявляются подтверждённой отправкой или неотправкой: предлагается сначала проверить почту. Отправленное письмо не означает подтверждённую сессию. `src/auth/fetch.ts` ограничивает реальный auth fetch и чтение тела 10 секундами, учитывает внешний AbortSignal и отменяет зависшие запросы при ошибке/Retry. Это позволяет SDK завершить memoized initialize/refresh и повторить восстановление после возврата сети, сохраняя действующий refresh token; обычные REST/RPC/storage запросы проходят без изменений. Ответы без тела, включая logout 204, поддерживаются.

`src/auth/redirect.ts` разрешает возврат только на известные пассивные внутренние страницы, сохраняя фильтры и обычные якоря. /play, цепочка /login, /setup-profile, неизвестные и внешние адреса заменяются главной. redirect в URL переживает reload, OAuth/OTP получают полный адрес назначения. Дополнительная запись `hq_auth_return_v1` имеет срок один час и одноразовое потребление; отказ storage не блокирует прямой callback. Старая `postLoginRedirectPath` не используется. Прямой callback побеждает сохранённую запись другой попытки; восстановление существующей сессии и повторный SIGNED_IN того же игрока не считаются новым входом. Токены/коды/ошибки удаляются из адреса возврата, canonical и аналитики.

Ошибка восстановления сессии отличается от подтверждённого гостя: доступны Retry sign-in check, защищённые/игровые потребители остаются закрыты до проверки. Истёкшее/использованное письмо, отмена Google и прочие ошибки callback получают понятные сообщения без сырых сведений провайдера. Подтверждённый вход закрывает окно; /login с существующим аккаунтом возвращает на целевую страницу. Первая настройка ника возвращает к безопасному исходному сценарию; право менять уже выбранный ник не добавлено. Daily и обычная игра после входа автоматически не запускаются.

Постоянная подпись Email, email-клавиатура/autocomplete, отправка Enter, inline alert/status, фокус на подтверждении, Escape/Cancel и возврат фокуса Dialog. Окно допускает вертикальную прокрутку при малой высоте и экранной клавиатуре. `src/loginMetadata.json` используется React и postbuild для `dist/login.html`: title/description/canonical/OG/Twitter и noindex, nofollow доступны до JS. Vercel сохраняет /login, технический .html перенаправляет на публичный путь; /login отсутствует в sitemap.

Проверки итогового кода: 264 Chromium E2E, включая 52 новых сценариев входа, ESLint 0 ошибок/0 предупреждений, TypeScript, production-сборка с SEO и git diff --check. Проверены семь размеров, длинный email, клавиатура/фокус, оба варианта формы, реальные возвращаемые ошибки SDK на изолированных ответах, rate limits, таймауты/поздние ответы, cooldown, callback, безопасный возврат и существующая/новая сессия. Остальной набор проверяет игру, результаты, Daily, рейтинг, профиль, инструкции, блог и админку. Статус удалённого CI/Vercel и live-страницы подтверждается отдельно после публикации.

Публичный endpoint конфигурации Supabase подтвердил включённые Google/email, разрешённое создание аккаунтов и обязательное подтверждение email. SMTP, шаблон/фактическая доставка письма, полный redirect allowlist и реальный вход в Google не доступны из этой публичной проверки и не объявляются проверенными. E2E используют изолированный fixture origin: реальные письма, результаты и попытки Daily не создаются. SQL, RLS, RPC и зависимости не меняются; GAME-DATA-01/02 и оставшийся UI-08 сохраняются в плане.


## UI-08 — первоначальный выбор ника

Дата поручения: 2026-10-08. Владелец согласовал все 12 предложений, тестирование и публикацию. Реализовано в `feat/nickname-onboarding`; статус CI/merge/Vercel фиксируется отдельно при выпуске.

Страница и окно используют общую компактную карточку 440 px в стиле /login. Окно получает тему в портале, имеет прокрутку и безопасные отступы, включая низкие экраны и открытую клавиатуру. Публичный неизменяемый ник объяснён до записи; подпись постоянная, поле 16 px, пример, счётчик, явные ошибки длины и точный trimmed preview. Сохраняется действующее правило клиента 3–20; новые ограничения на набор символов не вводятся. Серверные SQL/RLS не получены и не заменяются предположениями.

Занятость проверяется после 400 ms без ввода, без записи. Для ilike сохраняется экранирование буквальных %, _ и обратного слеша. Ошибка/таймаут не означают доступность; доступны Retry check и повторная проверка при сохранении. Старый ответ не меняет статус нового текста. Основное действие — Save and continue; destination и фильтры сохраняются в безопасном URL, игры и Daily автоматически не стартуют.

Профиль страницы, окна и шапки читает один общий источник. Подтверждённый ник сразу принимается в состояние профиля; более старый ответ чтения не может его отменить. Ошибка сессии имеет Retry sign-in check; ошибка профиля — Retry profile, без формы создания. Гость получает объяснение, вход и переход к обычному квизу. Явное намерение выбрать ник переносится в пассивном callback URL через choose_nickname=1 и потребляется после подтверждения аккаунта, включая новую вкладку письма. Параметр удаляется из страницы, canonical и page_view. /login, /setup-profile, /play и внешние адреса не добавлены в список допустимого возврата.

Запись по-прежнему выполняет INSERT отсутствующего профиля либо PATCH только nickname с условием is null, сохраняя avatar_url. Уже заполненный или конкурентно выбранный ник не заменяется. При другом подтверждённом имени показывается фактический ник и объяснение. Отдельны ошибки проверки профиля, занятости, доступности и неподтверждённой записи. После потери ответа/таймаута записи сначала выполняется ограниченное чтение; успешная запись не повторяется. При неизвестном состоянии предлагается только Check saved nickname, пока чтение не подтвердит дальнейшее действие. Повторный submit и закрытие во время запроса блокируются; выход/смена аккаунта отменяют клиентскую работу и исключают чужие поздние ответы.

Choose later закрывает окно или возвращает на исходную страницу. Автоматическое предложение — один раз за сессию для аккаунта на /, /daily или /profile; чтение блога/правил не прерывается. Вернуться можно через меню Choose nickname, профиль и Daily; после сохранения пункт выбора исчезает. Черновик хранится в sessionStorage отдельно для user ID, с резервом в памяти при отказе storage; старый pre_nickname не используется как неподтверждённое имя другого аккаунта. Подтверждённое сохранение очищает черновик. Ник не становится изменяемым.

Метаданные берутся из profileSetupMetadata.json. Postbuild создаёт setup-profile.html с собственными title/description/canonical/OG/Twitter и noindex до JS; Vercel отдаёт его на /setup-profile и возвращает 301 для технического .html. Страница отсутствует в sitemap. Предусмотрены фокус поля/ошибки, связанные подсказки, статусы, Tab/Enter/Escape, возврат фокуса и стабильное место ошибки, чтобы blur не сдвигал кнопку под курсором.

Локальные проверки итогового кода: 323 Chromium E2E, включая 59 новых UI-08; ESLint — 0 ошибок/0 предупреждений, TypeScript, production-сборка с SEO и git diff --check. Семь размеров для страницы и окна (1440×900, 1024×768, 768×1024, 390×844, 320×568, 844×390, 320×290), визуальные снимки, клавиатура/фокус, trim/Unicode/буквальные wildcard, длина, stale availability/таймаут/Retry, guest/login/reload/new tab, сохранение URL, изоляция черновиков и аккаунтов, конкурентный первый ник, уникальный конфликт, двойной submit, потерянный/поздний ответ, post-write confirmation и выход. Остальная регрессия проверяет игру, результат, Daily, рейтинг, профиль, вход, правила, блог и админку. Тестовый API изолирован; настоящие письма, рабочие никнеймы, рекорды и попытки Daily не создавались.

Серверная неизменяемость и проверка атомарной уникальности требуют актуальных определений SQL/RLS и остаются GAME-DATA-02. UI-08 не меняет схему, RPC, зависимости, правила игры или America/Chicago. Следующее обсуждение — UI-09 /blog.

## UI-09 — список статей /blog

Дата поручения: 2026-10-09, Asia/Nicosia. Владелец согласовал все 12 предложений, тестирование и публикацию. Реализовано в `feat/blog-index`; статус CI/merge/Vercel фиксируется при выпуске в PR и общем плане.

Компактная страница использует ширину, графитовые поверхности и фиолетовые акценты общего интерфейса. Описание — Movie guides and stories behind the screen, без обещаний регулярных новинок и отсутствующих квизов. Карточка показывает одну основную тему, полный заголовок, короткий excerpt и закреплённые снизу дату и приблизительное время чтения. Вся карточка — одна нативная ссылка с понятным именем, фокусом и открытием в новой вкладке.

В списке вместо 16 фоновых изображений используются три обложки с зарезервированным соотношением 16:9, lazy/async для последующих карточек и конечной цепочкой запасных изображений. Отсутствующие cover.webp подборок заменены существующими постерами; реальные GET трёх обложек и общего OG-изображения вернули HTTP 200 image/webp. Тела статей и автоматическая регистрация галерей сохраняются для отдельного UI-10.

Фильтры показывают только непустые темы: All 3, Movie guides 2, Explainers 1. Канонические теги не переименованы. Выбранная тема хранится в ?topic=streaming / explainers, работает после reload и Back/Forward. Возврат из статьи и связанных материалов сохраняет тему через проверенный history state; прямые ссылки на статьи возвращаются к /blog. Неизвестная тема безопасно показывает весь список. Прямая ссылка ?topic=quizzes объясняет отсутствие статей и предлагает Show all articles. Поиск и пагинация при трёх статьях не добавляются.

Только подборки имеют явную пометку 2025 archive; evergreen-разбор не становится архивным по возрасту. Общий формат календарной даты — Sep 1, 2025, фиксированный en-US/UTC без сдвига в другом часовом поясе, в списке и на статье. Postbuild проверяет уникальные читаемые slugs, реальные YYYY-MM-DD, наличие канонической темы, положительное целое readingMinutes, archiveYear и HTTPS-адреса изображений. Некорректные даты на клиенте имеют спокойный fallback и не ломают JSON-LD.

После списка расположен один блок действий: Play a movie quiz ведёт к выбору на /, Daily Challenge — на /daily; игровые RPC автоматически не запускаются. Кнопки фильтров и действия имеют минимум 44 px, активная тема озвучивается aria-pressed, количество — polite status. Проверены клавиатура, видимый фокус, крупный текст и reduced motion, пять размеров экрана от 320×568 до 1440×900, визуальные снимки desktop/390/320 px.

Метаданные берутся из src/blogMetadata.json. Postbuild создаёт blog.html с собственными title/description/canonical/OG/Twitter, CollectionPage + ItemList трёх статей и теми же карточками/нативными ссылками уже в первом HTML. Vercel выделяет /blog и /blog/ этому файлу, технический /blog.html перенаправляется 301 на /blog. Фильтры имеют один canonical /blog и полную коллекцию в JSON-LD. RSS-описание согласовано с текущим содержимым, адреса статей и sitemap сохраняются.

Проверки итогового кода: 351 Chromium E2E, включая 28 новых UI-09; lint — 0 ошибок/0 предупреждений, оба TypeScript-проекта, production/SEO build и git diff --check. Новые сценарии проверяют URL/reload/history/возврат, новую вкладку, пустую и неизвестную тему, отказ/исчерпание обложек, английские даты в трёх часовых поясах, валидацию, JSON-LD, отсутствие автоматического старта и адаптивность. API в тестах изолирован от production; реальные аккаунты, рекорды и попытки Daily не создаются.

SQL/RLS, RPC, зависимости, правила игры и America/Chicago не менялись. Следующий пункт — UI-10; SEO-01 и GAME-DATA-01/02 сохраняются отдельно.


## UI-10 — шаблон и три статьи

Владелец согласовал все 14 предложений, реализацию, тестирование и production-публикацию. Адреса трёх статей и исходные даты 2025 года сохранены. Существенная редакционная правка отмечена отдельно как Updated Oct 9, 2026; списки сортируются по дате публикации. Обновление /blog выпущено ранее через PR #16.

Шаблон использует центральную ширину 760 px, графитовый фон и фиолетовый акцент. В заголовке одна основная тема, публикация, рассчитанное приблизительное время чтения и дата редакционной правки; дополнительные теги перенесены вниз и переносятся по строкам. Время чтения рассчитывается по доступному тексту React-дерева при 200 словах/минуту и одинаково показывается в списке и статье. Декоративный коллаж перед текстом удалён; иллюстрации находятся рядом с объяснением.

Оглавление построено на нативных якорях. Разделы имеют стабильные ID, прямые ссылки, видимый фокус и корректное положение после reload/Back/Forward. Безопасный возврат к выбранной теме /blog сохранён, в том числе через связанные материалы. Подборки предлагают только действительно связанные статьи по общим тегам; evergreen-разбор показывает честный More articles, когда тематического совпадения нет. Choose a quiz ведёт к выбору на главной, Try Daily — на /daily; гостевой доступ и необходимость аккаунта для Daily пояснены без автоматического старта.

Августовская и сентябрьская подборки названы August 2025 Movie Releases: 7 Picks (US) и September 2025 Movie Releases: 9 Picks (US). Внутри есть пометка архива, исторические US theatrical dates и компактная таблица Movie / US release / Genre с переходами к каждому фильму. Раздел фильма содержит название, жанр, дату, режиссёра, основные роли/голоса, короткий сюжет без крупных спойлеров и пояснение контекста продолжения. Постеры имеют одинаковые компактные контейнеры; на телефоне название располагается над постером и сведениями, основной текст занимает всю ширину.

Факты сверены с официальными страницами студий/дистрибьюторов, ссылки приведены в Sources. Исправлены Timo Tjahjanto для Nobody 2, название Freakier Friday, состав Honey Don't!, уточнён английский релиз Ne Zha II 22 августа. Для HIM описаны молодой quarterback и Monkeypaw/Jordan Peele, для The Long Walk заполнены Cooper Hoffman, David Jonsson, Mark Hamill, для Gabby's Dollhouse указан Ryan Crego, исправлено Spinal Tap II: The End Continues. FAQ отвечает на конкретные вопросы о контексте, подходящей аудитории и архивных датах; неподтверждённые прогнозы и имитация личных рецензий удалены.

В разборе 2.39:1 сравнение одного кадра с центрированным 16:9 crop поднято к началу. CSS сохраняет пропорции и наглядно показывает потерю боковой информации; letterboxing объяснён отдельно. Формат кадра отличается от особенностей оптики; bokeh и flare показаны явно обозначенными схемами, а не непроверенными образцами объективов. Исправлена формула: полный 4:3 с 2× squeeze даёт около 2.67:1 и требует crop для 2.39:1; объяснены около 6:5 и 1.3× на 16:9. RED и ARRI перечислены как технические источники.

Изображения резервируют соотношение сторон, используют async и lazy (раннее сравнение eager), полные постеры object-fit: contain. При отказе доступна подписанная заглушка без повторного цикла запросов; смена источника/статьи сбрасывает состояние. Полноэкранные выходы иллюстраций за контейнер убраны. 44 px для оглавления/навигации/CTA, контраст и фокус, размеры 320/390/768/844 landscape/1440, крупный текст и круглые/овальные пропорции схем проверяются отдельно.

Postbuild создаёт HTML каждой статьи из того же React-содержимого, включая текст, таблицы, иллюстрации, источники и нативные ссылки до JavaScript. Общие articleMetadata/articleJsonLd задают title/description, чистый canonical/OG URL, OG/Twitter image и BlogPosting с реальными datePublished/dateModified и publisher Hard Quiz. Отдельный автор не выдумывается. Vercel направляет существующие URL и завершающий slash к нужному HTML, технический .html — 301 к исходному публичному URL. Неизвестные /blog/* получают article-not-found с HTTP 404 и noindex; клиент сохраняет этот адрес. RSS сохраняет ссылки и даты, sitemap получает реальный lastmod статей. Сборка проверяет наличие маршрута каждого поста и единственного элемента для каждого пункта оглавления, реальные modified/release dates, заполненные основные титры и HTTPS-источники.

В E2E добавлены 38 сценариев UI-10; проверки UI-09 и прежняя проверка постеров обновлены под согласованный шаблон. Итоговый полный набор: 389 Chromium сценариев прошли. ESLint — 0 ошибок/предупреждений, оба TypeScript-проекта и production/SEO build прошли; git diff --check чистый. Визуально проверены 8 desktop/mobile видов с настоящими CDN-изображениями. Все игровые/аккаунтные API изолированы от production. Production HTTP, OG и итоговая публикация проверяются отдельно перед объявлением выпуска; общий SEO-аудит остаётся SEO-01.

Зависимости, SQL/RLS, RPC, правила игры и America/Chicago не изменены. Точное место игрока и серверная неизменяемость ника остаются GAME-DATA-01/02. Следующий пункт — UI-11 /admin/daily.

Дополнительно проверены замечания ревью UI-10: POP-навигация сохраняет позицию чтения статьи без якоря, PUSH начинает новый материал сверху; VITE_SITE_URL одинаково задаёт origin статей в React/HTML, OG/Twitter/BlogPosting, RSS и sitemap.


## UI-11 — /admin/daily

Все 12 предложений согласованы 10 октября 2026 года. Компактный центральный интерфейс содержит дату, точное текущее назначение, поиск по ответу, резервный ввод ID, полное превью и историю. Проверка прав привязана к текущему владельцу; загрузка, ошибка доступа, гость и отказ различаются. Выход/смена аккаунта размонтируют приватное рабочее состояние и отменяют запросы. Вход возвращает на /admin/daily.

Поиск задерживается на 300 мс, экранирует wildcard-символы, отменяет устаревшие запросы, показывает максимум 30 результатов и предлагает уточнить запрос. Превью проверяет ID, изображение, четыре разных непустых варианта и наличие правильного ответа. Картинка должна загрузиться; ошибка имеет конечный fallback и явный Retry. Категории используют общую подпись Movie Stills.

Даты остаются America/Chicago. Today/Tomorrow используют календарные даты; смена дня обновляет ориентир, сохраняя выбранную дату. История не служит источником сведений о свободной дате: новое точное чтение не создаёт Daily. Прошлые даты и даты с начатыми попытками доступны для просмотра. Замена требует диалога с текущим/новым вопросом и датой; начальный фокус — отмена.

Сохранение заново проверяет права, назначение и вопрос. Отдельный серверный guarded RPC сравнивает владельца, ID/версию назначения и исходные поля вопроса под блокировкой. Подтверждённое сохранение обновляет назначение и историю. Потерянный ответ проверяется чтением; непроверенный итог блокирует новую запись, без автоматической повторной отправки. Ошибка истории не подменяет успешное сохранение; ранее полученные строки сохраняются. История загружается по 20 дат, показывает объём загруженного списка, фильтры только по загруженным датам и корректные показатели при нуле ответов.

Seo во всех состояниях ставит noindex/nofollow. Build генерирует dist/admin/daily.html с метаданными в первом ответе; Vercel отдаёт этот файл для /admin/daily, устанавливает X-Robots-Tag и no-store. Технический .html адрес перенаправляется 301. Админка отсутствует в sitemap; canonical исключает служебную строку запроса.

Серверный контракт и порядок выпуска: supabase/UI11-README.md. Миграция 20261010200933_admin_daily_guard.sql подготовлена по присланным владельцем актуальным определениям. Она добавляет admin_revision, get_daily_assignment_admin, set_daily_question_admin и общую блокировку назначения/попыток через три триггера. Старый blind writer и прямые клиентские записи назначения/admin membership лишаются прав. Начатые попытки считаются по уникальным игрокам из daily_session и daily_result. История сохраняет назначение при недоступном исходном вопросе. Сигнатуры и тела игровых RPC не изменяются.

Владелец подключил плагин Supabase. Рабочий проект совпал с API production-сайта; все семь функций и 16 колонок проверены против экспорта. Миграция успешно применена через apply_migration; read-only supabase/UI11-verify.sql вернул ready=true по всем условиям. RLS включён для admin_users и daily_challenge; назначения сохраняют публичное чтение, административное членство закрыто. Тела существующих игровых функций не изменены. PR #18 объединён с main; Vercel подтвердил production-развёртывание 5wQJnLrPw3HmTYzy4w2h2QDrZQX2. На действующем сайте подтверждены новый title, noindex/nofollow, X-Robots-Tag, no-store, чистый canonical, 301 технического .html и отсутствие админки в sitemap. Локальная SQL-проверка работает в изолированном PostgreSQL WASM без сети и настоящих игроков; одно соединение не доказывает поведение двух параллельных транзакций.

Общий аудит SEO и серверные GAME-DATA-01/02 не закрываются UI-11. Отдельно сохранён игровой зазор: вопрос может измениться между предварительным получением и start_daily_session, который не принимает ожидаемый question ID. Его исправление относится к работе над игровым контрактом.

Проверки текущей ветки: 418 Chromium E2E прошли (включая 29 новых UI-11); TypeScript обоих проектов, ESLint без предупреждений и production/SEO build прошли. Локальные SQL: 12 прошли, 3 сценария реальной конкуренции пропущены односоединённым WASM. Daily SQL guards CI проверяет их на отдельном PostgreSQL 16. Визуально проверены desktop/mobile, размеры 320–1440 px, горизонтальный экран и увеличенный текст. Данные production и настоящие попытки не изменялись.

Проверка Supabase после установки: все условия ui11_status=true, RLS обеих таблиц администрирования включён. Совпали контрольные суммы всех 34 прошлых назначений; тела прежних игровых RPC сохранены. Migration history: 20261010200933 / admin_daily_guard, локальный файл синхронизирован с этой версией. Оставшиеся сигналы advisors по user_best_backup / leaderboard_seed, четырём прежним search_path, Auth и версии Postgres относятся к отдельному серверному аудиту. Предупреждения о доступе authenticated к guarded RPC ожидаемы: права и auth.uid проверяются в их телах. Отсутствие клиентской RLS-политики admin_users намеренно закрывает членство.

Подтверждение выпуска UI-11: PR head 0feb27d1a0fd7e36f5ae1bb1ac07fda331631a0c, merge 70b7831c41a56ed290e70f0210737ca01f315337, tree 0e779aa3393fd9d78907ed7b12c9e94257152c34. CI #146 (38082923190), Playwright #157 (38082923191) и Daily SQL guards #2 (38082923197) — success. Обе E2E-проверки дали 418 passed; SQL — 15 passed, skipped 0, включая три реальные гонки. Production Vercel — success; HTTP-проверка выполнена 2026-10-10T20:29:25Z. UI-11 завершён; следующий отдельный этап — UI-12, затем SEO-01; серверные GAME-DATA-01/02 и выявленные прежние сигналы security advisors остаются открытыми.

Live UI: облачный браузер подтвердил гостевой экран Daily administration, переход входа с redirect=/admin/daily, title, robots и canonical. Реальные административные сохранения и игровые попытки для проверки не создавались. Дополнительный локальный прогон production-fixture E2E не смог стартовать из-за отсутствия установленного Chromium в обновлённой среде; это ошибка окружения до запуска браузера. Оба репозиторных CI-прогона успешно выполнили все 418 тестов; опубликованный гостевой интерфейс отдельно проверен через доступный облачный браузер.

## UI-12 — сквозные улучшения

Владелец согласовал все 12 предложений 11 октября 2026 года. UI-12 завершает общую навигацию, состояния и доступность в стиле уже обновлённых страниц; общий аудит SEO остаётся отдельным SEO-01.

Неизвестные адреса сохраняются в строке браузера и получают общий экран Page not found. Article not found использует ту же карточку и сохраняет корректный возврат к фильтрам блога. Vercel явно обслуживает известные SPA-маршруты; неизвестные пути получают настоящий HTTP 404, noindex и читаемые действия уже до JavaScript. Технический index.html перенаправляется на /. Ссылки Choose a quiz и Try Daily в статьях используют существующие стили основных и второстепенных кнопок.

SiteNavigation заменяет отдельное управление прокруткой статьи: новый переход открывает страницу сверху и переносит фокус на H1, история сохраняет позицию чтения, якоря ведут к разделу, а изменение параметров фильтра оставляет фокус и позицию страницы. Skip to content позволяет перейти за шапку с клавиатуры. Layout одинаково распознаёт известные маршруты с завершающим slash. Границы ошибок страницы и приложения показывают понятное восстановление с Reload page и Back to home без вывода внутренних ошибок или данных аккаунта.

Каталог и проверка вопросов на главной ограничены 10 секундами, отменяют устаревшие запросы и не разрешают Play без подтверждённого количества. Retry сохраняет выбранный квиз. Общие StatusMessage различают загрузку, нейтральное пустое состояние, ошибку и успех. Пустой Daily не объявляется ошибкой. Названия категорий остаются общими; formatQuizDuration объединяет формат времени результата, рейтинга и профиля: неизвестное время — Unavailable, настоящий ноль — 00:00.

Общие токены доступны также портальным окнам и экрану восстановления. Фиолетовая основная кнопка сохраняет контраст текста при наведении; активная навигация подчёркивается, выбранные фильтры имеют видимую отметку. Навигация, вход и выбор сложности имеют цели не меньше 44×44 px; длинные подписи переносятся, safe-area учитывается, фокус виден на ссылках, кнопках и полях. Уменьшение движения сохраняет текст загрузки и отключает вращение спиннера. Обычная игра продолжает помещаться в окно при стандартном тексте; при увеличенном тексте карточка и строка обратной связи растут, сохраняя доступ к ответам, счёту и времени. Изображение сохраняет object-fit: contain, не навязывая карточке свою исходную высоту.

Добавлены 17 сквозных E2E; существующая проверка запоздавших ответов обновлена для отменяемого запроса. Проверяются новые переходы и Back, якоря, фильтры, skip link, зависшие чтения и Retry, ошибка рендера и восстановление, реальный статический 404 без JavaScript, контраст, цели нажатия, 320–1440 px, крупный текст и reduced motion. Итоговые проверки и подтверждение публикации приведены ниже. Все изменяющие API тестов направлены на изолированный fixture-origin.

SQL/RLS, игровые RPC, зависимости, правила игры, неизменяемый ник и America/Chicago не изменены. Архивы сохранены. GAME-DATA-01/02 и отдельный серверный аудит остаются открытыми.

## Подтверждение выпуска UI-12 — 11 октября 2026 года

UI-12 опубликован через [PR #19](https://github.com/ivoshchikov/movie-quiz/pull/19) и [PR #20](https://github.com/ivoshchikov/movie-quiz/pull/20). Основной merge — a4c5253f3b0bc5381810ac3f2bd6429c66288835; финальный merge — d0c9e30184f085774a5f451e0bf8f941437ffa97. Финальное дерево c706510b446f428424db562bdb9fe1372475cfe5 совпадает с проверенным head 7c47463226077b1783b366051a67b036082f775b. Позиция возврата снимается до смены страницы; popstate сохраняет исходный viewport до обработчика Router, исключая перезапись позиции чтения запоздавшим scroll.

Итоговые проверки head: CI #152 / 38093335829 и Playwright Tests #163 / 38093335847 — по 435 passed, без повторных попыток; Daily SQL guards #8 / 38093335836 — 15 passed, fail 0, skipped 0. Локально: полный регресс основного обновления — 435 passed; финальное исправление — 100 повторных проверок пяти сценариев навигации и 17 сквозных E2E. Lint, TypeScript и production-сборка прошли. Реальные игровые попытки, аккаунтные и административные записи не создавались для QA.

Production Vercel: success, deployment Ct3BwiXXMCLBpL5swDJoPwjPhm4G. HTTP-проверка 2026-10-10T23:10:29.218348+00:00: 29 адресов, включая все 14 страниц, пять вариантов с slash, общую и статьевую 404, пять технических 301 и sitemap/feed/robots. Общая 404 сохраняет статическое содержимое до JavaScript и X-Robots-Tag noindex, nofollow; статья имеет HTTP 404 и meta noindex. Админка сохраняет noindex/nofollow и no-store. Облачный браузер подтвердил загрузку каталога, кнопки статей, фокус заголовка при переходе, якоря, восстановление чтения через Back и возврат с неизвестного адреса. Общие элементы навигации — не меньше 44 px.

UI-01—UI-12 завершены и опубликованы. Следующий отдельный этап — SEO-01. GAME-DATA-01/02 и отдельный серверный аудит остаются открытыми; SQL/RLS, игровые RPC, зависимости и America/Chicago в UI-12 не менялись.

## UI-13 — банк вопросов и добавление изображений

Новые lazy-маршруты `/admin/questions` и `/admin/questions/new` встроены в существующий раздел Administration рядом с Daily. Основные файлы: `src/pages/AdminQuestionsPage.tsx`, `AdminQuestionsNewPage.tsx`, `src/admin/questionsApi.ts`, `imageProcessing.ts`, `image.worker.ts`, `prepareImage.ts`, `questionDrafts.ts`, `AdminAccess.tsx`, `src/admin-questions.css`. Настройки берутся из существующих category/difficulty_level. Поиск и страницы обслуживает admin_question_bank, детали — admin_question_detail. Даты создания вопросов не выдумываются: у question такого поля нет.

`supabase/functions/admin-questions` проверяет настоящий user JWT и единственный проверенный UUID Isildur, затем is_admin. Секретный ключ остаётся в Edge environment. Обработчик проверяет тело/изображение/ответы и использует закрытые RPC импорта. Вендор libwebp decoder из @jsquash/webp 1.5.0 содержит лицензии, происхождение и hash; WASM встроен как ESM/base64 для Management API deployment. Клиент использует точную версию @jsquash/webp 1.5.0 и отдельные worker/WASM chunks; публичная игра не загружает код импортера.

Миграции UI-13 разделены для совместимости: `20261011145955_admin_question_bank.sql` — expansion API, private schema, очередь/манифест/namespace, server answer checks и закрытый staging; `20261011161955_question_privacy.sql` — закрытие старых ответов после выпуска клиента. `hq_private` не включается в exposed schemas, имеет RLS и не даёт клиентам права на таблицы/функции. Bank/detail/status/key RPC доступны authenticated с обязательной проверкой Isildur; reserve/claim/finish/repath/cleanup — только service_role. question даёт SELECT только этому администратору через RLS; клиентские DML и sequence права закрыты.

API обычной игры: count_questions, get_game_question и answer_game_question, без correct_answer. Ответ привязан к snapshot и одноразовому token/владельцу, точный повтор не увеличивает статистику. Daily использует get_daily_question_public и submit_daily_answer, не сравнивает ответ в браузере. Часовой пояс America/Chicago, правила и первый результат сохраняются. Неконсистентные исторические вопросы видны для анализа, но не выдаются новым безопасным игровым контрактом. Существующие get_daily_history_admin и UI-11 guards сохраняются. Публичный get_daily_archive_public возвращает только дату и изображение.

Гарантии импорта, компрессии, имён и восстановления описаны в docs/DECISIONS.md. Черновик не равен сохранённому вопросу: Added ставится только после подтверждённого серверного ID, неизвестный сетевой итог остаётся Checking status. Неудачная карточка повторяется независимо от добавленных. Для дубликатов используются SHA-256, для исходников — дополнительный source hash; точный манифест исторических файлов наполняется проверкой существующих байтов, без изменения вопроса или изображения.

Новые серверные проверки: `supabase/tests/question_bank.test.mjs` для миграций/RLS/токенов/Daily/namespace/leases/idempotency и реальной конкуренции PG16; `question_import.test.mjs` для libwebp/content validation, upload/SQL lost response и отсутствия перезаписи. `.github/workflows/question-bank.yml` запускает изолированную БД и Edge unit checks. `frontend/tests/admin-questions.spec.ts` проверяет защищённый доступ, URL/поиск/пагинацию, mobile/dialog, реальное browser WebP processing, batches/overrides, retry, duplicate confirmation и зашифрованное восстановление. Все изменяющие проверки изолированы от production. Итоговый CI и опубликованный выпуск подтверждаются отдельно.


UI-13 опубликован через PR #21; merge ceaa206c66a127836695339d533e5babe0f8c2a0. CI: 446 browser tests без повторов, 11 PostgreSQL и 9 Edge checks; lint/types/build и Deno typecheck прошли. Серверная часть установлена, Vercel success; после публикации клиента privacy переключён и подтверждён прямыми API/RLS запросами. 300 исторических вопросов/изображений сохранены; 2 записи Needs review исключены из безопасного игрового пула. Обе новые страницы доступны по прямым URL, noindex/no-store. Создание вопроса проверено на изолированных данных; QA использовала изолированные данные без production-записи. Общий план UI-01—UI-13 завершён; SEO-01, GAME-DATA-01/02 и широкий серверный аудит открыты.


## Question bank editing and deletion — published 11 October 2026

The owner approved editing images, four options and the correct option, and deletion. The detail dialog now has an editing form and explicit deletion confirmation. IDs, category and difficulty stay unchanged. Replacement images use the same WebP processing/verification and namespace allocation as additions; each replacement receives a new path and leaves the previous file intact.

`admin_change_question` checks the existing Isildur-only authorization, locks the question, checks its revision and atomically saves text edits or retirement with an operation UUID and private audit. Lost responses can retry the same operation without repeating it; stale changes are rejected. The service-only `admin_edit_import_reserve` binds image imports to the original question/revision, and `admin_import_finish` updates that same ID only after Storage verification. Deletion during an upload prevents resurrection.

Retirement hides questions from the bank, counts, new games and new Daily assignments. Rows/files remain to preserve history and pending game tickets. `hq_private.daily_questions` stores an immutable version for each assignment; existing Daily assignments are backfilled. Daily public reads/grading, archive/history and the administrative current-question display use the assigned version. Players cannot read snapshots or the mutation audit. Editing drafts are memory-only; the interface explains this, guards closing unsaved changes and locks uncertain request payloads for retry.

Schema source: `supabase/migrations/20261011170955_question_edit_delete.sql`; Edge: `supabase/functions/admin-questions/handler.js`; UI: `frontend/src/admin/QuestionEditor.tsx`, question bank/detail and administrative Daily API. Release and validation results are recorded below.


## Question editing release confirmation — 11 October 2026

[PR #22](https://github.com/ivoshchikov/movie-quiz/pull/22) merged as `2436ead27b8bcacc49092e5f8fda98277eb21bfd`. Both full browser workflows passed **451 tests** without retries on the functional code; native PostgreSQL passed **17** checks, Edge/image handling passed **10**, and existing Daily SQL guards passed. Lint, TypeScript and build/SEO passed. The final alignment commit changes only the migration filename/test path; SQL bytes are identical, and the renamed test path was verified locally.

Migration `20261011170955_question_edit_delete.sql` is installed; Edge `admin-questions` version 2 is ACTIVE with JWT verification. [Production deployment](https://vercel.com/ivans-projects-a806f387/movie-quiz/DV9YT9W87hLY7AYXKMYbLXgZhF8Y) succeeded. All 300 original question contents retain the same checksum; 36 existing Daily assignments received exact snapshots, with no mismatches or retired questions introduced by QA. Read-only production checks confirmed owner access and guest/player denial for answers, editing and Daily snapshots. Service-only image editing RPC is not exposed to clients. No question edits, deletions or game attempts were performed in production for QA.

The prepared PROJECT_CONTEXT update was published with explicit owner authorization in `7cc4a24a209bb5ddbf32bccf85a253c85b267070`. SEO-01 and GAME-DATA-01/02 remain separate pending work. Physical purge and restoration are outside this release; retirement deliberately retains records and images needed for history.

## BLOG-01 — horror watchlist, 12 October 2026

По прямому поручению владельца подготовлена к публикации англоязычная статья `best-horror-movies-2026`: семь уже вышедших фильмов, сравнение по настроению, требования к просмотру предыдущих частей, причины выбора и проверенные источники. Исследовательская методика и AI assistance обозначены в тексте; автор и личные просмотры не выдумываются. Полный редакционный и иллюстрационный журнал — `docs/blog/best-horror-movies-2026.md`.

В блоге четыре статьи: All 4, Movie guides 3, Explainers 1. Новая статья стоит первой по дате и заменяет прежнюю featured-ссылку на главной. Канонические темы сохранены. Обложка — оригинальная иллюстрация проекта, локальный WebP 1200×675 (~31 KB), с SVG-исходником; внешние кадры и постеры для неё не требуются.

`BlogPost.seoTitle` позволяет сократить поисковый title при полном H1. `socialImagePath` задаёт собственную OG/Twitter-картинку из `/blog-assets/` на том же origin. Проверка этих полей работает при сборке. Новая статья использует общий полный HTML prerender, BlogPosting, RSS и sitemap, с отдельным Vercel-маршрутом и 301 с технического `.html`. Первый ответ содержит весь текст и нативные ссылки до JS.

Локальные build/types/lint и 96 целевых Chromium проверок пройдены, включая чтение новой страницы без JS и ширины 320/390/1440. Выпуск требует зелёных GitHub/Vercel статусов и HTTP-проверки production; подтверждение фиксируется в PR. Расписание и автоматическая очередь публикаций этим этапом не включаются. Следующую содержательную проверку предлагается выполнить 2026-11-02 и затем использовать данные GSC.

Production HTTP verification: `/admin/questions`, `/admin/questions/new` and `/admin/daily` return 200 with noindex/no-store. The live entry `/assets/index-DWFebDvp.js` loads `AdminQuestionsPage-CNxjvwjt.js`, which contains the released editing form and deletion confirmation.

## BLOG-02 — кадры, локальный черновик 13 October 2026

Владелец прислал Archive.zip с семью кадрами. В отдельной локальной ветке feat/blog-horror-stills-2026 от main b03646e подготовлены шесть WebP с английскими подписями/alt и адаптивными фигурами. Файл 28 Years Later.png требует уточнения: подборка содержит The Bone Temple (2026). Источники и условия повторного использования отсутствуют; черновик и частный предпросмотр не являются публикацией. Инвентарь — docs/blog/horror-2026-stills.json.

## BLOG-02 follow-up — 2026-10-14 Asia/Nicosia

The owner states that all supplied stills came from imdb.com. IMDb Conditions of Use (License and Site Access) do not establish a license to republish these photos, and its verified employee response to “Press images” explicitly says IMDb does not grant photo reuse permission. Source website is recorded; photographer, exact photo page and an independent rights basis remain unknown. This is a source/permission finding, not a categorical opinion on every statutory copyright exception.

The new file 28 Years Later The Bone Temple.png was read successfully. It is optimized to a 1200×503 WebP (53048 bytes), but held as an editor-only candidate: its scene reveals the ending/surprise appearance. It is not inserted into the spoiler-free article. The private preview includes it in a clearly marked appendix. Public publication remains pending an appropriate non-spoiler image and a rights basis for the film stills. Relevant evidence: https://www.imdb.com/conditions/ ; https://community-imdb.sprinklr.com/conversations/data-issues-policy-discussions/press-images/65d3a97725c30b3e7ceba50f ; https://nerdist.com/article/28-years-later-the-bone-temple-final-scene-cillian-murphy-jim-cameo/ .

### BLOG-02 second replacement — 2026-10-14 Asia/Nicosia

The owner supplied 28 Years Later The Bone Temple(1).png. The new shot is accepted for the private watchlist preview: it conveys the film setting without describing a resolution or surprise appearance. Its original framing is retained in a 1200×682 WebP (59356 bytes). The earlier ending-scene candidate is excluded from the article and moved outside deployable assets. The private article now has seven stills. IMDb remains the reported source; no reuse permission is claimed and no public deployment has been performed.

## BLOG-02 publication preparation — 2026-10-14 Asia/Nicosia

Владелец прямо поручил опубликовать семь подготовленных кадров и уточнил, что считает изображения своими, вдохновлёнными IMDb. Это заявление владельца, без независимого подтверждения авторства или лицензии; манифест сохраняет прежнее и новое описание происхождения. Черновик подготовлен на актуальном main b03646e, оригинальная обложка и OG сохраняются. Дата публикации статьи — 2026-10-12, дата изменения с добавлением кадров — 2026-10-14; проверка фактов в тексте по-прежнему датирована 12 октября. Публикация пока ожидает PR/CI, merge и подтверждение Vercel.

## Question upload recovery — 16 October 2026 (UTC)

A targeted fix is prepared for the missing-object response that prevented first-time image imports. Upload cards now expose category destinations, reserved paths and explicit unconfirmed-operation recovery. See [QUESTION_UPLOAD_RECOVERY.md](QUESTION_UPLOAD_RECOVERY.md) for the cause, existing naming and recovery procedure. No schema, owner authorization, compression or game rules change. Deployment is recorded separately after confirmation.


## UI-15 extension — Page views below Visitor activity

1 November 2026, Asia/Nicosia. Owner requested page views for 24 hours, 7 and 30 days. A separate Page views panel under Visitor activity spans Question bank, Add questions and Daily, with three counters, foreground polling, independent errors/retry and mobile rows. Windows are rolling 24/168/720 hours; visitor windows remain Chicago calendar dates.

First-party collection counts visible public-document loads and pathname transitions, including reload/Back. Query filters, hashes, scrolling and heartbeats do not increment it. A random view token makes retries idempotent; the existing browser UUID, verified-owner exclusion, production-host and opt-out rules are shared. Private RLS-protected rows contain only two opaque UUIDs and server time, with daily cleanup after 840 hours. Aggregate access remains pinned to verified Isildur plus admin membership. No game, question, Daily or GA4 behavior changes. GA4 history is not backfilled; page views do not measure actual ad impressions. Contract: [ADMIN_VISITORS.md](ADMIN_VISITORS.md). Installed migration and final CI/merge/production evidence are recorded separately in the implementation PR.

## Seasonal theme — Christmas & New Year

Requested 1 November 2026 (Asia/Nicosia). The active three-stop slider becomes Light / Dark / Christmas. Dark remains the default; saved light/dark preferences remain. A saved Halloween preference migrates to Christmas before the first paint, including prerendered pages without an application bundle. Runtime storage events use the same mapping; existing cross-tab reset and denied-storage behavior remain supported.

Christmas uses a midnight/evergreen palette, warm gold accents and cranberry buttons. Original local SVG decorations show trees, baubles, garlands, gifts, Santa and a Home Alone-inspired McCallister house. A compact seasonal band and background scenery adapt to the viewport. Snow uses 24 lightweight particles (12 visible on phones); Santa's sleigh makes short occasional passes. Decorative layers are hidden from assistive technology and cannot intercept controls. A keyboard-operable 44 px pause button stops both animations. Reduced motion and a hidden tab stop animated decorations; returning to the tab starts a fresh wait. All four active game modes remove snow, sleigh, large scenery and the band while retaining the palette and subtle corner decorations.

Halloween is archived, not removed: its component, stylesheet, palette tokens and pumpkin icon remain. Its original motion checks are preserved as `tests/halloween-motion.archived.ts`, outside Playwright's active test matching. Active theme/administration/mode coverage now exercises Christmas. No external image requests, new dependencies, database changes or game-rule changes are introduced. Theme/bootstrap, motion lifecycle, contrast, portals, touch/keyboard, migration and responsive checks run on isolated fixtures. Final CI/merge/production evidence is recorded in the implementation PR.

## Admin — Question statistics

2 November 2026, Asia/Nicosia. A third private Administration destination, `/admin/question-statistics`, lists current bank questions with server-issued shows, accepted correct outcomes and Correct / Shown %. Includes search, category/difficulty/mode/version filters, deterministic sorting, server pagination, URL state, detail links and independent retry. The mobile navigation fits all three destinations; question statistics render as compact cards.

Classic, Daily and Time Attack contribute, including guests and repeat play. This or That does not have correct answers and is excluded. Permanent revision/mode show aggregates are seeded from completed authoritative outcomes and retained pending issued rounds/valid Daily starts, then maintained by private issuance/start triggers. Prepared future rounds and read/retry operations do not add shows. Existing outcome metrics supply accepted correct answers. These raw activity figures retain cancelled Daily activity and do not change trusted cohorts or Daily neutralization. Coverage begins at existing gameplay tracking; older legacy answer counters are excluded rather than presented as reconstructed shows. See [ADMIN_QUESTION_STATISTICS.md](ADMIN_QUESTION_STATISTICS.md).

The read API requires verified pinned Isildur, matching expected account and membership. New private data has RLS and no client table grants; no service key reaches the browser. No game RPC body or game/score/timezone rule changes. Existing visitor/page-view counters remain separate. Final installed migration, CI, merge and actual production evidence are recorded in the implementation PR.
## Prepared question package import — 2 November 2026

Implemented in `feat/question-content-bundles`; release/CI/deployment evidence is recorded in its PR. The existing `/admin/questions/new` screen accepts `hardquiz.question-content-bundle/1.0` ZIPs, validates archive/schema/answers/live catalog/image hashes and decoding, then creates filled encrypted local drafts. The supplied 50-record Actresses package is an acceptance input, never an automatic production publication. Cards start unselected for adding and support editing, individual/group approval and removal. Existing 50-card / 50-MiB / 7-day limits remain; saved work is kept and partial selections are explicit.

Package/temporary IDs derive a stable UUIDv5 import operation and are protected by a private unique key. Opening ZIPs reserves no production image number. Approval reuses existing Edge authorization, immutable fingerprints, leases, upload reconciliation and transactional finish. Full image provenance survives local recovery and server commit; image-path credits are private, shown to players after finished guessing attempts through a guarded read-only RPC. Public preference portraits have corresponding image credits. Replacing an image clears previous attribution; old issued snapshots keep their own path-based credits. No game answers, rules, catalog settings or Daily timezone are changed.

Contract, schema, CLI/shared validator, four-category example and delivery order: [QUESTION_CONTENT_BUNDLE.md](QUESTION_CONTENT_BUNDLE.md). Future preparation instruction: [QUESTION_CONTENT_PREPARATION.md](QUESTION_CONTENT_PREPARATION.md). Backend migration: `20261102122652_question_content_bundles.sql`; compatible `admin-questions` Edge update must precede frontend release.

## Existing question editor — 2 November 2026

At `/admin/questions`, open a question and choose **Edit or delete question**. The editor now includes **Difficulty** from the live catalog. **Save changes** commits the selected difficulty with the answers and optional replacement image in one revision-checked, idempotent operation. Cancel/close includes difficulty in the unsaved-change guard. Assigned Daily questions and started games keep their original snapshots; category and question ID remain fixed. The six-argument editing API and receipts created before the upgrade remain compatible.

The detail uses distinct keys for statistics and the editor: repeated Edit/Cancel no longer appends statistics sections. Its **Question statistics** contains only **Shown**, **Correct answers**, and **Correct %**, using raw all-revision guessing-mode totals and the same correct/shown definition as `/admin/question-statistics`. An unseen percentage is a dash; failed/invalid reads do not invent zeros. Older detailed API fields remain available for compatibility.

The image preview fits the complete portrait or landscape inside its viewport. Explicit Zoom/ Fit still works, and replacement previews retain their proportions. **Image size**, below Image path, reports the current Storage object's bytes plus KiB/MiB; missing, malformed or nonlocal metadata is **Unavailable**. This does not download another image or confuse bundle/source bytes with stored bytes. Image attribution and historical media are preserved.

Migration: `20261102170738_question_editor_details.sql`. Regression tests reproduce both original bugs, cover difficulty-only edits, lost-response retries, stale edits, combined image/difficulty edits, all four categories, actual/missing bytes, compact statistics, permissions and desktop/mobile themes. Publication evidence is recorded in the implementation PR; test mutations use isolated fixtures only.

## Category expansion — 3 November 2026 (Asia/Nicosia)

Time Attack now offers Movie Stills, Actors, Actresses and TV Series when eligible questions exist. Admission, client parsing/recovery and all result/profile/ranking labels support the same four IDs. Each run uses one category, with the existing clock, difficulty mix, score, paid skip and independent records.

This or That adds Actors / Actresses selection across setup, play, community ranking and personal results. The boards have independent pairs, profiles, preferences and rankings; no mixed mode is introduced. URL state, continuation, device storage, immutable pending actions and explicit guest imports preserve the board. Existing Actor local keys, imports and public/private history remain compatible. New category-aware top/import RPCs validate the requested board and ownership. The deployed private rating service already supports both boards and retains its calculation.

Migration sources: `20261102222731_all_game_categories.sql` and `20261102230323_time_attack_catalog_compatibility.sql`. The expanded client uses `time_attack_category_catalog()`; the original catalog remains two-category for old client compatibility. Contracts: [TIME_ATTACK.md](TIME_ATTACK.md), [THIS_OR_THAT.md](THIS_OR_THAT.md). Public metadata/prerender copy and How to play reflect the available categories. Local/native/CI and exact production evidence are recorded in the release PR. All mutation checks use isolated fixtures.

## Public information pages — 8 November 2026

Stage 9 prepares English About, Privacy Policy and Contact at `/about`, `/privacy` and `/contact`, with shared footer links, a Privacy link in sign-in, first-response HTML/metadata, sitemap and Cloudflare redirects. Privacy reflects actual Supabase/game/storage processing, current opt-out analytics, retention and inactive-account behaviour. Ads are not active; consent management remains stage 11. Existing images stay unchanged under the owner's stage 8 decision.

The owner approved `sound.media.ai@gmail.com` and the exact project-brand wording “Hard Quiz is a Sound Media project. For general enquiries and privacy requests, contact sound.media.ai@gmail.com.” Public configuration uses `projectBrand`, without asserting a registered company or a personal identity. `contactDetailsApproved=true` approves the wording/email; `controllerIdentityDisclosed=false` preserves the open GDPR identification question. The explicit owner decision permits publication with that unresolved question recorded. Real builds retain approved-contact, fixture and revision guards; isolated CI builds cannot be deployed. No production gameplay/data writes or new dependencies were introduced. Audit, limitations and release requirements: [PUBLIC_DOCUMENTS.md](PUBLIC_DOCUMENTS.md). CI, merge and actual publication evidence remain distinct.

Release-catalog correction: document approval/disclosure fields are emitted by the common SEO generator, not only Cloudflare preparation. The expected credential-free catalog and live catalog therefore share the same source metadata. Strict revision/content/provider checks remain intact, with regression coverage for missing or changed document metadata. Release evidence records both the first PR #79 publication and the follow-up verification correction.
## Advertising script isolation during consent — 8 November 2026

Native Google CMP validation revealed that its ad-blocking detector may request an
advertising SDK indirectly. Cloudflare responses therefore enforce the shared
script-source policy in `frontend/security-policy.json`. It permits site scripts,
the Google Analytics tag, Privacy & messaging and Google's static resources, and
excludes advertising CDNs. Both static assets and Worker error responses carry
the policy. Consent and withdrawal are verified with the actual GA destination,
with all collector requests intercepted. Advertising remains off; actual regional
Google message delivery is still a separate acceptance gate. The source change
requires its own CI, merge and publication verification.

