# Best Horror Movies of 2026 — editorial record

Prepared on 2026-10-12 (Asia/Nicosia) for the owner's explicit instruction to write and publish the selected pilot article. Publication is confirmed separately by the merged PR, successful Vercel status and production HTTP checks.

## Content and search intent

- Public URL: https://hard-quiz.com/blog/best-horror-movies-2026
- Headline: Best Horror Movies of 2026 So Far: A Spoiler-Free Watchlist
- Search title: Best Horror Movies of 2026 So Far | Hard Quiz
- Primary query: `best horror movies 2026`; related intents: `best horror movies 2026 so far`, `new horror movies 2026`, film-specific recommendations and sequel requirements.
- Query labels are editorial targets, not verified search-volume estimates. This competitive topic is a pilot, not a ranking or traffic guarantee.
- Reader task: choose a released horror film for a movie night without learning plot twists.
- Distinctive utility: mood comparison, standalone/sequel requirements, selection tradeoffs, correct 2026 film versions, official viewing links, linked critical context and transparent selection method.
- Scope: US theatrical releases through 2026-10-12. Festival years and overseas release dates can differ. No unreleased film is presented as a reviewed recommendation.
- No firsthand screening claims, numeric ratings or invented human author. The visible article discloses AI assistance and research-based recommendations. Schema publisher is Hard Quiz.
- Internal links: aspect-ratio/composition explainer, `/`, `/daily`, `/how-to-play`. The article is also featured on the homepage and listed first in the blog collection.

## Facts and sources

| Film | US theatrical release | Director | Primary facts | Additional checks |
|---|---|---|---|---|
| Resident Evil (2026) | 2026-09-18 | Zach Cregger | [Sony's 2026 page](https://www.sonypictures.com/movies/residentevil8): Bryan, Austin Abrams, new story, credits and release | [2026 RT entry](https://www.rottentomatoes.com/m/resident_evil_2026): reception and R-rating advisory. Sony's `/movies/residentevil` is the older film and must not be substituted. |
| Obsession | 2026-05-15 | Curry Barker | [Focus Features](https://www.focusfeatures.com/obsession): wish premise, release and cast | [Katie Rife's review](https://www.rogerebert.com/reviews/obsession-curry-barker-movie-review-2026) and [TIFF 2025 report](https://www.rogerebert.com/festivals/tiff-2025-obsession-honey-bunch-whitetail): performance, critical qualification and earlier festival showing. |
| Hokum | 2026-05-01 | Damian McCarthy | [NEON](https://www.neonrated.com/film/hokum): novelist, inn, witch, cast and filmmaker | [Brian Tallerico's review](https://www.rogerebert.com/reviews/hokum-adam-scott-film-review-2026): character emphasis and May 1 opening. NEON's large page and some Ebert direct requests were blocked; indexed source text was available and used. |
| Send Help | 2026-01-30 | Sam Raimi | [20th Century Studios](https://www.20thcenturystudios.com/movies/send-help): cast, release, survival premise, comedy/horror/thriller | [RT entry](https://www.rottentomatoes.com/m/send_help) and the linked 2026 reception guide. Avoid claiming unanimous critical approval. |
| Backrooms | 2026-05-29 | Kane Parsons | [A24](https://a24films.com/films/backrooms): doorway in showroom, principal cast and credits | [RT entry](https://www.rottentomatoes.com/m/backrooms): release/advisory; [Brian Tallerico's review](https://www.rogerebert.com/reviews/backrooms-chiwetel-ejiofor-renate-reinsve-a24-film-review-2026): performances and visual horror. |
| 28 Years Later: The Bone Temple | 2026-01-16 | Nia DaCosta | [Sony](https://www.sonypictures.com/movies/28yearslaterthebonetemple) and [official FAQs](https://www.sonypictures.com/movies/28yearslaterthebonetemple/official-faqs): cast, premise and direct continuation of 2025 film | [RT entry](https://www.rottentomatoes.com/m/28_years_later_the_bone_temple): release and gore advisory. Earlier installments are background; recommend the immediate 2025 lead-in. |
| Primate | 2026-01-09 | Johannes Roberts | [Paramount Global Content](https://paramountglobalcontent.com/title/primate) and [Paramount press release](https://www.paramountpressexpress.com/paramount-plus/shows/primate/releases/?view=112558-things-are-about-to-get-wild-when-primate-streams-on-paramount-march-25): cast, release, rabies premise and director | [2025 RT entry](https://www.rottentomatoes.com/m/primate_2025): advisory and reception. `/m/primate` is the 1974 Wiseman documentary. Runtime sources disagree slightly; no runtime is published in this guide. |

Reception candidates were checked against [Rotten Tomatoes' 2026 horror guide](https://editorial.rottentomatoes.com/guide/best-new-horror-movies-2026/). Its generated “Directed By” rows can include producers; individual studio credits take precedence. The article does not copy the guide's order or reproduce its consensus blurbs. There are no direct quotations in the new copy.

## Image record

- Published asset: `frontend/public/blog-assets/best-horror-movies-2026-cover.webp`, 1200×675, 31,540 bytes at preparation.
- Editable source: `frontend/public/blog-assets/best-horror-movies-2026-cover.svg`.
- Creator: Codex, original illustration prepared for Hard Quiz. It shows a doorway, moon and long shadow; it does not represent an actual scene or actor.
- Rights basis: original project artwork; no external photographs, film stills, posters or logos were reused. No external attribution is required. The artwork is intended for the site's editorial and promotional use, including the planned advertising-supported site.
- Typeface: local DejaVu Sans rasterized into the WebP. No font files are distributed. [DejaVu font license](https://dejavu-fonts.github.io/License.html).
- Alt: “Original illustration of a red-lit doorway, a long shadow and a crescent moon, with the words Horror 2026”.
- Caption: “Original Hard Quiz illustration. It does not depict a scene from any of the films.”
- The 1200×675 WebP is used for article/list covers. `best-horror-movies-2026-social.webp` is a separate 1200×630 version derived from the same SVG, matching the shared template's declared OG dimensions. The article image has explicit dimensions, eager loading and async decoding; subsequent collection covers keep the existing lazy loading.

## Validation and release

Local checks: npm production build including prerender/RSS/sitemap, both TypeScript projects, ESLint with zero warnings, 96 targeted Chromium scenarios, generated HTML without JavaScript, original WebP decoding, clean diff and desktop/mobile visual checks. CI and production evidence belong in the publication PR before declaring the article live.

PR review caught the shared template's fixed OG height of 630. A separate share asset fixes that mismatch; the browser check decodes its actual size and compares both dimensions with the generated meta tags.

The new optional `seoTitle` and `socialImagePath` fields keep one metadata implementation for browser and generated HTML. Existing posts retain their current metadata. Vercel registers the public article, trailing-slash form and technical `.html` redirect without weakening unknown-article 404 behavior.

## Next editorial review

Suggested review: 2026-11-02, or sooner if an official viewing link breaks. This is an editorial note, not a scheduled job.

1. Inspect GSC indexing and query/page impressions after Google has crawled the new page. Separate lack of indexing from low rankings.
2. Evaluate eligible new releases from independent reviews and primary sources; update this same URL when a film materially improves the selection.
3. Recheck viewing links and the visible “checked” date. Change `modified` only for a substantive revision.
4. At year-end, decide whether to finalize the 2026 selection or mark it as a historical guide. Do not keep changing the year in the URL or headline without rewriting the selection.

For the next article, reuse the existing entry/metadata/prerender path and original-cover approach. The owner does not need to prepare screenshots. A durable content queue and scheduled publication are separate implementation work; this release creates neither a schedule nor API spending.

## Film still draft — 2026-10-13

The owner supplied Archive.zip with seven PNG screenshots. Six are optimized into WebP in the local branch feat/blog-horror-stills-2026: 6,751,073 original bytes become 328,780 bytes, retaining the supplied framing. Embedded ICC profiles are converted to sRGB before encoding; private metadata is removed. Images reserve their true dimensions, use lazy loading and retain their aspect ratios. The figure size caps displayed height near 360 px. Captions and alt text describe visible content without identifying actors from their faces.

The file named 28 Years Later.png is held out: its supplied title refers to the 2025 film, while this article selects The Bone Temple (2026). The owner should supply the sequel frame or its exact source before it is matched. The Obsession (2025) filename is consistent with the festival-year distinction already explained in the article.

No image source, photographer or reuse terms are present in the archive or its screenshot metadata. These fields remain explicitly unknown in docs/blog/horror-2026-stills.json. The original illustration and social cover retain their documented original-art rights basis; the six uploaded film stills do not inherit that permission. This is a private draft, not a production release or a claim that the uploaded stills are licensed. Public GitHub/Vercel publication is held pending source/terms clarification.

Draft validation: production/SEO build, both TypeScript projects, zero-warning ESLint and all 42 targeted blog/article Chromium scenarios passed. The scenarios check six lazy-loaded stills, actual file dimensions versus declared dimensions and layouts at 1440/390/320 px. A self-contained, no-script/noindex private HTML preview embeds all six stills and the original cover. No public PR, push, merge or production deployment was performed for this draft.

The private HTML preview was visually inspected at 1440, 390 and 320 px: all six image files decode, their supplied framing is retained and no horizontal overflow is present. The preview file was saved privately for owner review.

## BLOG-02 follow-up — 2026-10-14 Asia/Nicosia

The owner states that all supplied stills came from imdb.com. IMDb Conditions of Use (License and Site Access) do not establish a license to republish these photos, and its verified employee response to “Press images” explicitly says IMDb does not grant photo reuse permission. Source website is recorded; photographer, exact photo page and an independent rights basis remain unknown. This is a source/permission finding, not a categorical opinion on every statutory copyright exception.

The new file 28 Years Later The Bone Temple.png was read successfully. It is optimized to a 1200×503 WebP (53048 bytes), but held as an editor-only candidate: its scene reveals the ending/surprise appearance. It is not inserted into the spoiler-free article. The private preview includes it in a clearly marked appendix. Public publication remains pending an appropriate non-spoiler image and a rights basis for the film stills. Relevant evidence: https://www.imdb.com/conditions/ ; https://community-imdb.sprinklr.com/conversations/data-issues-policy-discussions/press-images/65d3a97725c30b3e7ceba50f ; https://nerdist.com/article/28-years-later-the-bone-temple-final-scene-cillian-murphy-jim-cameo/ .

### BLOG-02 second replacement — 2026-10-14 Asia/Nicosia

The owner supplied 28 Years Later The Bone Temple(1).png. The new shot is accepted for the private watchlist preview: it conveys the film setting without describing a resolution or surprise appearance. Its original framing is retained in a 1200×682 WebP (59356 bytes). The earlier ending-scene candidate is excluded from the article and moved outside deployable assets. The private article now has seven stills. IMDb remains the reported source; no reuse permission is claimed and no public deployment has been performed.

The current standalone preview contains seven film stills and the original cover; the earlier spoiler appendix is removed. The seven original PNGs total 9,547,799 bytes, and the optimized WebPs total 388,136 bytes (95.9% smaller). The updated production/SEO build, both TypeScript projects, zero-warning ESLint and four watchlist browser scenarios passed. Private preview checks at 1440/390/320 px confirm all seven images decode at their declared dimensions and no horizontal overflow; the new Bone Temple figure was visually inspected on mobile. The existing 42 targeted blog/article scenarios passed before the seventh image was added. This is private draft validation, not a production release.

## Owner publication instruction — 2026-10-14 Asia/Nicosia

The owner explicitly requested publication of the seven supplied images and revised the previous source statement: they describe them as their own images, inspired by IMDb rather than downloaded. This is an owner statement, not independent verification of authorship or a license grant. The manifest retains both statements and does not invent a photographer, license or copyright credit. Publication proceeds on the explicit owner instruction. The article publication date remains October 12; the substantial addition of seven inline images is recorded as a modification on October 14. Film facts remain marked as checked on October 12. Release remains pending PR/CI, merge and confirmed production deployment.

## Film image release confirmation — 2026-10-14 Asia/Nicosia

[PR #26](https://github.com/ivoshchikov/movie-quiz/pull/26) merged as `cab3857293a42cd18caa74111685a5a2217566f2`. The merge tree equals the locally validated tree. All five PR workflows succeeded; both complete browser workflows passed 463 tests without retries. The [production Vercel deployment](https://vercel.com/ivans-projects-a806f387/movie-quiz/9zmRZRQ2YXBPE4RfUm8CdPGAER5t) succeeded.

Read-only checks of https://hard-quiz.com/blog/best-horror-movies-2026 confirm HTTP 200, seven image figures in raw HTML without JavaScript, unchanged canonical and original OG/Twitter image, BlogPosting publication October 12 and modification October 14, sitemap lastmod, RSS, the blog listing and the `.html` redirect. All seven WebPs return HTTP 200 with the exact expected bytes and SHA-256 hashes (388,136 bytes total). Live browser checks at 1440/390/320 px decode all images at their declared dimensions, retain framing and find no horizontal overflow or page errors. The Bone Temple figure was visually inspected on the live mobile page. No production game attempts or database writes were performed.

The owner-provided origin statement and explicit publication instruction are recorded without inventing a photographer, copyright credit or independently verified license. The old ending-scene candidate remains outside deployable assets. The configured outbound proxy was used for public-page checks: API HTTP checks retained TLS verification, while the isolated UI-only Chromium contexts ignored certificate errors because that local browser bundle lacks the proxy CA trust. This is a test-environment constraint, not a finding about the public site's certificate.

## 18 December 2026 · reader challenge

A veto based on the feeling of confinement removes two very different settings at once. The three-question round uses premise-level clues from A24, Focus Features and 20th Century Studios. The October US listings remain historical. Clarified the Resident Evil theatrical wording and the group decision without asserting current availability.

The original URL, publication date, source links and artwork stay in place. Only the modification date changes. Three first guesses feed a local score, with explanations and a link to the picture quiz. See the 320px reader-round tests in `frontend/tests/discovery.spec.ts` and the generated publication checks.
