## A first round before a timed run — 18 December 2026

Keep first-guess practice scores on the device for the current page view. Let a player correct a guess without changing that score. Pair practice is a local casting exercise. Keep all examples separate from gameplay, daily attempts, public rankings and recorded difficulty metrics. Share at the player's request only, using the system share sheet or a copyable public challenge.

Present the Classic comparison as a dated, reproducible aggregate. Answer rates describe the observed mix of players, questions and levels. The bank size in Play remains live. Refresh figures, conclusions and snapshot date together after a new review. The previous US availability checks keep their separate dates. No changes to ad serving, consent, data collection, scoring, schema or indexation settings.

## Search recovery and game discovery — 15 December 2026

Prioritise the existing quiz entry points and high-intent reader questions. Preserve the canonical URLs and refresh time-sensitive guidance in place. Maintain a small curated list of guides after the game controls and review its seasonal choices when the release window ends. Use plain links in the initial HTML. Keep the blog and its artwork out of the home page bundle by validating the small guide list during the build.

Keep samples outside the live question bank, scoring, attempt creation and analytics qualification. Use the existing category names for matching. No static sample can enable an unavailable game. Keep numeric difficulty settings backed by the live source. Keep all existing consent, advertising and authentication boundaries. Named AI referrals are a subset of existing sessions, and a referral alone cannot establish what an assistant recommended.

## Cloudflare aggregate measurements authorized — 5 December 2026

After seeing that Hard Quiz had no browser RUM data, the owner requested setup of Cloudflare Web Analytics. Configure the free aggregate product for the production domain, including European traffic, and retain its default SPA support. Keep the existing GA4 and first-party counter consent gates and Adsterra restrictions. Do not treat this as authorization to grant those permissions automatically or to add a blocking consent overlay. Source changes and live verification remain separate release steps; the implementation PR records the checks.

## One-click privacy choices without content interruptions — 1 December 2026

The owner requires no more than one action to accept consent, with no additional notices obstructing content. Replace the automatic site modal with a compact choice in the normal footer flow. `Accept all` explicitly records permission for the named audience counters, Google Analytics and Adsterra in one action; `Reject all` declines them in one action. Independent, initially unchecked purposes remain available under optional `Customize`. Existing analytics records never imply Adsterra permission. Saved choices are not requested again until they expire or the visitor explicitly reopens settings.

Suppress automatic Google messages using its documented controlled-messaging callback. Native Google choices open only on an explicit request from settings. New European visitors therefore keep optional measurement off unless they request and complete that native flow; existing valid consent is still evaluated. This does not enable European advertising or relax CMP/GPP/GPC requirements. Loading failures and cross-tab withdrawals do not produce automatic notices or overlays. Requested settings wait until gameplay ends; no deferred automatic Google message appears on the result. The policy page remains CMP/GA-free. Release evidence belongs in the implementation PR.

## Limited Adsterra production rollout — 1 December 2026

The owner requested release while the provider Data Protection reply is pending. Enable both existing production build settings, retaining the current separate Adsterra opt-in, settled non-European CMP decision, explicit GPP no-applicable-section signal and GPC exclusion. Do not relax unknown/European/applicable GPP restrictions or promise a country list. This supersedes the earlier requirement to wait for the email before any rollout; the reply is still needed for extending regional handling. Source defaults stay off. Actual merge, published revision and verification belong in PR #99. See [Adsterra release details](ADSTERRA.md).

## ADS-06 — Prepare direct opt-in Adsterra placements

30 November 2026. Prepare one Display 300 × 250 beside Classic results from 960 px and below on smaller screens, and one Native after the second article paragraph. The provider reply supplied by the owner prohibits wrapping ad code in a publisher iframe, superseding the earlier sandbox candidate. Use the exact supplied tags directly, one initialization per document, and fresh documents for subsequent navigation/disposal while retaining router state. Keep independent build settings, separate advertising permission, unresolved regional delivery off and production disabled by default. Consent questions were referred to legal@adsterra.com; no message has been sent. Owner approval and completed provider/release verification are still required for production activation. See [Adsterra placements](ADSTERRA.md).

## BLOG-VOICE — Original selection and a consistent house voice

21 November 2026. The owner explicitly prioritised authorial selection and writing, asked for a distinctive style and commissioned a review and revision of every blog article.

- Use the English Hard Quiz house voice defined in [AUTHORIAL_STYLE.md](blog/AUTHORIAL_STYLE.md): a specific editorial question, supported observations with consequences, useful comparisons and clear reservations.
- Treat originality as editorial reasoning, not synonym replacement, a repeated set of callout labels, an invented critic or a claim to have personally watched films.
- Apply the approach to all thirteen current posts and future work. Adapt it to watchlists, release previews, historical calendars, adaptations and explainers rather than imposing one article template.
- Preserve article URLs, original publication dates, image provenance and the existing external-link behaviour. Record substantive revisions separately from factual verification; a voice edit does not refresh streaming availability.
- Maintain the scoped blog instruction and a per-article archive review. Use the established PR, checks and main/Cloudflare release flow for this implementation. Account review and advertising settings are separate work.

## Frontend loading and browser caching — 13 November 2026

Load secondary screens and forms when they are opened. Pass the already loaded category and difficulty from Classic setup to its play screen, with catalog lookup for older navigation entries that carry IDs alone. Keep timers based on server deadlines and update the progress bars with CSS transforms.

Apply immutable caching to content-hashed build assets served from `/assets/`. HTML revalidates and private documents retain their explicit response policies. Reserve `/assets/` for generated files so a public file with a stable name cannot inherit the long cache lifetime. See the comparative measurements in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).

## ADS-05 — Approve the separate paused SDK diagnostic

9 November 2026. The owner authorized a separate opt-in Worker diagnostic using the official
AdSense tag with `pauseAdRequests=1` set before insertion and never resumed.
Do not add ad slots, Auto ads activation, analytics, application data access or
a site-wide policy exception. Only the diagnostic response can allow the
static SDK scripts; all other site responses retain the advertising exclusion.
Its restrictions can affect Google UI, and native regional delivery must be
verified separately. The owner explicitly authorized the isolated live load of
adsbygoogle.js/show_ads_impl.js with other ad/measurement requests intercepted,
then publication of this document after checks. This does not authorize ad
serving or submission for review.

The diagnostic retains the official AdSense tag's anonymous CORS mode but does
not impose it on the standalone classic CMP tag. Cover a response without a CORS
header using cross-origin local HTTP; keep the existing CSP transport restrictions
and treat regional delivery as a separate unresolved verification.

## ADS-02 — Require permission before optional measurement

8 November 2026. The owner authorized stage 11. Use the existing Google CMP and
publisher; keep ad serving off. Require explicit purpose consent for GA4 and
first-party counters, never interpreting an inapplicable regional rule as a grant.
Provide independent opt-ins outside European TCF, preserve explicit prior opt-outs,
honour GPC conservatively and fail closed when consent is unknown or unavailable.
Withdrawal must stop transports and remove optional storage without changing
auth/game records. Delay consent overlays until a running game ends and keep
Privacy settings accessible. Reconcile the public policy with implemented behaviour.
Test consent with isolated fixtures and distinguish that evidence from real Google
regional delivery, CI, merge and Cloudflare publication. No game/schema, image,
contact identity or dependency change is authorized by this stage.

## ADS-01 — Prepare existing AdSense ownership without advertising requests

8 November 2026. The owner authorized stage 10. Reuse the signed-in existing
publisher `pub-7817531684692124`; publish its exact passive meta tag and direct
ads.txt seller record through the established main/Cloudflare flow. Preserve
prerendering and confirm HTTP 200/plain text, all public HTML, and existing
redirect/security behaviour in both isolated deployment profiles and live.

No ad script or placement is part of this stage. Keep Auto ads off and defer
CMP/review/advertising activation to their separate stages. Record operational
account observations privately and obtain specific owner authorization for
required changes. Do not treat an unsaved control or source file as proof of
a dashboard change, ownership verification or site approval. Keep private
payment, recipient, address and verification details out of public source/docs.
Existing image and public-brand/email decisions remain unchanged.

## HOST-08 — Retire Vercel after genuine owner acceptance

8 November 2026. The owner confirmed a fresh production Google login and the
requested profile/admin/reload checks; backend audit records 14:05:55 UTC. The
remaining retirement gate is authorized by task 7. Pause only the known Vercel
project and disable new previews, preserving the project for deliberate recovery.
Retain existing Standard Protection: current tested URLs return DEPLOYMENT_PAUSED
and an older immutable deployment requires Vercel authentication. No paid upgrade,
project deletion, DNS or Supabase change is required.

Disable automatic Vercel Git deployments in the repository and remove its
deployment_status hook from canonical publication verification. Keep the exact
Cloudflare app/check name, trusted-main SHA guard and read-only verifier. Keep
legacy routes because Cloudflare preparation still reads them; removing old
source functions or dependencies is unnecessary for retiring public hosting.
Document recovery as an explicit resume/verification step before any DNS change,
rather than assuming the paused deployment remains a live fallback. Confirm the
next Cloudflare release/SEO check and no Vercel deployment for that commit.

## HOST-07 — Verify source identity separately from Cloudflare preparation metadata

8 November 2026. Production acceptance exposed a correct Cloudflare source SHA
being rejected by the publication checker: its manifest includes the provider's
preparation extension, while the CI expected build is generic. Compare source
identity/catalog exactly and validate the optional Cloudflare extension rather
than dropping release identity or copying live metadata into the expected build.
Require production, no deployed fixtures and a valid header fingerprint; compare
that fingerprint as well when the expected artifact was prepared for Cloudflare.
Keep deploy guards, content/metadata/XML/image checks and evidence-write gating.

Separate the temporary Vercel deployment_status and Cloudflare check_run
concurrency groups. A later Vercel event must not cancel the Cloudflare verifier.
Validate isolated positive/negative HTTP fixtures and then the real automatic
post-merge workflow. An independent manual HTTP pass or unit tests alone do not
establish that the automated publication gate passed. Keep task 7 open for the
real owner sign-in and subsequent Vercel retirement.

## HOST-06 — Persist production diagnostics without query-string disclosure

8 November 2026. Task 7 needs inspectable production failures; the previous
configuration disabled persisted Worker diagnostics. Enable invocation logs
with sampling 1 and traces with sampling 0.1 in the production config. Set
`redact_query_string: true` so callback/test/query parameters are not persisted
as request URLs. Keep static-asset routing and the existing runtime/bindings;
do not introduce custom logging into game code. Managed invocation records
include request metadata by default; query-string redaction does not remove
every header or field. Do not add custom credential/payload logging or external
export destinations.

Use the included Workers Free allowances and no external log destination or
paid upgrade. The current Workers Logs allowance is 200,000 events/day with
three-day retention. Cloudflare's announced December 1, 2026 model keeps a hard
Free ingestion limit of 0.5 GB/day with seven-day retention and no paid overage.
Exhaustion means missing telemetry, not a promise of complete event capture.

Verify the source change with the existing production build, ten workerd groups
and Wrangler dry-run. Deliver through PR/CI/main and confirm both the new public
release and readable post-deployment logs. Keep task 7 open until actual owner
sign-in, analytics delivery and performance are accepted; do not retire Vercel
based only on the main-trigger build. Pricing and diagnostics setup:
[CLOUDFLARE_PRODUCTION.md](CLOUDFLARE_PRODUCTION.md).

Acceptance of PR #76 verified an automatic push-event main build, source
`1b17bb98f92ca676afdbc7b65da18e7de01e0180`, 29 public HTTP checks and readable
controlled invocation records. Explicitly query dataset `cloudflare-workers`;
the empty/default dataset returned no results in this account. Two expected
read-only 404s completed normally and their query marker was redacted. Treat
the short zero-error query as a delivery check rather than a general traffic
error rate. GA4 collector/opt-out and the comparative lab performance check
also passed within their stated limits. A real owner login is still pending;
keep Vercel available until that gate passes, then retire its publication path
and public duplicates before ads. See the sanitized verification snapshot.

## HOST-05 — Execute the production domain cutover through connected Cloudflare

8 November 2026. After the owner connected the plugin and explicitly authorized
execution, use authenticated account preflight and preserve a private DNS export.
Reuse the accepted rule with `not ssl`, 308 and query preservation; enabling a
rule through PATCH requires retaining its existing action/expression fields.
Attach only the apex to production Worker `hard-quiz`. The API requires removing
the exact externally managed apex A first; guard that operation against drift,
attach immediately and restore the backed-up A if attachment fails.

Accept the apex before changing www to the reviewed proxied originless A. Verify
the active Custom Domain certificate and existing www coverage, source identity,
production profile, public/private indexing, assets, redirects and real 404.
The executed switch passed 17 HTTP checks from Cloudflare and 14 signed DNS
queries at two resolvers. Keep the source revision, TXT, nameservers, DNSSEC,
Supabase/authentication, game rules and tracking identity unchanged. Source
configuration continues to omit domain routes; no paid service was enabled.

Keep Vercel READY and both domain associations until task 7 acceptance; do not
delete that fallback or activate ads as part of task 6. The browser rendered the
homepage/article, but a browser-service timeout prevented visual www confirmation;
HTTP verified www and its final destination. Owner sign-in, analytics, performance
and the continuing publication flow still require task 7 acceptance.
The connected API supersedes earlier notes that assistant Cloudflare access was
unavailable. [Executed runbook](CLOUDFLARE_DNS_CUTOVER.md).

## HOST-04 — Read source identity from the checkout

8 November 2026. The first manually started production Worker build failed
inside the SEO generator because automatic revision metadata was not a full
40-character SHA. The exact environment value is absent from the supplied log.
Use `git rev-parse --verify HEAD^{commit}` as the normal source of build identity;
retain strict explicit overrides and full provider-metadata fallback for source
archives. Fail rather than invent an identity when incomplete metadata has no
resolvable checkout. Trust only the detected checkout path for each Git read to
support shared CI containers without changing global Git config. Keep the
production deployment guard and all indexing,
hosting, Supabase and game contracts. Deliver the focused fix through PR/CI and
verify the connected Cloudflare build before moving to domain attachment.

## HOST-03 — Separate production Cloudflare artifact and explicit cutover

8 November 2026. The owner authorized roadmap task 6 and the production switch.
Use a separate `hard-quiz` Worker, production Wrangler config and `dist-production`
output. Keep `hard-quiz-staging` and its global noindex. Public production HTML
must be indexable; private/game/error routes retain noindex/no-store. Disable
workers.dev/version routes and add a host-scoped fallback. Preserve existing
HSTS on assets and Worker-generated responses. Guard deployments against fixture
builds, wrong profiles, changed headers and missing source identity.

Keep domain routes absent in the source configuration so creating the production
service cannot replace live DNS. Attach the Custom Domain through the reviewed
account-side cutover after successful builds and private certificate/rule/route
preflight. Extend the single native canonical redirect to HTTP apex as well as
www; retain 308, path/query and the HTTPS apex loop exclusion. Keep Vercel READY
and domain associations for recovery until task 7.

Use the existing production Supabase public build values and GA4 identity, with
no new backend, schema, account or paid service. Publish from main through the
existing GitHub integration after CI. The owner needs one-time setup in the
ordinary Cloudflare browser because no usable assistant Cloudflare access is
available. Mark task 6 in progress until the actual public domain is independently
verified; source/CI/merge records alone do not complete it. Setup and dependencies:
[CLOUDFLARE_PRODUCTION.md](CLOUDFLARE_PRODUCTION.md).

## HOST-02 — Cloudflare DNS cutover preparation

8 November 2026. Task 5 records the owner's full export and fresh public DNS,
DNSSEC, HTTP and Vercel baseline without changing service settings. Task 6 will
attach the apex to a production Worker through Custom Domains and replace the
www CNAME with a proxied originless A plus the prepared native 308 redirect,
preserving path/query and the existing TXT, nameservers and DNSSEC. Do not point
DNS manually at workers.dev, import the archive wholesale, or attach the current
globally-noindex staging artifact to production.

Keep the current Vercel production/domain associations through task 7 acceptance.
Recovery detaches the apex binding and restores the original A/CNAME; retain the
www rule until its placeholder is gone and propagation is checked. Private
Cloudflare rule/route/certificate inspection remains a required task-6 preflight
because the cloud login is unavailable. This is a prepared rollback procedure,
not a production rollback drill. Details:
[CLOUDFLARE_DNS_CUTOVER.md](CLOUDFLARE_DNS_CUTOVER.md).

## HOST-01 — Cloudflare staging before monetization

Task 4 update, 8 November 2026: hosted frontend acceptance uses isolated API
fixtures plus a network guard; it must not create synthetic attempts in the
production Supabase project. Automated game/mobile/static-HTML checks passed.
The owner confirmed actual Google and email login returns on the controlled
staging host. All seven CI workflows passed at the code revision; task 4 is complete. Keep the production Site URL and existing
Google/Supabase callback; use only the exact temporary frontend redirect URLs
needed for the check, then remove them when staging is retired. Lab performance
is compared with Vercel and must not be presented as field Core Web Vitals.
Results and verification limits: [CLOUDFLARE_ACCEPTANCE.md](CLOUDFLARE_ACCEPTANCE.md).

8 November 2026 (Asia/Nicosia). The owner chose Cloudflare and authorized roadmap task 3. Prepare a separate `hard-quiz-staging` Worker with Static Assets from `feat/cloudflare-staging`; retain Vite/prerendering and Supabase. Generate remaining social cards at build time using the existing renderer, with lightweight compatibility handlers for published OG links. Keep normal assets outside Worker execution. Explicit fallback handling preserves the distinct root/blog 404 responses. Staging is globally noindex; production needs a separate reviewed configuration at task 6.

No DNS change, paid upgrade, production merge or ad activation is part of this preparation. Cloudflare's `_redirects` does not support domain-level redirects, so the www → apex 308 Redirect Rule is a prerequisite to the later cutover. The owner completed the GitHub connection and branch selection; a branch push produced a successful Cloudflare deployment, verified release identity, noindex response and a working homepage with loaded quiz options. Routine publications use automatic Workers Builds; task 4 acceptance is complete as recorded above. Instructions and evidence: [CLOUDFLARE_DEPLOYMENT.md](CLOUDFLARE_DEPLOYMENT.md).

## ANSWER-01 — Result photo metadata

7 November 2026. The owner requested removing the post-session image list because attribution titles and source links identify the correct answers. Classic, Time Attack and Daily remove that list. A versioned migration denies their `question_image_credits` requests before looking up a session, including completed and guest sessions. Admin provenance and credits for public comparison portraits remain accessible through their existing checks. This or That shares portraits with the question bank and displays names, so matching those public portraits remains a separate limitation.

## GAME-05 — Classic: общий банк внутри категории

3 ноября 2026 года владелец согласовал единый банк на категорию для Classic. Actors, Actresses, Movies и TV Series остаются раздельными. Easy — 45 секунд и 5 жизней, Medium — 30 и 3, Hard — 20 и 1. Правильный ответ даёт 1 очко, ошибка или тайм-аут отнимают одну жизнь. Вес вопроса, выдача без повторов и серверный момент начала отсчёта сохраняются на всех уровнях. Метки сложности вопросов остаются в банке для админки, импорта и других режимов.

Результаты новых сессий сохраняются отдельно по категории и уровню. Предыдущие рекорды и сессии до миграции сохраняют правила своей версии. Архив доступен в Rankings и профиле. Применение миграции и публикация подтверждаются в PR.

В обзоре банка Classic доступность показывается одним числом на категорию. Общее число записей отображается отдельно, поскольку вопросы с некорректными ответами требуют исправления перед игрой. В админке метка **Difficulty tag** отделена от настроек времени и жизней.

## GAME-04 — This or That

Первый выпуск реализован в [PR #41](https://github.com/ivoshchikov/movie-quiz/pull/41). Актёры, отдельный будущий рейтинг актрис, полностью случайные пары без повторов до исчерпания цикла, десять пар в серии, автоматический переход после 1,2 секунды обратной связи, приватный личный топ и общий top 20 с поиском точного места. Фильмы и сериалы не входят в первый выпуск.

Первый публичный решающий голос подтверждённого аккаунта на пару неизменяем; последующие сравнения обновляют только личные предпочтения. Нейтральные ответы не голосуют. Гости играют приватно, перенос избранного после входа требует явного действия и не создаёт публичных голосов. Закрытый расчёт ограничивает влияние аккаунта и учитывает соперников; несколько аккаунтов одного человека нельзя полностью исключить такими правилами.

Четыре версионируемые миграции применены к production, функция `this-that-ranking` v3 опубликована и проверена HTTP-запросом и фоновым заданием. Проверки: 542 браузерных сценария, 83 SQL-контракта на PostgreSQL 17, 22 приватных проверки расчёта/обработчика и моделирование миллиона голосов. Рабочие игровые записи не создавались ради проверки. Подтверждение публикации фронтенда и ссылки на деплой фиксируются в описании PR #41. Правила, обслуживание и ограничения — [THIS_OR_THAT.md](THIS_OR_THAT.md).


## GAME-03 — Time Attack

Дата: 2026-10-19 (Asia/Nicosia). Владелец согласовал реализацию, тестирование и публикацию рекомендованной гонки с фиксированным временем. Easy/Medium/Hard: 120/90/60 секунд; +2 за правильный ответ, −1 за ошибку, пропуск −3 секунды, отрицательный счёт сохраняется. Один смешанный банк, без повторов, одинаковое соотношение сложностей; начало с Movie Stills и Actors. Отдельные рекорды, top 10 + собственное точное место; при равных очках ниже время до последнего принятого ответа, формирующего итоговый счёт. Гости играют без переноса результата в аккаунт, сервер отвечает за часы/очки/пропуски/восстановление. Бонусы серий и Time Bank не входят в первый выпуск.

Правила, крайние случаи, серверные контракты и проверки — [TIME_ATTACK.md](TIME_ATTACK.md). Реализация — [PR #40](https://github.com/ivoshchikov/movie-quiz/pull/40); фактическое состояние CI и публикации фиксируется в его блоке release verification. Обычная игра и Daily сохраняют прежние правила и рекорды.

# Решения Hard Quiz

## SEO-07 / U03 — доступность Horror 2026 перед Halloween

Дата: 2026-10-24, Asia/Nicosia. Владелец поручил выполнить обновление существующей статьи, включая проверку и обычный выпуск на сайте.

- Добавить отдельную таблицу выбранных маршрутов просмотра всех семи фильмов в США и ссылку в оглавлении; явно отличать подписку, цифровую аренду/покупку и кинотеатры. Не публиковать цены, обещания бесплатного просмотра или неподтверждённые даты перехода между сервисами.
- Использовать официальные страницы студий и сервисов. Ограничение региона фиксировать в редакционной записи; отсутствие доступа не означает отсутствие фильма. Не выдавать запись Netflix без подтверждённого региона за предложение для США. Не использовать неработающую прямую ссылку Primate из руководства Paramount+.
- Сохранить список, кадры, URL и исходную дату. Указать 24 октября как содержательное обновление просмотра; исходный отбор и критическое исследование сохраняют cutoff 12 октября.
- Проверить HTML без JavaScript, даты/schema/canonical/sitemap/RSS, ссылки, оглавление и таблицы на телефоне; публикацию подтверждать по совпадающей production-версии и автоматическому SEO workflow. Результат фиксируется в PR и существующих планах.

## SEO-07 — обновления November и Whalefall (U01/U02)

Дата: 2026-10-23. Владелец поручил применить две подготовленные редакционные правки и вернуть план с отмеченными пунктами.

- Hexed: заменить прежнее Not Yet Rated на PG по [Disney](https://movies.disney.com/hexed). Whalefall: обновить раздел просмотра по [20th Century Studios](https://www.20thcenturystudios.com/movies/whalefall): идёт в кинотеатрах США, есть билетные ссылки, PG-13; дата подписочного стриминга не объявлена на этой странице.
- Сохранить URL и исходные даты публикации; обозначить содержательное обновление через `modified: 2026-10-23`. Разделить первоначальную проверку всех источников и повторную проверку только этих сведений. Новые статьи и полный аудит календаря остаются отдельными задачами.
- Выпуск — отдельная ветка `fix/blog-viewing-updates`, проверка сборки и каталога, CI и подтверждение соответствующего production. Доказательства фиксируются в PR; итоговые статусы — в контент-плане и SEO-роадмапе.

## SEO-06 — мобильная скорость и адаптивные изображения

Дата: 2026-10-23, Asia/Nicosia. Владелец поручил пропустить этап 5 и выполнить этап 6 SEO-роадмапы в существующем порядке реализации, проверок и выпуска. Страницы о проекте и редакции отложены.

- Сравниваем опубликованные главную и September 2025 на одинаковой мобильной конфигурации Lighthouse, по трём прогонам и медианам. Лабораторные результаты отделяем от полевых Core Web Vitals; отказ PageSpeed API по квоте не трактуем как оценку скорости.
- Существующие 16 постеров архивных календарей и пример обычной игры получают локальные уменьшенные WebP и адаптивную разметку. Исходные изображения, источники, подписи, alt, URL статей, даты, правила игры и рабочие записи сохраняются.
- Первый видимый cover сохраняет eager/high priority, остальные обложки и постеры lazy; обработка ошибок и прежние визуальные пропорции остаются.
- Изменения подготовлены в `feat/seo-mobile-images`; CI, merge, фактическая публикация и замеры после выпуска имеют отдельные подтверждения в PR. Подробности: [seo/mobile-performance-2026-10-23.md](seo/mobile-performance-2026-10-23.md).

## SEO-04 — главная и страницы режимов

Дата: 2026-10-22, Asia/Nicosia. Владелец поручил выполнение этапа 4 согласованной SEO-роадмапы: улучшить объяснение продукта, заголовки, метаданные и внутренние ссылки с проверкой мобильного интерфейса и игровых переходов. Публикация входит в согласованный порядок работы.

- Сохраняем общий переключатель и компактные иллюстрации UI-14. Главная получает Movie & Actor Quiz и короткое описание кадров/фото и гостевого Classic. Каждый прямой маршрут описывает собственный режим и его условия старта.
- Обычные ссылки связывают `/`, `/time-attack`, `/this-or-that`, `/daily`; правила Daily доступны по существующему якорю. Навигация сама не начинает игру. Во время активной Daily и сохранения результата дополнительные ссылки скрыты.
- Тексты UI и пререндеринга берутся из общего pageMetadata. Canonical и адреса сохраняются; игровые страницы остаются noindex. Расширенные SEO-тексты, новые игровые правила, SQL и изменения авторизации в этот этап не входят.

Реализация: `feat/seo-game-landings`. Результаты проверок и подтверждение production фиксируются в PR, а эффект на поисковый трафик оценивается отдельно после обработки данных.

## GROW-02 — настройка GA4 и выпуск аналитики v2

Дата: 2026-10-18 Asia/Nicosia. Владелец прямо поручил войти в GA4, отключить автоматические просмотры истории, повторить проверку и выпустить аналитику. Эта запись уточняет историческое ограничение выпуска ниже.

- Сверены ресурс 501658455, web stream 12044923441, hard-quiz.com и measurement ID G-Q0QH7XCD8B. Отключена только опция history pageviews; загрузка страниц и прочая Enhanced measurement сохранены. Повторно открытая настройка подтверждает сохранённое состояние.
- Свежий реальный tag в изолированном тесте дал 4 ручных и 4 исходящих просмотра, включая Back; прежний дополнительный автоматический просмотр исчез. Игровой payload подтверждён отдельно: 1 старт, 1 первый ответ, 3 ответа, 1 qualified play, 1 итог. Серверные session/round ID не отправляются. Проверки транспорта перехватывают сбор; фактический приём Google требует отдельного диагностического подтверждения.
- Созданы 9 event-scoped custom definitions: `analytics_version`, `game_mode`, `criterion`, `article_slug`, `outcome`, `reason`, `is_logged_in`, `category_id`, `difficulty_id`. Высококардинальные `run_id` и `cta_id` не регистрируются. `qualified_play` отмечен ключевым после подтверждения доставки: один раз на событие, без денежной ценности по умолчанию. Это число попыток, не людей и не рекламный доход; новая настройка влияет на будущую трактовку engaged sessions.
- Обычные документы не передают `debug_mode`; только явный `?debug_mode=1` включает его. Google не отключает отладку значением false; регрессия проверяет вход в debug и полную загрузку обычного документа. В DebugView подтверждены qualified_play и параметры version=2, mode=normal, criterion=three_answers, исходная статья. Диагностические tag-запросы пересланы collector после изолированного fixture-прогона; нативная доставка с production проверяется отдельно.
- QA-диагностика должна иметь `utm_source=qa`, `utm_medium=internal`, `utm_campaign=grow02_release_check_20261018`, debug mode и исключаться из оценки внешних когорт. Браузерные CI-тесты по-прежнему не отправляют события Google и не пишут игровые результаты в production.
- PR #34 объединён с актуальным main 9d6eb07 без потери GROW-03/PR #36. Игровые правила, Supabase-схема и Daily America/Chicago не меняются. Подтверждения CI, merge, production и приёма GA4 фиксируются в [PR #34](https://github.com/ivoshchikov/movie-quiz/pull/34), а актуальные ограничения — в [ANALYTICS.md](ANALYTICS.md). Исторические данные не пересчитываются; настоящий OAuth и зрелые D1/D7/R7 остаются отдельными проверками.

## GROW-03 — первое гостевое прохождение

Дата: 2026-10-17 Asia/Nicosia. Владелец поручил проверить, исправить и выпустить пункт №3 на production. Работа в `growth/guest-first-session` от актуального `main`, отдельно от аналитического PR #34.

- Обычный квиз заранее обозначен бесплатным и доступным без аккаунта. Карточка Daily сообщает гостю о входе; вошедшего игрока не просит войти повторно.
- Новые сквозные сценарии на 1440×900, 390×844 и 320×568 проверяют статью → выбор категории/сложности → три ответа → результат → повтор с прежними настройками. Второй путь проверяет гостевой Daily → email-форму → подтверждённую тестовую сессию → первый ник → явный Start → подтверждённый ответ. Вход и выбор ника не начинают попытку.
- Контракты API, правила игры, зависимости и Daily America/Chicago не меняются. Playwright не создаёт реальные письма, профили, результаты или Daily-попытки. Размеры телефонов эмулируются Chromium; это не проверка физических устройств или настоящего Google OAuth.
- Прежний тест границы Chicago midnight фиксирует часы до загрузки fixture, чтобы нагрузка браузера не пересекала полночь до начала самой проверки. Такое же тестовое исправление было подготовлено в PR #34; игровое время оно не меняет.

Отдельный найденный блокер GROW-02: настоящий настроенный Google tag отправил 4 `page_view` при 3 ручных SPA-событиях. Исходящие обращения были перехвачены до Google. Согласно [документации Google](https://developers.google.com/analytics/devguides/collection/ga4/views), `send_page_view=false` не отключает history Enhanced measurement; требуется настройка web stream. Windsor подтвердил чтение свойства Hard Quiz, но вернул пустой список GA4 write actions. До изменения настройки и повторной проверки PR #34 не сливается; новые внешние когорты по v2 ещё не объявляются доступными. Это не блокирует отдельный выпуск гостевого интерфейса. Результаты CI и production проверяются и фиксируются в PR текущей ветки.

## GROW-02 — минимальная аналитика привлечения

Дата: 2026-10-16 Asia/Nicosia. После проверки исходного снимка владелец поручил реализацию текущего пункта. Изменение подготовлено в `growth/analytics-funnel`; рабочий сайт и настройки свойства GA4 этим этапом не публикуются. Полный контракт и ограничения — [ANALYTICS.md](ANALYTICS.md).

- Содержательная игра для первого сравнения каналов: три принятых явных выбора обычной игры или подтверждённый ответ Daily. Таймауты показываются отдельно, игровые правила/очки не меняются. Короткие Hard-попытки учитываются дополнительными показателями.
- Используется отдельный случайный аналитический run ID; серверные session/round ID, токены, email, ники и тексты ответов в GA4 не передаются. Повторы подтверждённых ответов/результатов устраняются в пределах клиентского контекста; межустройственная exactly-once гарантия не обещается.
- Статья → игра связывается внутренним CTA ID в одной вкладке до 30 минут, без внутренних UTM. Continue Daily отличается от нового старта. Share on X фиксирует только намерение; новая Share/Copy-функциональность остаётся GROW-06.
- Рабочий трафик владельца, admin и preview исключается; для гостевого QA есть сохраняемый `?analytics=off`. Google tag и ручной page_view защищены от повторных эффектов. Отдельную настройку автоматических history pageviews самого GA4 и фактическую доставку требуется проверить при выпуске с подходящим доступом.
- Снимок GA4 до выпуска не пересчитывается задним числом. Единственный пользователь с quiz_answer и accounts.google.com referral остаются историческими наблюдениями, а не доказанными диагнозами. Доступ к отчётам GSC подтверждён; URL Inspection, D1/D7/R7 и рекламная доходность остаются открытыми данными.

## UI-01 — сбалансированная главная

Дата: 2026-10-05.
Статус: реализовано в `feat/balanced-homepage`; публикация проверяется отдельно по статусу Vercel и сайту.
Основание: владелец выбрал вариант «Сбалансированный» и поручил самостоятельно перенести его на главную.

- Главная содержит короткое вступление, форму запуска квиза, компактный Daily Challenge и одну ссылку на статью.
- Основная кнопка запуска выделена фиолетовым; Daily остаётся вторичным действием.
- Навигация: Play, Daily, Leaderboard, Blog. Правила доступны в футере.
- Публичный рейтинг расположен на `/leaderboard`; личные рекорды — на защищённой `/profile`.
- На момент выпуска главной меню содержало смену ника, выход и Admin. Решением UI-05 ниже смена ника удалена; выход и Admin сохраняются.
- `All movies` отображается как `Movie Stills` в новом интерфейсе; идентификаторы и названия в базе не меняются.
- Главная показывает категории с вопросами. Новые категории появляются автоматически после наполнения банка.
- Таймер и жизни берутся из `difficulty_level`. Запуск доступен после проверки вопросов для выбранной пары.
- Игровые правила, сохранение результатов, Daily и его часовой пояс `America/Chicago` остаются существующими.

Выбор этого интерфейса не утверждает новые игровые режимы или миграцию данных.

Главная опубликована: PR #6, production main `57e493c171b6387f4c8996bc0c25fcdb4877457a`.

Проверки реализации: сборка Vite с генерацией RSS/sitemap, TypeScript, ESLint новых и переработанных компонентов, Playwright на локальных ответах Supabase. Фактическое состояние выпуска фиксируется в pull request и статусах соответствующего commit.

## PLAY-01 — компактная обычная игра, пункт UI-01 дорожной карты

Дата: 2026-10-06.
Статус: реализовано в `feat/compact-game-screen`; публикация подтверждается отдельно статусом Vercel и проверкой production.
Основание: владелец поручил реализацию согласованного обсуждения `/play`, тестирование и выпуск на production.

- Цель — максимальный счёт; четыре ответа, +1 за правильный, ошибка/таймаут расходуют жизнь. Уровни, их время и жизни берутся из существующей базы.
- Один игровой блок в стиле сбалансированной главной. На экране игры остаются бренд и Exit quiz; обычная навигация и футер скрыты.
- Изображение показывается целиком через `object-fit: contain`, в том числе вертикальное. Высота блока учитывает доступное окно; для низких и горизонтальных экранов предусмотрены отдельные компоновки.
- Вопрос начинает отсчёт после загрузки настроек, вариантов и изображения. Во время загрузки и проверки ответа кнопки недоступны. Повторное нажатие или клавиша не создают повторный ответ.
- Дедлайн основан на `Date.now()`: смена вкладки не ставит вопрос на паузу. Неуспешная проверка API сохраняет выбранный ответ и допускает повторную проверку без штрафа за сбой сети.
- Автоматический переход: 900 мс после правильного ответа, 1800 мс после ошибки/таймаута. Запись статистики не задерживает переход.
- После ошибки или истечения времени правильный ответ не выделяется и не сообщается. Подсвечивается только выбранный ответ, если он был дан.
- Все вопросы без повторов запрашиваются через существующий `get_question` с `p_exclude_ids`. Пустой начальный банк и исчерпанный банк различаются. Исчерпание с оставшимися жизнями заканчивается поздравлением.
- Общее время по-прежнему считается по часам от начала сеанса, включая загрузку вопроса и обратную связь; подпись — Elapsed.
- Exit quiz и бренд открывают подтверждение с судьбой результата. Назад в браузере также требует подтверждения; обновление/закрытие используют штатное предупреждение браузера, если он его поддерживает.
- Подтверждённый выход, уход со страницы, обновление и закрытие завершают сеанс. Итоговый счёт и время фиксируются один раз. Восстановление страницы ведёт к результату, без продолжения игры.
- Итог хранится на устройстве. Для вошедшего пользователя отправляется существующий `upsert_user_best`; правила обновления личного рекорда на сервере не меняются. Гостевой результат остаётся на устройстве и не записывается в чужой аккаунт после входа.
- При уходе страницы отправка использует `fetch` с `keepalive`. Перед запросом итог помещается в локальную очередь. При сетевом сбое повторная отправка выполняется после возвращения онлайн/входа/открытия сайта, только для исходного user ID, с неизменными счётом и временем.
- Наличие RPC не считается проверкой серверной защиты результатов. SQL, RPC и RLS не изменялись; сохранение через браузер требует доступного хранилища. Принудительное завершение процесса браузера не гарантирует выполнение `pagehide`; собственная вкладка восстанавливает последний контрольный снимок при повторной загрузке документа.

В выпуске PLAY-01 изменения `/result` ограничивались причинами завершения, поздравлением, временем, статусом сохранения и повторным запуском. Полное обновление UI-02 согласовано отдельно и описано в RESULT-01 ниже.

Игра опубликована: PR #7, production main `214766435ccbb480cf2fbeea40bcb45b7d79e9a2`.

6 октября владелец отложил добавление Leaderboard и любых ориентиров лидеров на `/play`. Экран игры сохраняет существующую композицию; к идее можно вернуться отдельным обсуждением.

## TECH-01 — чистый lint и регрессионные проверки

Дата: 2026-10-06.
Статус: опубликовано через PR #8; production main `7408b8fd1a51d9c00a4b8f115863b92e74144372`. Успех Vercel и работа гостевой игры проверены после публикации.
Основание: владелец поручил исправить все ошибки проверки качества кода и убедиться в штатной работе сайта и игры.

- ESLint проверяет актуальный код, включая `frontend/api/`. Архив `exports/`, сгенерированные `.cache/`, `dist/` и отчёты тестов исключены; архивные копии не изменяются.
- `npm run lint` требует ноль ошибок и предупреждений. Правила TypeScript, React Hooks и Fast Refresh сохраняются.
- В API типизируются используемые клиентом профили, серии Daily и история администратора. Неиспользуемые ответы RPC без проверенной структуры представлены `unknown`, а не выдуманными полями. Сигнатуры RPC, SQL, RLS и правила записи данных не меняются.
- Контексты авторизации и галереи вынесены из файлов компонентов. Существующий импорт `useAuth` сохраняется. При смене статьи галерея создаётся заново и не переносит постеры из предыдущей публикации.
- GA имеет типы команд и параметров. Очередь сохраняет официальный формат Google `Arguments`, подтверждённый браузерным тестом; для этой единственной строки документировано исключение `prefer-rest-params`, без глобального отключения правила.
- CI дополнительно проверяет lint, TypeScript и production-сборку с генерацией RSS/sitemap. HTML-отчёт Playwright не запускает сервер после неуспешных тестов.
- Браузерные проверки авторизации, профиля, Daily, админки и галереи используют локальные ответы API. Тестовый Google tag заглушён; тестовые события не отправляются в Google.

Игровые правила, макет `/play`, часовой пояс Daily и зависимости сохраняются. Это техническое исправление, не внедрение остальных пунктов UI-дорожной карты.

Локальная проверка: ESLint — 0 ошибок / 0 предупреждений, `npm run typecheck` и `npm run build` проходят, все 45 Chromium E2E проходят, `git diff --check` чистый. В сборке остаются информационные предупреждения о возрасте Browserslist и размере общего JS-бандла; обновление зависимостей и разделение бандла не входят в этот выпуск. Реальные действия OAuth/письма и записи в production проверками не выполняются.

## RESULT-01 — результат игры, пункт UI-02 дорожной карты

Дата: 2026-10-06.
Статус: опубликовано через PR #9 (`6750105cc063dfd3d80c4f5b1c8c223f2fa19f53`). Оба CI workflow и production-деплой Vercel успешны; реальная гостевая игра, результат, повторный запуск и переход к рейтингу нужного режима проверены после публикации.
Основание: владелец согласовал все пункты обсуждения /result и поручил внедрение, тестирование и публикацию.

- Компактная карточка в стиле главной с категорией и сложностью, крупным счётом и подписью point/points, Quiz duration и личным рекордом вошедшего пользователя. Процент точности не добавляется.
- Основные действия — Play again с теми же настройками и Back to home. View leaderboard открывает рейтинг той же категории и сложности; переданные фильтры проверяются по каталогу.
- Заголовок при досрочном завершении — Quiz ended. Выход, уход, обновление и закрытие завершают сеанс; переключение вкладки сохраняет работающий таймер.
- За прохождение всего банка с оставшимися жизнями показывается All questions completed!; это не означает отсутствие ошибок. Правильные ответы после ошибок/таймаутов не раскрываются.
- Рекорд сравнивается до отправки и проверяется после подтверждения сервера. Первый рекорд имеет отдельную подпись; New personal best появляется только при подтверждённом улучшении. Неизвестные данные не считаются отсутствующим рекордом.
- Состояния сохранения — Syncing, подтверждённая синхронизация, локальный гостевой результат, ошибка с Retry. Гостевой результат хранится в localStorage, не попадает в рейтинг и не переносится в аккаунт после входа. Сервер по-прежнему хранит личные рекорды.
- При запрете браузерного хранилища результат остаётся видимым в текущем документе, с честным сообщением. Автоматическая и ручная отправка сохраняют исходные счёт, время и владельца. Поздний ответ старой попытки не перезаписывает свежую.
- Повторное открытие обозначается Last quiz result; отсутствие результата — No result yet и Start a quiz. Проверяются загрузка авторизации, смена пользователя и повреждённые данные.
- Мобильные кнопки располагаются вертикально. Длинный экран допускает естественную прокрутку; содержимое и действия доступны, горизонтального выхода нет. Сохраняются видимый фокус и клавиатурный запуск.

Проверки: 70 Chromium E2E, typecheck, production-сборка и ESLint без ошибок/предупреждений. SQL, RPC-контракты, RLS, зависимости, игровые правила и часовой пояс Daily не меняются. Следующее обсуждение — UI-03 /daily; остальные пункты остаются предложениями.

## RESULT-02 — стабильная инициализация фильтров

Дата: 2026-10-06. Исправление подготовлено в `fix/quiz-filter-control` после проверки UI-02 на production.

При загрузке каталога `RadioGroup` сначала получал `undefined`, а затем выбранный ID. Headless UI сообщал в консоль об изменении uncontrolled → controlled. Общий `QuizFilters` теперь использует явное `null` для отсутствующего выбора, оставаясь управляемым с первого отображения. Выбранные ID, фильтры из URL и игровые правила сохраняются.

Существующий браузерный сценарий перехода к рейтингу, обновления страницы и смены сложности дополнен проверкой отсутствия ошибок консоли и исключений. До исправления он воспроизводил четыре предупреждения, после исправления проходит.

RESULT-02 опубликован через PR #10 (`4ace47e19ef55941f24116ce790feffb47f8d3de`); CI, Vercel и повторная проверка production успешны.

## DAILY-01 — Daily Challenge, пункт UI-03 дорожной карты

Дата: 2026-10-07.
Статус реализации: `feat/daily-screen`. Публикация проверяется отдельно по соответствующим PR, CI, Vercel и действующей странице.
Основание: владелец согласовал все 12 рекомендаций Daily, включая исправление ошибок, мобильную версию и существующий порядок внедрения/проверки/выпуска.

- Один центральный блок в стиле главной, `/play` и `/result`. Рейтинг свёрнут и отсутствует во время вопроса.
- Daily играется только после входа; гостю даны понятные правила, настоящая кнопка входа с возвратом и ссылка на обычную гостевую игру.
- Просмотр не начинает попытку. Start Daily появляется после проверки статуса и подготовки вопроса; таймер и ответы запускаются после картинки и успешного `start_daily_session`. Ник выбирается заранее.
- Answer time считается отдельно для даты Daily по абсолютным часам и фиксируется при выборе. Новый день Chicago — новый таймер с нуля, правильный ответ продлевает только серию. Существующие RPC и поле `time_spent` сохраняются.
- Четыре равнозначных ответа, клавиши 1–4, целая картинка любой пропорции. После ошибки правильный вариант не раскрывается.
- Выбор, отправка и подтверждённый результат разделены. Сбой сохраняет неизменные ответ, дату и время; Retry сначала читает сервер. Итог показывает только подтверждённые сервером правильность и время, не исчезает после сохранения и обновляет серию.
- Можно вернуться к незавершённой попытке в тот же день на том же устройстве, при доступном хранилище. Таймер не останавливается в фоне/при выходе. Закрытие не считается неверным ответом; неполученный ответ не отправляется автоматически. Между устройствами восстановление клиентского начала не обещается.
- Leave Daily и Back объясняют судьбу попытки. Refresh/закрытие используют штатное предупреждение браузера. Неподтверждённый уже выбранный ответ не переносится на следующий день; можно повторить его запись для исходной даты или открыть сегодняшний Daily.
- Честные ошибки статуса, пустого/некорректного вопроса, изображения, запуска, сети, таймаута запроса, статистики, рейтинга и localStorage имеют восстановление. Смена аккаунта и поздние ответы изолированы. Web Locks и серверная перепроверка уменьшают повторные запросы между вкладками.
- Личная статистика компактна: Current streak / Best streak в днях, число правильных Daily ниже. Рейтинг сохраняет Active today / All-time best, 5/20 строк, собственную строку и Retry.
- Следующее задание показывается обратным отсчётом до полуночи America/Chicago с корректным DST. Мобильные экраны и клавиатурный фокус проверены; Share on X содержит дату и общий результат без ответа.

Локальная проверка: 112 Chromium E2E (42 новых Daily), ESLint — 0 ошибок / 0 предупреждений, TypeScript, production-сборка и `git diff --check` проходят. Тестовый API изолирован, тестовые попытки и рекорды в production не записываются. SQL/RLS/серверные определения не получены, не меняются и не объявляются проверенными. Действующие серверные правила одной попытки сохраняются.

После Daily следующим самостоятельным пунктом стал UI-04 `/leaderboard`, согласованный ниже. Остальные предложения не входят в согласование Daily; Leaderboard внутри `/play` остаётся отложенным.

## LEADERBOARD-01 — публичный рейтинг, пункт UI-04 дорожной карты

Дата: 2026-10-07.
Статус: опубликовано на https://hard-quiz.com/leaderboard. Реализация подготовлена в `feat/leaderboard-screen`; выпущенный commit — `aed9bcf4888970159f610c8b2e2bdffe5490549f`.

- Один компактный блок: заголовок, короткие фильтры, рейтинг, личный рекорд и Play this quiz. Категории на телефоне — select, сложность — доступные кнопки. Фильтры записываются в URL и восстанавливаются при reload / Back / Forward; посторонние параметры сохраняются, неверные ID исправляются через replace.
- Показаны до 10 / 20 участников, с фактическим числом строк и без выдуманного общего числа игроков. RPC получает одну дополнительную строку для проверки наличия следующей части. Первые три места обозначаются компактными цветными номерами; счёт важнее времени, длинные имена переносятся целиком.
- Quiz duration сохраняет текущую длительность обычного сеанса: целые секунды от `startedAt` до завершения, включая загрузки, обратную связь и время в фоне. Итог фиксируется в `elapsedSecs`, отправляется существующим `upsert_user_best.p_time`, считывается как `user_best.best_time` / `get_leaderboard.best_time`. Метод подсчёта не меняется. Пояснение доступно в How ranking works.
- Список сохраняет порядок существующего RPC, включая равенства. SQL-функция не предоставлена; направление сравнения времени и правила равенства не объявляются проверенными и не заменяются клиентской сортировкой.
- Вошедший пользователь видит подтверждённый личный рекорд выбранного сочетания с отдельными загрузкой, ошибкой и Retry. Публичный список не зависит от успешности личного запроса. Смена владельца исключает старые личные данные. Подтверждённое сохранение обычной игры обновляет соответствующие рейтинг и рекорд.
- Собственная строка помечается только при наличии совпадающего `user_id` в ответе. Публичное чтение production RPC 7 октября подтвердило поля nickname / best_score / best_time / updated_at без `user_id`. Совпадение никнейма не используется как доказательство личности; личная карточка работает через существующий фильтр user_best по user ID.
- Доступность игры читается отдельно для категории + сложности. Пустой доступный рейтинг приглашает поставить первый рекорд; пустой недоступный квиз поясняет выбор другого сочетания; исторические результаты остаются видимыми при нулевом числе вопросов. Неизвестный count считается ошибкой, а не нулём. До проверки Play this quiz недоступен.
- Гостю доступны просмотр и обычная игра. Компактное приглашение войти возвращает в тот же URL; старые гостевые результаты не переносятся в аккаунт и не публикуются. Результаты Daily остаются на Daily.
- Чтение каталога, рейтинга, доступности и личного рекорда ограничено таймаутом; ошибки повторяются независимо. Поздние ответы не заменяют выбранный режим или владельца. Во время загрузки сохраняется высота предыдущей таблицы. Мобильные строки показывают время под никнеймом, без уменьшения основного текста до 12 px и без горизонтальной прокрутки; подписи, клавиатура и видимый фокус сохраняются.

На итоговом коде прошли все 142 Chromium E2E, включая 30 сценариев рейтинга. ESLint — 0 ошибок / 0 предупреждений; TypeScript, production-сборка и `git diff --check` проходят. Проверены семь размеров экрана, URL / Back / Forward, ошибки и таймауты API, устаревшие ответы, личные данные, клавиатура и путь фактической длительности от завершения игры до рейтинга. GitHub Actions CI (run `37656140053`) и Playwright Tests (run `37656139886`) для выпущенного commit завершились успешно; Vercel подтвердил успешное развёртывание. После восстановления работы повторно сверены main и эти статусы; новый интерфейс и переключение категорий проверены на production. Авторизованные сценарии проверены изолированными E2E, без тестовых записей в рабочую базу.

Создание PR через GitHub-коннектор блокировалось его внутренней ошибкой; доступные Git data операции работали. Выпуск завершён обычным fast-forward обновлением main с проверкой ожидаемого предыдущего SHA, без force push. Защита main не была включена; основной код предварительно прошёл весь локальный набор. Успех GitHub Actions, Vercel и работа опубликованной страницы подтверждены отдельно. Документационное уточнение статуса не меняет код приложения.

## GAME-DATA-01 — точное место и правила равенства в рейтинге

Дата: 2026-10-07.
Статус: отложено владельцем до отдельной работы над данными и логикой игры.

Вернуться к серверному расчёту точного места текущего пользователя среди всех участников выбранных категории/сложности, включая пользователей за пределами top 20. Получить определение get_leaderboard, проверить порядок при равных счёте и времени, устойчивость сортировки и смысл общего/раздельного места. Добавить надёжный идентификатор строки для выделения You. Точный rank нельзя вычислять по частичной выдаче или никнейму.

Существующий user_best уже связывает результат с user_id. Изменение схемы базы или самой механики может не потребоваться; сначала исследовать расширение серверного чтения/RPC и соответствующих прав. В UI-04 миграция и изменение SQL/RLS не выполняются.

## UI-05 — личные рекорды и неизменяемый ник в интерфейсе

Дата: 2026-10-07.
Статус: реализовано в `feat/profile-screen`; CI, merge и production проверяются отдельно при выпуске.
Основание: владелец согласовал 12 пунктов аудита профиля и поручил реализацию, тестирование и выпуск. Смена ника отклонена и должна отсутствовать в интерфейсе.

- `/profile` — одна центральная карточка в стиле обновлённых страниц. Подтверждённый ник и буквенный аватар идентифицируют игрока без публикации email или user ID.
- Смена ника удалена из профиля и меню. Страница `/setup-profile` и окно работают только для первого выбора; существующий ник ведёт на главную. Одна английская форма проверяет 3–20 символов, доступность и подтверждение записи. Ошибка чтения аккаунта не считается отсутствием ника.
- Клиент перед записью повторно читает профиль. Для существующей пустой строки выполняется только PATCH nickname с фильтром `nickname is null`, без изменения avatar_url; отсутствующий профиль создаётся INSERT. Уже заполненный ник и конкурентный первый выбор не перезаписываются. Универсальный upsertProfile удалён. Процент/подчёркивание в проверке доступности трактуются как буквальные символы.
- Рекорды из `user_best` сгруппированы по каталогу и упорядочены по сложности, независимо от порядка updated_at. Показываются число записей, счёт, существующее best_time как Quiz duration и второстепенное Updated; непроверенная дата заменяется прочерком.
- Play again передаёт точные categoryId/difficultyId в существующий /play после чтения точного count. View leaderboard передаёт оба ID в URL. Пустой банк не удаляет исторический рекорд. Неизвестные ID сохраняют нейтральные подписи и не ведут к другому квизу.
- Daily показывает Current / Best streak в днях и View Daily. Никакая игровая попытка не начинается при просмотре. Статистика обновляется после Chicago midnight и возвращения во вкладку. Ошибки не заменяются нулём.
- Запросы аккаунта, рекордов, каталога, Daily и доступности независимы, имеют отмену и таймаут 10 секунд. Данные привязаны к владельцу; поздний ответ другого аккаунта не показывается. При Refresh results подтверждённые записи остаются видимыми, сбой обновления объясняется отдельно.
- Лист рекордов обновляется по подтверждённому RESULT_UPDATED только для исходного user ID; неподтверждённые и чужие события игнорируются. Реальная отложенная отправка результата покрыта E2E.
- Семантические таблицы, заголовки, клавиатура, видимый фокус и цели нажатия не меньше 44 px. На телефоне каждая строка складывается в компактный блок с видимыми подписями.

Следующий отдельный аудит — UI-06 `/how-to-play`. UI-08 теперь касается только первоначального выбора ника; часть его прежних замечаний закрыта этим выпуском.

Проверки UI-05: все 188 Chromium E2E проходят, включая 46 новых сценариев профиля. Проверены семь размеров экрана, клавиатура, сохранение истории, независимые ошибки и Retry, таймауты и поздние ответы, переключение/выход аккаунтов, первоначальный ник и конкурентная запись, Chicago midnight и реальная отложенная отправка обычного результата. ESLint — 0 ошибок / 0 предупреждений; TypeScript, production-сборка с SEO и git diff --check проходят. Тесты используют изолированный API и не записывают результаты в production.

## GAME-DATA-02 — запрет изменения заполненного ника на сервере

Продуктовое правило утверждено владельцем: игрок не меняет однажды выбранный ник. UI и штатные клиентские записи приведены к этому правилу в UI-05. Для запрета произвольного прямого запроса к profiles требуется проверить актуальные SQL/RLS и добавить серверное правило отдельной версионируемой миграцией. Административный SQL-доступ и определения не предоставлены; миграция в production не выполнялась. Удаление кнопки и условный PATCH не объявляются серверной гарантией.

## UI-06 — понятные и актуальные правила /how-to-play

Дата: 2026-10-08.
Статус: реализовано в `feat/how-to-play-screen` и проверено локально; подтверждение публикации фиксируется отдельно в PR, Vercel и общем плане.
Основание: владелец согласовал все 12 пунктов аудита и поручил реализацию.

- Одна центральная карточка в общем графитовом/фиолетовом стиле. Введение описывает кадры фильмов и фотографии актёров; три шага ведут к выбору категории/сложности и одному из четырёх ответов. Start a quiz в начале и конце ведёт на выбор режима, View Daily не начинает попытку.
- Таблица читает существующий getDifficultyLevels / difficulty_level, как главная и игра. Имена, время и жизни не дублируются в тексте. Проверяются структура, уникальность ID, названия, положительное время и целые жизни. Загрузка, пустые настройки, ошибка и 10-секундный таймаут обрабатываются независимо, с Retry; остальные правила доступны.
- Правильный ответ даёт +1 независимо от серии; ошибка и таймаут расходуют одну жизнь, сохраняя счёт. После ошибки правильный ответ не раскрывается; свободного пропуска нет. SQL и игровая механика не меняются.
- Time left — дедлайн отдельного вопроса после загрузки изображения, без паузы при смене вкладки. Quiz duration — время всего настроенного сеанса, включая загрузку, обратную связь и фон; в игре оно называется Elapsed. Ошибка загрузки/проверки не штрафует жизнь.
- Обычный квиз заканчивается при нулевых жизнях, исчерпании банка, выходе или уходе/обновлении/закрытии страницы; возобновления партии нет. Последний результат можно открыть, затем начать новую игру.
- Гостевая игра доступна; результат остаётся на устройстве при доступном хранилище и не переносится в аккаунт после входа. Для личных рекордов и рейтинга нужно войти до запуска. Рекорды разделены по категории и сложности.
- Daily отдельно объясняет один вопрос/ответ в день, обязательный аккаунт, отсутствие лимита, Answer time, серию и полночь America/Chicago. Ссылка открывает страницу с действительным countdown, не start_daily_session.
- Новый `public/how-to-play-game.png` — снимок актуального GameScreen с изолированным примером, собственной SVG-иллюстрацией и образцами ответов. Подпись сообщает, что это иллюстрация. Его можно раскрыть после правил; база не используется для хранения картинки, владельцу не нужно её загружать.
- Метаданные страницы находятся в одном `src/howToPlayMetadata.json`. postbuild создаёт `dist/how-to-play.html` с её title, description, canonical, OG/Twitter до запуска JS; точный rewrite сохраняет /how-to-play, технический .html перенаправляет на этот адрес. Исходные fallback-метатеги переданы под управление Helmet; повторные Twitter-теги удалены, базовый robots управляется React и корректно переопределяется noindex приватных/игровых страниц.
- Семантические списки/таблица, постоянные подписи, клавиатурное раскрытие примера и фокус, цели нажатия не меньше 44 px. Семь размеров от 320×480 до 1366×900, включая горизонтальный экран, проверены с длинным названием сложности без горизонтальной прокрутки.

Проверки итоговой реализации: все 212 Chromium E2E (24 новых сценария инструкции), ESLint — 0 ошибок / 0 предупреждений, TypeScript, production-сборка с RSS/sitemap, метаданные сгенерированного HTML, совпадение ассета и git diff --check. Общая регрессия покрывает игру, результат, Daily, рейтинг, профиль, вход, админку и блог. Тестовые рекорды и рабочие попытки Daily не создавались.

Следующий отдельный аудит интерфейса — UI-07 /login и окно входа.

## SEO-01 — аудит и улучшение SEO всего сайта

Дата: 2026-10-08.
Статус: добавлено в общий план по прямому запросу владельца; полный аудит и его исправления ещё не выполнены.

Отдельно проверить доступность страниц поисковику до/после JS, HTTP-статусы и redirects, canonical и параметры URL, title/description и повторные теги, robots/noindex/sitemap, RSS, OG/Twitter и структурированные данные, внутренние ссылки и статьи, мобильную производительность и изображения. Полученные данные поисковых инструментов использовать при наличии доступа. Итог — приоритетный список подтверждённых проблем, последовательные исправления и проверка production. Точечная работа с метаданными /how-to-play в UI-06 не закрывает эту задачу. GAME-DATA-01 и GAME-DATA-02 остаются отдельными отложенными задачами.

## UI-07 — общий и предсказуемый вход

Дата: 2026-10-08.
Статус: согласован, реализован в `feat/login-experience` и проверен локально. Подтверждение объединения/публикации фиксируется в PR, CI, Vercel и общем плане отдельно.
Основание: владелец согласовал все 12 пунктов аудита и поручил применить, протестировать и выкатить на production.

- Одна компактная карточка в общем стиле и общий LoginForm для /login и окна. Google основной визуальный путь, email без пароля доступен в обоих местах; постоянная подпись Email и Send sign-in link. Гость сохраняет доступ к обычной игре; текст результата объясняет сохранение только следующих игр.
- Успех письма — Check your email с адресом, Spam/Junk, Use another email и ручным Resend link после паузы минимум 60 секунд. Отправка не выдаётся за вход. Повторная отправка автоматически не производится; закрытие/открытие формы и повторный ввод того же адреса сохраняют паузу в памяти.
- Возвращаемые .error Supabase проверяются. Взаимная блокировка способов, синхронная защита дубля, 10-секундный предел и игнорирование поздних ответов. При неопределённом результате отправки совет сначала проверить почту, затем запросить новую ссылку; 429/invalid email/disabled provider и прочие ошибки показываются рядом с формой.
- Возврат только на разрешённые пассивные внутренние страницы. Фильтры и обычные якоря сохраняются; /play, неизвестные/внешние адреса и циклы входа исключаются. URL-намерение переживает reload, provider получает полный callback-адрес. Одноразовый fallback имеет срок один час, не доверяет старой записи и не навязывает маршрут существующей сессии. Ошибка storage не блокирует основной путь. Токены и коды исключены из return URL, canonical и аналитики.
- Сессия проверяется отдельно от гостя с ограниченным ожиданием и Retry sign-in check. Реальный auth fetch, включая тело ответа, получает AbortController и 10-секундный предел; Timeout/Retry отменяет зависшее чтение, позволяя memoized initialize/refresh SDK восстановиться, без удаления действующей сессии из-за сети. Обычные REST/RPC запросы не меняются, logout 204 обрабатывается. Истёкшая ссылка, отмена OAuth и прочие callback-ошибки объясняются без сырых деталей. Успешный вход закрывает Dialog; уже вошедший пользователь покидает /login на безопасный целевой маршрут. Первоначальный ник возвращает туда же; повторная смена запрещена штатным UI. Игровые попытки при возврате не создаются.
- Email-клавиатура, постоянные подписи, Enter, alert/status, фокус на подтверждении, Escape/Cancel и восстановление фокуса; scroll при малой высоте/клавиатуре. noindex/canonical и остальные метаданные /login доступны в первом HTML через общий JSON и postbuild; технический .html перенаправляется на /login, sitemap не включает вход.

Проверки итоговой реализации: 264 Chromium E2E (52 новых сценариев входа), ESLint 0 ошибок/0 предупреждений, TypeScript, production-сборка с RSS/sitemap, сгенерированные метаданные и git diff --check. Семь размеров от 320×480 до 1366×900, обе формы, длинные данные, ошибки/таймауты, подтверждённая сессия, отсутствие автоматической игры и общий прежний набор. Тестовые письма/рекорды/попытки Daily в production не создавались.

Публичная конфигурация Supabase подтверждает enabled Google/email, signup и обязательное email-подтверждение. Она не подтверждает SMTP, шаблон/доставку реального письма, полный redirect allowlist или реальный Google-вход. Эти проверки требуют соответствующего доступа/контролируемого аккаунта и остаются явно непроверенными. SQL/RLS/RPC/зависимости этим выпуском не меняются.

Следующий отдельный аудит — UI-08 первоначального выбора ника. Его возврат частично улучшен в UI-07, но полный оставшийся аудит не закрыт. GAME-DATA-01/02 и SEO-01 сохраняются отдельно.


## UI-08 — первоначальный выбор ника

Дата поручения: 2026-10-08. Статус: согласовано владельцем, реализовано и проверено в `feat/nickname-onboarding`; подтверждение публикации фиксируется отдельно в PR, Vercel и общем плане. Владелец утвердил все 12 пунктов аудита и выпуск. Запрет смены однажды выбранного ника сохраняется.

- Общая компактная карточка для /setup-profile и окна, исправленная тема портала, прокрутка низких экранов. Одна форма объясняет публичность и неизменяемость, показывает 3–20 символов, trimmed preview, постоянную подпись и явные ошибки.
- Предварительная проверка доступности после 400 ms без ввода, с отменой старого запроса и таймаутом 10 s. ilike трактует wildcard как буквальные символы. Ошибка не означает доступный ник; при Save and continue выполняется повторная проверка.
- Сохранённые данные профиля общие для страницы/окна/шапки. Подтверждённая запись принимается сразу и не отменяется старым чтением. INSERT/условный PATCH не перезаписывают выбранное имя или аватар. Конкурентный результат поясняется фактическим подтверждённым ником.
- Потерянный ответ после записи сначала проверяется чтением. При неизвестном результате доступен Check saved nickname без новой записи. Запросы ограничены 10 s каждый; повторный submit и закрытие во время операции блокируются, смена владельца отменяет поздние клиентские действия.
- Гость и неизвестная сессия различаются. Retry sign-in check и Retry profile независимы от нового выбора. Safe return сохраняет целевой URL и фильтры, исключает внешний адрес и автоматический старт. choose_nickname=1 переносит явное намерение первоначальной настройки через обычный callback, в том числе новую вкладку; после проверки он потребляется и исключается из canonical/аналитики.
- Choose later уважает отмену. Автоматический показ один раз за сессию для /, /daily и /profile; блог и правила открываются без навязанного окна. Вернуться к первому выбору можно из меню/профиля/Daily. Черновик принадлежит одному user ID, сохраняется между формами и reload, при отказе storage остаётся в памяти. Старый безымянный pre_nickname не переносится на аккаунт.
- setup-profile.html получает собственные метаданные/noindex в первом HTML; /setup-profile.html возвращает 301 на публичный адрес, sitemap страницу не содержит. Клавиатура, фокус/возврат, подписи, статусы, 16 px поле, 44 px действия и прокрутка работают в обеих формах.

Проверки: 323 Chromium E2E (59 новых UI-08), lint без ошибок/предупреждений, TypeScript, production/SEO build, визуальная проверка обеих форм и git diff --check. Все записи аккаунтов, результатов и Daily в тестах изолированы от production. Публикация и production HTTP проверяются отдельно перед объявлением выпуска.

GAME-DATA-02 остаётся открытым: клиентские проверки не заменяют серверный запрет прямой смены и атомарную уникальность. Актуальных SQL/RLS и административного доступа нет; миграций не было. API/RPC-контракты, зависимости, игра, сохранение рекордов и America/Chicago сохраняются. Следующий пункт — UI-09 /blog; SEO-01 — отдельный общий аудит.


## UI-09 — список статей /blog

Согласовано владельцем 2026-10-09 (Asia/Nicosia): все 12 предложений, тестирование и production-публикация. Реализовано в `feat/blog-index`; подтверждение CI/merge/Vercel записывается при выпуске в PR и общем плане.

- Компактный блок в общем стиле, точное описание содержимого и один CTA после списка: обычный квиз / либо Daily /daily, без автоматического старта.
- Полная карточка — одна доступная нативная ссылка. Один основной topic, полный заголовок, excerpt, дата и приблизительное чтение; метаданные закреплены снизу.
- Три отдельные обложки вместо 16 фоновых изображений; 16:9, async/lazy, конечная цепочка fallback. Для подборок используются существующие постеры, а отсутствующие cover.webp больше не объявляются обложками. Реальные GET обложек и OG — 200 image/webp.
- Только непустые темы с короткими подписями и счётчиками; исходные topic keys и канонические теги сохраняются. Тема в URL переживает reload/Back/Forward; проверенный history state сохраняет возврат из статьи и связанных материалов. Неизвестная тема показывает все статьи, пустая известная — пояснение и Show all articles. При трёх публикациях поиск/пагинация не нужны.
- Подборки имеют явный 2025 archive, evergreen-разбор не архивируется по дате. Формат даты общий en-US/UTC, без изменения настоящей даты. Postbuild блокирует некорректные slug/date/topic/readingMinutes/archiveYear/HTTPS image URL; клиентский fallback не вызывает исключение.
- blogMetadata.json — источник title/description/canonical/OG/Twitter. blog.html содержит CollectionPage + ItemList и нативные ссылки на все статьи до выполнения JS; Vercel отдаёт его на /blog и перенаправляет технический .html. Фильтры не создают отдельные canonical-страницы; JSON-LD описывает полную коллекцию. Общий SEO-аудит остаётся SEO-01.
- Кнопки и действия минимум 44 px, aria-pressed/aria-live, клавиатура/фокус/reduced motion, полный заголовок и отсутствие горизонтального переполнения на телефоне.

Проверки: 351 Chromium E2E (28 новых UI-09), ESLint 0 ошибок/предупреждений, оба TypeScript-проекта, production/SEO build, git diff --check, визуальная проверка desktop и телефонов. Все изменяющие API в тестах изолированы. Тела статей, их оглавления/теги/связанные материалы — отдельный UI-10; здесь исправлены только необходимые для списка обложки, общий формат дат и возврат. SQL/RLS, RPC, зависимости, игра и Daily America/Chicago не менялись.


## UI-10 — шаблон и три статьи

Владелец согласовал все 14 предложений, тестирование и production-публикацию. Реализация — `feat/blog-articles`; подтверждение выпуска фиксируется отдельно после CI/merge/Vercel и HTTP-проверки. UI-09 опубликован через PR #16 (`82af6be09f008d7566bd1f592cd2a2f19a0ecfa8`).

- Единый компактный шаблон 760 px, основная тема и даты в заголовке, дополнительные теги внизу. Приблизительное время чтения рассчитывается по доступному тексту при 200 словах/минуту. Декоративный коллаж перед текстом заменён содержательными иллюстрациями внутри статьи.
- Нативное оглавление, стабильные якоря, прямой URL/reload/Back/Forward, видимый фокус. Безопасный возврат к выбранной теме /blog сохраняется через связанные материалы. Related articles включает только пересечение тегов; при отсутствии — More articles.
- Две подборки получают пометку 2025 archive, исторические US dates, таблицы 7/9 фильмов и компактные разделы с титрами. Сохраняются прежние slugs и даты публикации; реальная существенная правка имеет отдельный modified 2026-10-09.
- Исправлены названия и факты Nobody 2, Freakier Friday, Honey Don't!, английский релиз Ne Zha II, сюжет/производство HIM, cast The Long Walk, режиссёр Gabby's Dollhouse и Spinal Tap II: The End Continues. Официальные источники указаны в статьях; конкретные FAQ и сюжеты без крупных спойлеров заменяют общие тексты и неподтверждённые прогнозы.
- Сравнение 2.39:1/16:9 использует один кадр, точные CSS-пропорции и явное пояснение crop/letterboxing. Оптика отделена от формата кадра, bokeh/flare показаны схемами с подписями. Полный 4:3 × 2 даёт около 2.67:1 и требует crop; RED/ARRI — технические источники.
- Изображения имеют зарезервированное место, async/lazy, полные постеры contain и конечный fallback без retry loop. Минимум 44 px для действий, клавиатура/фокус, мобильное расположение, крупный текст и точная геометрия схем. Choose a quiz и Try Daily открывают выбор/страницу; доступ гостей пояснён, попытки автоматически не создаются.
- Сборка генерирует текст всех трёх статей в первом HTTP HTML. Метаданные и BlogPosting общие для сборки/React: publisher, реальные даты, чистый canonical, OG/Twitter и изображение. Неизвестный адрес блога — HTTP 404 + noindex, не редирект на главную; технические .html известных статей — 301. RSS/адреса сохранены, lastmod в sitemap соответствует редакционной дате. Добавление статьи требует соответствующего маршрута Vercel; postbuild проверяет это и уникальность целей оглавления.

Добавлены 38 UI-10 E2E; полный набор — 389 Chromium сценариев, все прошли. ESLint 0 ошибок/предупреждений, оба TypeScript-проекта, production/SEO build, git diff --check и 8 визуальных desktop/mobile видов проверены. Все изменяющие API изолированы; верификация реального production выполняется после публикации. SEO-01, GAME-DATA-01/02 остаются открытыми. Следующий отдельный аудит — UI-11 /admin/daily.

Дополнительно проверены замечания ревью UI-10: POP-навигация сохраняет позицию чтения статьи без якоря, PUSH начинает новый материал сверху; VITE_SITE_URL одинаково задаёт origin статей в React/HTML, OG/Twitter/BlogPosting, RSS и sitemap.


## UI-11 — администрирование Daily

Дата: 2026-10-10. Статус: все 12 пунктов согласованы, реализованы, проверены и опубликованы через PR #18; merge 70b7831c41a56ed290e70f0210737ca01f315337. Миграция установлена через предоставленный владельцем плагин Supabase; ready=true. Vercel production и действующие HTTP-ответы подтверждены.

- Основной путь — компактный поиск по ответу с debounce, отменой старых запросов и лимитом 30; числовой ID остаётся резервным.
- Полное превью требует изображения и четырёх валидных вариантов; правильный ответ явно обозначен. Повреждённые данные и незагруженное изображение блокируют назначение.
- Дата и начало дня остаются America/Chicago. Полночь не меняет выбранный черновик.
- Точное назначение читается отдельно, без автоматического создания вопроса и без выводов из ограниченной истории.
- Прошлые даты и назначения с начатой попыткой доступны для чтения. Замена требует подтверждения; сервер защищает также прямые пути записи сессии/результата.
- Версия назначения предотвращает перезапись конкурентной правки, включая A→B→A; исходные поля вопроса сверяются под серверной блокировкой. Проверяется текущий auth.uid и ожидаемый владелец экрана.
- Неопределённый результат записи проверяется чтением; автоматически повторять административную мутацию нельзя. Успешное сохранение и ошибка истории показываются отдельно.
- История — страницы по 20, счётчик загруженных дат, фильтр только загруженного списка, корректные нулевые показатели и сохранение записей недоступных вопросов.
- Доступ связан с аккаунтом; отказ, ошибка проверки и отсутствие входа различаются. Выход очищает приватное рабочее состояние.
- Мобильные поля/действия имеют достаточный размер, видимый фокус и связанные подписи.
- Админка закрывается от индексации в первом HTTP-ответе, X-Robots-Tag и React; sitemap не расширяется служебными адресами.

Серверная миграция сохраняет существующие игровые RPC и данные. Старое административное сохранение станет недоступно между применением SQL и выпуском нового фронтенда. Документация установки и read-only проверка находятся в supabase/. SQL подготовлен по экспорту владельца; все семь функций и 16 колонок повторно сверены с рабочей базой через Supabase. Миграция успешно установлена, read-only проверка вернула ready=true. Включён RLS для admin_users и daily_challenge: административное членство закрыто для клиентов, назначения сохраняют публичное чтение. Защита членства проверяется даже при случайно возвращённых табличных правах. Тела существующих игровых RPC сохранены; публикация фронтенда подтверждается отдельно.

UI-12, SEO-01 и GAME-DATA-01/02 остаются открытыми. Общая серверная достоверность результата, времени и ника не объявляется исправленной. Для последующей игровой задачи зафиксирована необходимость сверять ожидаемый question ID при старте Daily.

Подтверждение публикации UI-11: все три workflow итоговой ветки прошли; 418 E2E и 15 PostgreSQL 16 сценариев (включая реальные параллельные транзакции). Рабочая база: RLS обеих административных таблиц, guarded RPC/триггеры/ревизия и клиентские права проверены, все 34 прошлых назначения сохранены. Production /admin/daily возвращает HTTP 200, noindex/nofollow, no-store и чистый canonical; .html — 301, в sitemap служебного адреса нет. Прежние замечания Supabase по другим таблицам, Auth и обновлению Postgres записаны для отдельного серверного аудита.

## UI-12 — навигация, общие состояния и доступность

Дата: 2026-10-11, Asia/Nicosia. Владелец согласовал все 12 предложений и поручил реализацию. Статус: реализовано, проверено и опубликовано через PR #19 и #20; подтверждение выпуска приведено ниже.

- Общая 404-карточка сохраняет неизвестный URL, предлагает следующий шаг и закрыта от индексации. Production отдаёт HTTP 404 со статическим содержимым до JavaScript. Article not found использует общий компонент; известные SPA-страницы явно перечислены в Vercel.
- Переход на новую страницу начинает её сверху с фокусом на заголовке; Back сохраняет чтение, якоря работают, изменение фильтров не сбрасывает фокус. Skip to content и нормализация маршрута с slash входят в общий Layout.
- Ошибки рендера страницы и приложения имеют отдельный экран восстановления. Внутренние сообщения и данные аккаунта пользователю не показываются.
- Каталог и наличие вопросов ограничены 10 секундами; старые запросы отменяются. Повторная проверка сохраняет выбор, Play требует подтверждённого положительного количества.
- Общие статусы различают ожидание, пустые данные, ошибку и успех. Пустой Daily — нейтральное состояние. Общая функция Quiz duration сохраняет различие между недоступным временем и реальным нулём; игровые счётчики не меняются.
- Общие токены доступны портальным окнам. Кнопки статей исправлены на действующие классы. Контраст основной кнопки сохраняется при hover; выбранные фильтры имеют отметку, активная навигация — подчёркивание.
- Управление клавиатурой, видимый фокус, минимум 44×44 px для общих элементов управления, перенос длинных названий, safe-area, reduced motion и увеличение текста проверяются сквозными сценариями. Игровая карточка растёт при необходимости, а стандартный экран продолжает помещаться в окно без обрезки изображения.

Добавлены 17 E2E; игровые и аккаунтные записи в тестах изолированы от production. SQL/RLS, RPC, зависимости, правила игры и America/Chicago сохраняются. UI-12 не закрывает SEO-01, GAME-DATA-01/02 и отдельный серверный аудит. Следующий отдельный этап после выпуска — SEO-01.

## Подтверждение выпуска UI-12 — 11 октября 2026 года

UI-12 опубликован через [PR #19](https://github.com/ivoshchikov/movie-quiz/pull/19) и [PR #20](https://github.com/ivoshchikov/movie-quiz/pull/20). Основной merge — a4c5253f3b0bc5381810ac3f2bd6429c66288835; финальный merge — d0c9e30184f085774a5f451e0bf8f941437ffa97. Финальное дерево c706510b446f428424db562bdb9fe1372475cfe5 совпадает с проверенным head 7c47463226077b1783b366051a67b036082f775b. Позиция возврата снимается до смены страницы; popstate сохраняет исходный viewport до обработчика Router, исключая перезапись позиции чтения запоздавшим scroll.

Итоговые проверки head: CI #152 / 38093335829 и Playwright Tests #163 / 38093335847 — по 435 passed, без повторных попыток; Daily SQL guards #8 / 38093335836 — 15 passed, fail 0, skipped 0. Локально: полный регресс основного обновления — 435 passed; финальное исправление — 100 повторных проверок пяти сценариев навигации и 17 сквозных E2E. Lint, TypeScript и production-сборка прошли. Реальные игровые попытки, аккаунтные и административные записи не создавались для QA.

Production Vercel: success, deployment Ct3BwiXXMCLBpL5swDJoPwjPhm4G. HTTP-проверка 2026-10-10T23:10:29.218348+00:00: 29 адресов, включая все 14 страниц, пять вариантов с slash, общую и статьевую 404, пять технических 301 и sitemap/feed/robots. Общая 404 сохраняет статическое содержимое до JavaScript и X-Robots-Tag noindex, nofollow; статья имеет HTTP 404 и meta noindex. Админка сохраняет noindex/nofollow и no-store. Облачный браузер подтвердил загрузку каталога, кнопки статей, фокус заголовка при переходе, якоря, восстановление чтения через Back и возврат с неизвестного адреса. Общие элементы навигации — не меньше 44 px.

UI-01—UI-12 завершены и опубликованы. Следующий отдельный этап — SEO-01. GAME-DATA-01/02 и отдельный серверный аудит остаются открытыми; SQL/RLS, игровые RPC, зависимости и America/Chicago в UI-12 не менялись.

## UI-13 — private question bank and image importer

Владелец согласовал реализацию `/admin/questions` и `/admin/questions/new`, тестирование и публикацию. Правильные ответы и администрирование доступны только аккаунту Isildur. Проверен неизменяемый UUID аккаунта; совпадение ника не даёт полномочий. `is_admin()` требует одновременно этот UUID и членство в существующем `admin_users`.

Первая версия: серверный поиск по всем вариантам, ID и пути изображения, категория/сложность, сортировка по ID и ответу, страницы по 25, полный счёт и сводка. Выбранный вопрос открывается поверх списка; фильтры, страница и позиция сохраняются. Полное изображение помещается целиком, доступны zoom, оригинал и копирование. Исторические некорректные записи сохраняются и получают Needs review; их исправление не входит в этот выпуск.

Добавление поддерживает несколько файлов, drop и paste, общие настройки и индивидуальные overrides, четыре разных ответа, правильный вариант и предварительный просмотр. Исходники JPEG/PNG/static WebP ограничены 20 MiB и 24 MP. Локальный worker применяет ориентацию, уменьшает длинную сторону без увеличения, убирает метаданные и кодирует WebP: quality 85, method 4; фильмы/сериалы — до 1920 px, портреты — до 1600 px; итог — до 1 MiB. Прозрачность приводится к тёмному фону. Старый скрипт отсутствует. Сервер проверяет реальный RIFF/битовый поток, запрещает анимацию и метаданные, полностью декодирует изображение ограниченным libwebp WASM и вычисляет SHA-256.

Нейминг продолжается: `general/g_00001.webp`, `actors/act_00001.webp`; новые схемы — `actresses/actr_00001.webp`, `series/tv_00001.webp`. Номер выделяется транзакционно с блокировкой; начальный максимум учитывает question и Storage. Номера могут иметь пропуски после неудачных операций. Имена не переиспользуются, `upsert:false`; занятый внешний путь заменяется новым. Счётчик ID вопроса выравнивается с историческим максимумом без уменьшения.

Каждая карточка имеет постоянный UUID и неизменяемый отпечаток данных. Только Edge Function после проверки JWT через getUser и is_admin вызывает закрытые service-only RPC. Сначала резервируется операция, затем проверенный файл загружается через закрытый staging в movies; транзакция создаёт question и манифест только после подтверждения файла. Потерянный ответ проверяется по тому же UUID; повтор возвращает прежний ID. Lease исключает одновременное завершение, уникальные ограничения и блокировки защищают несколько вкладок. SHA-256 предупреждает о точном повторе файла/исходника; подтверждение необходимо для намеренного дубля. Это не поиск похожих изображений.

Черновики хранят обработанное изображение и поля в IndexedDB, зашифрованные AES-GCM ключом, который сервер выдаёт только Isildur. Другой аккаунт в том же браузере не получает ключ или содержимое. Восстановление явное, без автоматической публикации: тот же браузер/аккаунт, до 7 дней, 50 карточек и 50 MiB. Удаление данных браузера или отказ хранилища исключает восстановление; оригиналы не сохраняются. Web Locks защищает объединение разных карточек между вкладками; совместное редактирование одной карточки не поддерживается. Незавершённые файлы очищаются при следующем посещении загрузчика после 7 дней, только при доказанном происхождении и отсутствии ссылки из question. Триггер ссылки блокирует гонку ручной записи с очисткой.

Требование приватности включает игровые API: обычный квиз получает варианты и одноразовый answer_token, проверка на сервере возвращает только boolean и учитывает статистику один раз. Повтор того же выбора безопасен; другой выбор по тому же токену запрещён. Daily отправляет выбранный текст, сервер вычисляет правильность и сохраняет прежний первый результат/время. Публичное чтение question и старые RPC с правильными ответами закрываются отдельной миграцией после публикации совместимого клиента. Новая админка не запускает попытки и не меняет Daily; фоновая отправка прежних игровых результатов на `/admin/*` отключена. Приватные страницы noindex/no-store; аналитика администратора отключена, чтобы поисковые строки и ответы не уходили в Google Analytics.

Редактирование/удаление существующих вопросов, CSV, автоматические дистракторы, похожие изображения и произвольное управление SQL не входят в первую версию. SEO-01, GAME-DATA-01/02 и широкий аудит античита/прав сохранения результатов остаются открытыми. Подтверждение CI, миграций и публикации фиксируется отдельно после выпуска.


## Подтверждение выпуска UI-13 — 11 октября 2026 года

Банк и загрузчик опубликованы: [PR #21](https://github.com/ivoshchikov/movie-quiz/pull/21), [Question bank](https://hard-quiz.com/admin/questions), [Add questions](https://hard-quiz.com/admin/questions/new). Серверный доступ к админке и правильным ответам ограничен проверенным Isildur; старые публичные пути чтения ответов закрыты после выпуска совместимого клиента.

Проверенный код прошёл 446 браузерных тестов без повторов в обоих workflow, 11 SQL проверок PostgreSQL 16, 9 Edge/image проверок и существующие Daily guards. Lint, TypeScript, сборка/SEO и Deno typecheck прошли. Production проверен по HTTP, через прямые API и права authenticated/anon; создание вопроса проверено на изолированных данных. Старые вопросы и изображения сохранены, два некорректных вопроса помечены Needs review.

Файлы миграций приведены к версиям, назначенным при установке, чтобы история Supabase совпадала с репозиторием. SQL содержимое не менялось; тестовые пути обновлены и проверены. Черновики восстанавливаются в том же браузере/аккаунте до семи дней. Открытые вкладки со старым игровым клиентом требуют обновления страницы.


## UI-13 extension — owner-only question editing and deletion

Approved by the owner on 11 October 2026. Implemented, tested and published through PR #22.

The question detail includes editing four options, selecting the correct option, optional replacement-image processing and a separate deletion confirmation. Category/difficulty and the question ID are retained. Text edits and deletion use an owner-guarded RPC; replacement images use the existing server-verified import pipeline and a fresh namespace path. Existing files are never overwritten. Request UUIDs make retries idempotent; row revisions reject stale edits from another tab. Unconfirmed requests keep their payload locked for the same-operation retry.

Deletion retires the question: it disappears from the active bank and new question pools, while its row and images remain for statistics, pending game tickets and assigned Daily questions. A private snapshot per Daily date preserves the image, options and correct answer at assignment. Existing assignments are backfilled before editing is enabled. Public Daily reads and server answer checks, the public archive and administrative history use this snapshot. Administrative Daily current-question display uses the guarded snapshot endpoint, including retired questions. New assignments reject retired questions. Ordinary game tickets already preserve their answers.

The database migration is `20261011170955_question_edit_delete.sql` (installed migration version; SQL contents unchanged). Private snapshots and the mutation audit are inaccessible to players; owner checks use the existing pinned Isildur account and database membership. Editing drafts are memory-only and clearly described as unsaved until confirmation. Closing a dirty edit requires confirmation; unknown network outcomes remain retryable with the same UUID. Images and retired records are retained deliberately; physical purge and restoration are outside this release.


## Question editing release confirmation — 11 October 2026

[PR #22](https://github.com/ivoshchikov/movie-quiz/pull/22) merged as `2436ead27b8bcacc49092e5f8fda98277eb21bfd`. Both full browser workflows passed **451 tests** without retries on the functional code; native PostgreSQL passed **17** checks, Edge/image handling passed **10**, and existing Daily SQL guards passed. Lint, TypeScript and build/SEO passed. The final alignment commit changes only the migration filename/test path; SQL bytes are identical, and the renamed test path was verified locally.

Migration `20261011170955_question_edit_delete.sql` is installed; Edge `admin-questions` version 2 is ACTIVE with JWT verification. [Production deployment](https://vercel.com/ivans-projects-a806f387/movie-quiz/DV9YT9W87hLY7AYXKMYbLXgZhF8Y) succeeded. All 300 original question contents retain the same checksum; 36 existing Daily assignments received exact snapshots, with no mismatches or retired questions introduced by QA. Read-only production checks confirmed owner access and guest/player denial for answers, editing and Daily snapshots. Service-only image editing RPC is not exposed to clients. No question edits, deletions or game attempts were performed in production for QA.

The prepared PROJECT_CONTEXT update was published with explicit owner authorization in `7cc4a24a209bb5ddbf32bccf85a253c85b267070`. SEO-01 and GAME-DATA-01/02 remain separate pending work. Physical purge and restoration are outside this release; retirement deliberately retains records and images needed for history.

## BLOG-01 — Best Horror Movies of 2026 So Far

Владелец прямо поручил подготовить и опубликовать выбранную пилотную статью; дополнительное согласование публикации не требуется. Рабочая ветка — `feat/blog-horror-2026`, база проверена по актуальному `main`.

- Один адрес `/blog/best-horror-movies-2026`, полный выбранный H1 и короткий title для поиска. Целевой запрос `best horror movies 2026` — редакционная цель без выдуманных данных о частотности или обещаний позиции.
- Семь US-релизов 2026 года, уже доступных зрителям; фестивальный год отличать от проката. Подборка по задаче читателя и типу ужаса, с критическими источниками, оговорками о выборе и сиквелах, без сюжетных развязок.
- Авторство соответствует исследовательскому процессу с AI assistance. Оригинальная обложка заменяет необходимость ручной подготовки кадров; сведения о её происхождении и источники сохранены в `docs/blog/best-horror-movies-2026.md`.
- Статья получает ссылки из `/blog` и главной, а также ведёт в обычную игру, Daily и релевантный evergreen-разбор. Структура, теги, общий SEO/prerender, RSS и sitemap сохраняются.
- Процесс этого выпуска: исследование → entry и обложка → build/types/lint и browser/visual проверки → PR/CI/preview → merge → подтверждение Vercel и production HTTP → проверка GSC. Результат публикации фиксируется в PR, а не объявляется по одному успешному build.
- Автоматическую публикацию по расписанию этим поручением не запускаем. Рекомендуемая будущая редакционная проверка — 2026-11-02; добавление действительно сильных новых фильмов выполняется как содержательное обновление этой же страницы.

Production HTTP verification: `/admin/questions`, `/admin/questions/new` and `/admin/daily` return 200 with noindex/no-store. The live entry `/assets/index-DWFebDvp.js` loads `AdminQuestionsPage-CNxjvwjt.js`, which contains the released editing form and deletion confirmation.

## BLOG-02 — подготовка кадров 13 October 2026

- Архив владельца используется для частного предпросмотра статьи; шесть кадров сжаты до WebP с сохранением пропорций и без ретуши сюжета.
- Общая оригинальная обложка и социальное превью сохраняются. Реальные кадры размещаются рядом с соответствующим текстом, с lazy loading и заданными размерами.
- Изображение из 28 Years Later (2025) не выдаётся за кадр The Bone Temple (2026). Источники/права не выдумываются; публичный выпуск этого черновика ожидает уточнения источников и замены либо подтверждения спорного файла.

## BLOG-02 follow-up — 2026-10-14 Asia/Nicosia

The owner states that all supplied stills came from imdb.com. IMDb Conditions of Use (License and Site Access) do not establish a license to republish these photos, and its verified employee response to “Press images” explicitly says IMDb does not grant photo reuse permission. Source website is recorded; photographer, exact photo page and an independent rights basis remain unknown. This is a source/permission finding, not a categorical opinion on every statutory copyright exception.

The new file 28 Years Later The Bone Temple.png was read successfully. It is optimized to a 1200×503 WebP (53048 bytes), but held as an editor-only candidate: its scene reveals the ending/surprise appearance. It is not inserted into the spoiler-free article. The private preview includes it in a clearly marked appendix. Public publication remains pending an appropriate non-spoiler image and a rights basis for the film stills. Relevant evidence: https://www.imdb.com/conditions/ ; https://community-imdb.sprinklr.com/conversations/data-issues-policy-discussions/press-images/65d3a97725c30b3e7ceba50f ; https://nerdist.com/article/28-years-later-the-bone-temple-final-scene-cillian-murphy-jim-cameo/ .

### BLOG-02 second replacement — 2026-10-14 Asia/Nicosia

The owner supplied 28 Years Later The Bone Temple(1).png. The new shot is accepted for the private watchlist preview: it conveys the film setting without describing a resolution or surprise appearance. Its original framing is retained in a 1200×682 WebP (59356 bytes). The earlier ending-scene candidate is excluded from the article and moved outside deployable assets. The private article now has seven stills. IMDb remains the reported source; no reuse permission is claimed and no public deployment has been performed.

## BLOG-02 owner publication instruction — 2026-10-14 Asia/Nicosia

Владелец прямо разрешил публичный выпуск подготовленной версии с семью кадрами. Его уточнение о собственных изображениях, вдохновлённых IMDb, записано как заявление владельца, без выдуманного подтверждения авторства или условий использования. Выпускаем именно проверенные файлы с английскими подписями/alt, WebP, lazy loading и заданными размерами; первоначальный неверно названный кадр и кадр из финала исключены. Исходная дата статьи сохраняется, изменение отражается в modified и sitemap. Расписание публикаций и изменения базы не входят в этот выпуск.

## GAME-01 — серверные правила и статистика обычной игры и Daily

Дата решения: 2026-10-16 Asia/Nicosia. Владелец прямо разрешил реализацию, тестирование и production-выпуск. Реализовано в `feat/server-gameplay-and-stats`; фактические результаты CI, миграции и production-проверки фиксируются в [PR #33](https://github.com/ivoshchikov/movie-quiz/pull/33). Эта запись заменяет прежние описания клиентского подсчёта и покрывает GAME-DATA-01/02.

- Рейтинг обычной игры: очки по убыванию, время по возрастанию, затем дата записи и UUID как устойчивое разрешение полного равенства. Полный порядок вычисляется сервером; клиент получает ограниченный топ, своё точное место и число участников. Рейтинг включает все реальные аккаунты; скрытый фильтр по нику убран. Тестовые seed-строки исключены. Старые реальные рекорды сохраняются без разделения по версиям. Новые улучшения рекорда помечаются `verified_session_id`; прежним результатам доказательство не приписывается.
- Обычная игра: сервер фиксирует банк, взвешенную перестановку без повторов, перемешанные варианты, жизни, ответы, сроки раундов и итог. Клиент не передаёт очки, итоговое время или список исключений. Выход разрешён при любом счёте. Первый принятый ответ и окончательный результат неизменяемы; повторные запросы не улучшают время. Минимальные паузы обратной связи также проверяются сервером.
- Таймер запускается при выдаче вопроса сервером, включая загрузку изображения и сетевые задержки. Это необходимое изменение против отложенного клиентского сигнала о готовности картинки. Итог при последнем ответе/последней жизни фиксируется до финальной анимации. Подтверждение добровольного выхода определяется получением сервером.
- №175 сохраняет содержание, варианты и правильный ответ. Его вес в обычной игре — 0,1 при стандартном 1. При полном прохождении банка он появляется. Случайный Daily использует только `daily_eligible`, без №175; ручное назначение тоже соблюдает этот флаг.
- Daily сохраняет America/Chicago и общий публичный банк изображений. Введение закрытых Daily-изображений отложено владельцем. Новый atomic start выдаёт вопрос вместе с первоначальным серверным временем. Просмотр вступления вопрос не выдаёт. Возврат с другого устройства сохраняет первый старт и порядок вариантов.
- После точной полуночи Chicago нельзя начать, получить Daily-вопрос или отправить ответ за вчера. Проверка использует реальное время после захвата блокировок. Нет досылки офлайн-ответа или льготного периода. Можно прочитать ранее принятый результат. Архив вопросов и прямой доступ к назначениям/сессиям закрыты для игроков.
- Сохраняются события с результатом correct/wrong/timeout/abandoned, режимом, ревизией, категорией/сложностью, позицией выбора и серверным временем. Legacy `question_stats` сохраняется и дополняется принятыми явными ответами обоих режимов; таймауты учитываются отдельно. Daily-снимки до миграции имеют ревизию 0 (неизвестна), без выдуманного восстановления.
- Профиль показывает новые итоги обычной игры, точность с учётом таймаутов, среднее время явных ответов, лучшую серию правильных ответов, уникальные вопросы, категории/сложности, 7/30 дней и календарь результатов Daily. Старые агрегаты не превращаются в вымышленные подробные события. Календарь не раскрывает прошлые картинки и ответы. Личный RPC серии Daily доступен только своему аккаунту; публичные рейтинги возвращают отдельный ограниченный набор.
- Пустой банк не создаёт рекорд. Ники неизменяемы после выбора, уникальны без учёта регистра/краевых пробелов; удаление профиля игроком закрыто. Legacy RPC записи результатов и открытые seed-записи закрыты вместе с неявными PUBLIC grants. Новый старт ограничен 12 в минуту и 240 в час на аккаунт. Доступность ника проверяется отдельным boolean RPC, поскольку RLS собственных профилей не позволяет искать чужие строки. Невозможные legacy pre-start без принятого результата архивируются приватно и убираются из действующих сессий; preflight production нашёл 0 таких строк.
- Неиспользованные будущие раунды удаляются при завершении. При новых стартах выполняется ограниченная очистка: гостевые сессии/сырые гостевые события старше суток, полные снимки завершённых раундов старше 30 дней. Итоги аккаунтов, события для личной статистики и агрегаты сохраняются. После удаления старого снимка результат читается через finish receipt, а старый round ID не принимается повторно.

Пределы защиты: общедоступные изображения, заранее известный банк, внешние подсказки, автоматизация и несколько аккаунтов не дают основания обещать абсолютный античит. Сохранённые до выпуска рекорды не получают задним числом серверного доказательства. Проверки не создают игровые попытки и рекорды в production.

## Question upload recovery — 16 October 2026 (UTC)

Preserve the existing movies bucket, category namespaces, transactional numbering and same-operation retries. Handle only positively identified missing objects as absent; missing buckets and access errors remain failures. Display unconfirmed additions clearly and retain explicit encrypted-draft restoration without automatic publication. Implementation and verification: [QUESTION_UPLOAD_RECOVERY.md](QUESTION_UPLOAD_RECOVERY.md); publication remains pending confirmation.

## GAME-02 — первый этап доработки действующих режимов

Дата: 2026-10-18 Asia/Nicosia. Владелец разрешил реализацию всех девяти пунктов, тестирование и production-выпуск. Реализованы серверные лимиты гостевых запусков и общего объёма снимков, отдельные когорты статистики вопросов, Unicode-проверка ников, завершение после 15 минут бездействия с ежеминутной серверной задачей, восстановление устаревшей вкладки, закрытие четырёх старых Daily-рейтингов, административная отмена ошибочного Daily, автоматический Daily с сериалами и уточнение подписей статистики.

Отмена Daily делает дату нейтральной для всех: принятые строки остаются в истории, но день не добавляет правильный ответ и не разрывает серию. Уже пропущенный обычный день не восстанавливается. Причина публичная; подтверждение, версия назначения и идентификатор операции защищают от случайного повторения и устаревшей админки. Новые когорты начинаются с даты миграции; история не получает выдуманного разделения на гостей и аккаунты. Первые исходы аккаунта — подмножество всех исходов аккаунта.

Параметры, ограничения, миграция и порядок проверки — [GAMEPLAY_STAGE1.md](GAMEPLAY_STAGE1.md). Реализация находится в `feat/gameplay-stage1`; фактические результаты CI и публикации фиксируются в PR этой ветки. Правила GAME-01 (сортировка по очкам/времени, разрешённый выход, #175, America/Chicago, общий банк и старые рекорды) сохраняются. Новые режимы и голосования в этот этап не входят.

## UI-14 — общий выбор режимов и сокращение текстов

Дата: 2026-10-20, Asia/Nicosia. Владелец выбрал «Переключатель», согласовал остальные предложения UX-аудита и поручил реализацию с небольшими понятными иллюстрациями. Реализовано в `feat/mode-switcher-ui`; техническая проверка и публикация подтверждаются отдельно результатами CI и production в PR.

- Все четыре режима получают одинаковую видимость; на узком экране переключатель занимает две строки. Категория не смешивается с режимом. Выбор режима пассивный, начало игры остаётся явным действием. Настройки хранятся в URL; прямые адреса и старые ссылки сохраняются.
- Иллюстрации используют только уже публичные изображения и условные варианты без правильного ответа. У Daily закрытая календарная карточка; просмотр примера не раскрывает рабочий вопрос и не меняет статистику/назначения.
- Games / Rankings / Blog — общая навигация. Рейтинги и профиль разделены по режимам; у This or That — избранные актёры, а не соревнование игроков. Длительность Classic и Score time в Time Attack сохраняют разные определения и исходную сортировку.
- Краткие описания видны сразу, подробности правил/методик/статистики и ограничения черновиков раскрываются. Убраны размер банка, число возможных пар, декоративные вступления, повторные инструкции и второстепенные подписи. Значимые условия входа, штрафы, постоянный таймер, неопределённые сохранения, приватность и административные подтверждения сохраняются.
- Единая кнопка Choose a game ведёт из блога к выбору; статья может быть связана со следующим реально начатым Classic, Daily или Time Attack без ложного события старта. Поисковые метаданные и HTML без JavaScript обновлены вместе с видимым UI; адреса и полноценные тексты правил сохраняются.
- Доработка интерфейса не меняет SQL, RLS, Edge-функции, ответы, игровые правила, зависимости и America/Chicago. Проверки записей и игр выполняются на изолированных fixtures.

Добавлены 20 E2E для переключателя, пассивных иллюстраций, сохранения выбора, клавиатуры, независимых рейтингов/результатов и старых якорей. Проверяются 320/390/768/1440 px и три темы. Визуальная проверка выполнена на 24 сочетаниях режима/темы/устройства с настоящими публичными изображениями. Полные результаты итогового браузерного набора, типов, lint и SEO-сборки фиксируются в PR. Production-игры, тестовые аккаунты и рекорды для QA не создаются.


## UI-15 — фильтры Admin и приватное табло посетителей

Дата: 2026-11-01, Asia/Nicosia. Владелец поручил исправить стрелки выпадающих фильтров и добавить количество посетителей онлайн, за день, неделю и месяц, исключив себя. Фильтры опубликованы через PR #56 (merge 1900a1280b3691492e4391fda9a82e3d7254ccc3, Vercel success). Табло реализовано в PR #55. Миграция 20261101174455 установлена после возобновления задачи; прежний expired confirmation устранён без изменения разрешений. RLS, права таблиц/RPC, существующий guard Isildur и cron проверены в рабочей базе. Окончательные CI, merge и production фиксируются отдельно в PR #55.

- Нативные select сохраняются: общий шеврон, отступ от рамки, место под длинную подпись, клавиатура, мобильные picker и forced-colors.
- Общее табло над Question bank / Add questions / Daily: Online now, Today, Last 7 days, Last 30 days. Обновление каждые 30 секунд, Retry, отсутствие ложных нулей при ошибке и игнорирование поздних ответов после выхода.
- Уникальность — по независимому случайному идентификатору браузера, включая гостей. Онлайн — видимая вкладка за последние две минуты. Периоды включают сегодня и используют America/Chicago; 7/30-дневные значения не складываются из дневных. Другие браузеры и очищенное/запрещённое хранилище могут увеличить оценку.
- Сбор начинается после выпуска, с явной датой начала. Старые визиты не восстанавливаются из игровых попыток, не выдумываются и не смешиваются с GA4. Админка, owner, preview и существующий opt-out исключаются.
- Сервер проверяет закреплённый auth.uid Isildur; его браузер исключается также после гостевого посещения/выхода. Агрегат требует существующий is_admin и совпадение ожидаемого аккаунта. Таблицы закрыты в hq_private с RLS и явным отзывом прав; хранение до 35 дней. Публичный heartbeat возвращает void и не раскрывает статистику.
- Игровые записи, ответы, правила и часовой пояс Daily не меняются. Полный контракт — [ADMIN_VISITORS.md](ADMIN_VISITORS.md).


## 2026-11-01 — UI-15: private page-view counters

- Owner authorized Page views immediately below Visitor activity: rolling last 24, 168 and 720 hours. Unique-visitor counters retain their Chicago calendar-date definitions.
- Use independent first-party observations with a separate collection start. Do not manufacture history from GA4, heartbeats or game attempts. Page views are distinct from ad impressions.
- Count initial visible public-document loads and pathname transitions; ignore query-only filters, hashes, scrolling, theme changes and heartbeat/polling. Repeated navigation/reload counts anew. Delivery retries of one token count once and preserve first server time.
- Share the opaque browser UUID and verified-owner/browser exclusion. No URLs or account information are stored. Client retries are bounded and memory-only; blocked or interrupted collection can undercount.
- Add a private RLS table and explicitly granted ingestion/aggregate RPCs using the existing Isildur guard. Extend existing retention cleanup. Visitor statistics remain independently available if page-view reads fail. No gameplay, Daily timezone or GA4 changes. Contract: [ADMIN_VISITORS.md](ADMIN_VISITORS.md). Final publication evidence is recorded in the implementation PR.

## 2026-11-01 — Archive Halloween and enable Christmas & New Year

- Owner requested hiding Halloween while retaining it for future reuse, and adding a Christmas/New Year theme with seasonal scenery, Santa, falling snow and the McCallister house.
- Keep three slider stops: Light, Dark, Christmas. Preserve the dark default and ordinary preferences. Map the old seasonal choice to Christmas in both the early HTML initializer and runtime normalization, with no flash of Halloween.
- Retain Halloween source, palette, icon and original motion checks; the archived test suffix keeps unavailable-season scenarios out of the active browser suite. Restoring that season requires explicitly updating the active selector/bootstrap mapping and Layout decoration import; do not activate it automatically by calendar date.
- Use original code-native SVG artwork and shared theme tokens. Motion is decorative, non-interactive, pausable and disabled for reduced motion, hidden tabs and active gameplay in Classic, Daily, Time Attack and This or That. No external assets or new packages are needed.
- Keep gameplay, private/admin permissions, analytics semantics, routes, SEO metadata and Daily timezone unchanged. Publish through the existing reviewed PR/CI/Vercel workflow; record actual release evidence in the PR.

## 2026-11-02 — Private question statistics section

- Owner requested a third Administration section after Question bank and Daily, showing each question, shows, correct answers and correct percentage across guessing modes.
- Use `/admin/question-statistics`, English UI and the existing pinned-Isildur server guard. Search/filter/sort/pagination operate on the server; URL state preserves navigation, including return after sign-in.
- Count actual server issuance, not prepared banks, page reloads or admin views. Persist per question/revision/mode show totals independently of short-lived session snapshots. Read correct counts from non-overlapping authoritative raw outcome aggregates. Percentage is correct / shown; unseen is undefined. Guest/owner/repeat games contribute. This or That is a preference mode and does not contribute.
- Default includes all versions; Current version is available after content changes. Keep raw cancelled Daily activity in this activity view while leaving trusted cohorts/streak neutralization untouched. Display coverage since authoritative gameplay tracking and exclude older legacy counters that lack reliable exposure information.
- Backfill only completed authoritative outcomes and pending issued rounds/valid unsubmitted Daily starts, under bounded installation locks. Use private, non-client-executable issuance/start triggers without rewriting gameplay RPCs. Existing game rules, ranks, timers, assignments, timezone and analytics stay intact.
- Private route uses noindex/no-store. Verify SQL permissions/backfill/idempotency/concurrency, existing games and new UI in all active themes, then record actual production evidence separately in the implementation PR. Contract: [ADMIN_QUESTION_STATISTICS.md](ADMIN_QUESTION_STATISTICS.md).

## 2026-11-02 — Bot-filtered first-party traffic estimates

- Owner requested filtering bots from the private visitor/page-view panels. Filter known crawler, preview, monitoring and scripted UAs in both browser and server ingestion; also skip browser-disclosed WebDriver automation on the client. Require no click, game start or new tracking identity from ordinary visitors.
- Read the HTTP UA transiently through PostgREST, preserve existing ingestion/aggregate contracts and owner purge, and store no UA/IP history. Keep explicit known tokens to avoid excluding CUBOT devices. Check client/SQL policy parity and both ingestion paths with isolated fixtures.
- Correct historical counts only where existing logs identify known crawlers and unchanged stored observations can be scoped precisely. Mark those browser exclusions with a private reason; retain uncertain traffic. Keep the original collection start, retention, GA4 and gameplay unchanged.
- Label counts as bot-filtered estimates. Unknown or disguised automation can remain; no human-only guarantee. Actual migration, correction totals and publication evidence belong in the implementation PR. Contract: [ADMIN_VISITORS.md](ADMIN_VISITORS.md).
## 2026-11-02 — Prepared question ZIP import

- Owner authorized end-to-end implementation and established PR/CI/backend/production delivery. Import the attached `hardquiz.question-content-bundle/1.0` ZIP without renaming files or converting XLSX. Keep XLSX optional for human review and treat the old `supported_by_current_admin_importer: false` flag as historical information.
- Create filled drafts on the existing Add questions screen and reuse encrypted local recovery and existing approval APIs. Opening/creating drafts cannot create live questions or reserve production numbers. Approval is explicit, per record or selected group, with Added shown only after server confirmation. Keep existing 50-card / 50-MiB / 7-day constraints and preserve saved work; make partial imports and removals explicit.
- Stable package/temporary IDs map to one immutable import operation. Preserve same-operation retries, including connection loss and repeat imports. Distinguish repeated imports, identical images and possible person/work duplicates; never automatically merge different film/series frames.
- Preserve source/creator/license/links/changes through drafts and server commit. Store full provenance privately by immutable image path. Expose full guessing-image credits only after owned completed runs or saved Daily answers, and omit identity/editorial metadata from player receipts. Public preference portraits can show their credits directly. Imported HTML stays inert text; image replacement clears previous authorship.
- Adopt [QUESTION_CONTENT_BUNDLE.md](QUESTION_CONTENT_BUNDLE.md), its JSON Schema/common validator and [QUESTION_CONTENT_PREPARATION.md](QUESTION_CONTENT_PREPARATION.md) for future selections in all four current categories. Catalog snapshots never modify game settings. Test all publication flows in isolated fixtures; never approve the real prepared Actresses package in production for QA. Actual release evidence belongs in the implementation PR.

## 2026-11-02 — Existing question editor corrections

- Owner requested editing difficulty, one compact statistics section after Cancel, full-image previews and stored image byte size. The English UI remains inside the existing Question bank detail/editor.
- Extend the existing atomic mutation contract with optional `p_difficulty_id`; preserve omitted-argument behavior and pre-upgrade operation receipts, verify the current catalog on the server and include explicit difficulty in immutable retries. Replacement-image imports already fingerprint difficulty; permit it to differ from the original and commit it with the image after Storage verification. Keep revision checks, pinned-owner authorization, fixed category/ID, audit, retirement and assigned/game snapshots.
- Use disjoint React keys for metrics/editor. Display only server-issued shows, accepted correct outcomes and correct/shown percentage across all guessing modes/revisions, matching the existing statistics page. Retain detailed endpoint fields for old clients; undefined percentages and failed reads are not fabricated zero percentages.
- Replace the preview's intrinsic grid sizing with a constrained block so contain actually displays the whole image. Read stored byte size through guarded `admin_question_detail` from `storage.objects.metadata.size`; show unknown when it is absent/invalid. Preserve credits on difficulty/answer changes and clear them through the existing image-replacement mechanism.
- Apply versioned migration `20261102170738_question_editor_details.sql` and deliver through the established PR/CI/Vercel process. Verify edits only with isolated fixtures; actual release evidence belongs in the PR.

## 2026-11-03 — Categories in Time Attack and This or That

- Owner requested all current guessing categories in Time Attack and a separate Actresses option in This or That. Use existing catalog IDs: 1 Movie Stills, 2 Actors, 3 Actresses, 4 TV Series. Keep Time Attack rules and category/time-pressure records.
- This or That offers exactly Actors or Actresses, never a combined board. Keep server-issued pairs, progress, private favourites, community rankings and guest import scopes independent. Preserve old Actor device keys and operation receipts.
- Reuse existing board-aware issuance and private ranking service. Add category-checked public top/import endpoints, retaining old signatures, owner/capability checks, immutable receipts, quotas and withdrawn-person private history. Reject mixed-board imports atomically. Keep private calculation code outside the public repository.
- Preserve selection through URLs, Back/Forward, sign-in, reload, summary, rankings and profile. Never silently substitute Actors for an unavailable selected Actress board. Update public mode metadata and full rules. Verify with isolated SQL/browser fixtures and deliver through the established migration/PR/CI/Vercel workflow, recording real release evidence in the PR.
- Keep the original two-category Time Attack catalog for older clients that strictly validate IDs; expose the expanded catalog through `time_attack_category_catalog()` and a separate compatibility migration. Deploy the backend before the new frontend without requiring already-open old clients to accept a changed catalog.

## 2026-11-08 — Public documents with approved brand and contact wording

- Prepare English About, Privacy Policy and Contact as public lazy React routes and prerendered HTML, with shared footer, sign-in Privacy link, metadata, sitemap and Cloudflare redirect coverage.
- Reflect actual processing and verified cleanup targets. Describe analytics as currently opt-out and ads as not active. Do not claim consent management is complete; stage 11 must implement and reconcile it before ad launch.
- The owner supplied `sound.media.ai@gmail.com` and selected: “Hard Quiz is a Sound Media project. For general enquiries and privacy requests, contact sound.media.ai@gmail.com.” Publish the approved project brand and email without inventing a legal entity or a personal identity. This supersedes the earlier internal release dependency on an operator name. Validate the approved project wording/email in production build/deployment checks while retaining the fixture prohibition.
- Keep controller identification distinct from contact approval: `controllerIdentityDisclosed=false`. The GDPR identification question remains open under the owner's decision; the pages and release do not claim full legal compliance. Consent-management work remains stage 11.
- Preserve existing images and unresolved audit findings under the owner's stage 8 decision. No separate Terms page is introduced for this information-page change; reconsider on relevant feature or requirement changes.
- Keep draft implementation, CI, merge and actual production verification distinct. Details and audit evidence: [PUBLIC_DOCUMENTS.md](PUBLIC_DOCUMENTS.md).
- Generate public-document approval/disclosure fields in the common source release catalog. Cloudflare adaptation only adds its provider profile/header fingerprint. Preserve strict source-metadata equality and add rejection tests for missing or changed document fields; do not hide the initial post-publication mismatch by ignoring those fields.
## ADS-03 — Enforce advertising script exclusion

8 November 2026. Keep the stage 11 advertising-off constraint enforceable even
when a permitted third-party CMP attempts an indirect SDK load. Use one shared
`script-src-elem` policy for both Cloudflare asset profiles and Worker responses.
Allow the existing app, GA and consent-script origins; exclude advertising CDNs.
Preserve inline prerender/theme scripts, game images, auth and existing connection
behaviour. Verify a real GA destination, withdrawal and the blocked dependency
without delivering collector or gameplay writes. Do not interpret the provider's
detector as permission to enable ads, publish an ad SDK or submit AdSense review.

## ADS-04 — Local browser diagnostics for consent delivery

9 November 2026. Provide the explicit home-only `privacy=diagnostics` mode to
distinguish missing/failed tags, unavailable callbacks, unknown regional data
and an unsettled native TCF flow. Sample existing state; do not add provider
API probes or infer location from the browser or debug parameters. Keep optional
measurement blocked in this mode, including for previously consented browsers,
without rewriting that consent. Copy only an allowlisted local report on a
user action. Exclude TC strings, identifiers, storage, private URL parameters
and full CSP URLs. Preserve normal routes, policy exclusions, game behaviour,
the ad-script policy and the requirement to verify real regional delivery.

