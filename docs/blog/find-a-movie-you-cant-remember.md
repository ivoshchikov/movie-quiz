# How to Find a Movie You Can’t Remember

- **Plan** — E01 in `hard-quiz-blog-content-plan-2026-10-23.md`, P1.
- **Slug** — `find-a-movie-you-cant-remember`.
- **Verification date** — December 17, 2026 (Asia/Nicosia). The source date is for the intended review and release day. Record publication in the plan after verifying the public route.
- **Reader's task** — Recover a title from a screenshot, an imperfect line, an actor or a scene. Choose the next search and verify the result with a second clue.
- **Original contribution** — The table pairs each kind of evidence with a next move. The examples distinguish when to add details, loosen a quote or stop searching because a source matches. The guide teaches a repeatable way to use the prop, action and setting together. The site's existing framing explainer teaches how to read an image and the quiz asks readers to recognise one. This article helps identify an unknown film.
- **Demand signal** — A fresh English-language web search returned [an existing guide addressing the same question](https://www.itechguides.com/how-to-find-a-movie-you-cant-remember-the-name-of/) on December 17. This shows an established query topic. Search volume and trend were unmeasured.

## Checks repeated on December 17

These were text-search examples with known answers using a web search tool. Individual search engines and locales can return different results.

| Change to the search | Observed result and verification |
|---|---|
| `movie face in moon` → `film black and white moon face capsule eye` | The broad query surfaced unrelated “moon face” results. The expanded query surfaced *A Trip to the Moon*. [BFI](https://player.bfi.org.uk/free/film/watch-a-trip-to-the-moon-1902-online) confirms Méliès, 1902 and the capsule striking the eye. |
| `film "don't call me surly"` → `film "don't call me Shirley"` | The wrong spelling surfaced unrelated dialogue and references to the joke. The corrected search surfaced the corresponding film clip. [AFI Silver](https://silver.afi.com/movies/detail/0100004962/) confirms the dialogue and year of *Airplane!* (1980). |
| `film piano beach` → `film piano beach New Zealand mother daughter` | The short query already surfaced *The Piano*. The extra details surfaced descriptions giving the reader two clues to check. [NFSA](https://www.nfsa.gov.au/collection/item/piano-piano-beach) documents the scene. [Criterion](https://www.criterion.com/films/30424-the-piano) confirms the 1993 film, director and cast. |

[Google’s image search instructions](https://support.google.com/websearch/answer/1325808?hl=en), [Google’s exact phrase search guidance](https://support.google.com/websearch/answer/2466433?hl=en) and [IMDb’s Advanced Search documentation](https://help.imdb.com/article/imdb/discover-watch/using-the-advanced-search-feature/GLUEUYWPQNPTEVPU) support the tool descriptions. No images were uploaded to an image-search service. No playback, offer or territory claims are made. The article mentions only the shot, opening scene or one brief line needed to confirm each title.

## Artwork

Original Hard Quiz film-strip drawing implemented with geometric shapes in [the renderer](artwork/find-a-movie-you-cant-remember.py). No film frames, logos, source images or fonts are embedded. Both WebP outputs are recorded with SHA-256 in [the rights ledger](find-a-movie-you-cant-remember-asset-rights.json). Body alt text describes the four clues. The listing uses the existing adjacent title as the accessible link name.

## Local verification

The fixture Cloudflare production-profile build, ESLint, TypeScript, 51 publication tests and 15 Cloudflare production tests passed. `seo:check` found 39 pages and 252 image checks with zero errors. Local HTTP and Chromium without JavaScript confirmed the article title, canonical, indexability, BlogPosting, four-row table, cover decoding, keyboard links and external link attributes at 320, 390 and 1440 pixels. Confirmed incoming links from the blog index and the aspect-ratio guide, and entries in RSS and sitemap. Re-rendered both covers and confirmed byte equality and ledger hashes.

All 71 Playwright scenarios for the blog collection, articles and image rights passed.

## Independent editorial review

Repeated both queries in all three pairs on December 17. BFI, AFI Silver, NFSA and Criterion support the titles and details used here. Streaming offers and playback are outside the article's subject. The reviewer put the entire refined piano query in the article, clarified how to use context when a face looks familiar and explained how to distinguish a remake from another cut of the same film. The verification note identifies the search trials as text searches.
