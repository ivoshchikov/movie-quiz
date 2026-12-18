# A Christmas Carol Movies: Which Version Should You Watch?

Plan ID `N14`; slug `a-christmas-carol-movie-versions`. The English guide answers one question: which screen version of Dickens should I choose for tonight? The reader can match an edition by its year and lead, then choose by format, time and tolerance for scares. Its companion article covers different Christmas stories.

## Editorial decisions and evidence

Sources checked December 5, 2026. Runtime links appear in the table beside the corresponding edition, following the feedback on PR #101. These are public listings. Paid playback, offers on individual accounts and the current signed-in Disney+ Extras menu were outside this check.

| Source | What it supports |
| --- | --- |
| [Apple TV U.S., Alastair Sim](https://tv.apple.com/us/movie/a-christmas-carol/umc.cmc.vfde5sgup1g8s19rkc3uq090) and [BFI Player](https://player.bfi.org.uk/rentals/film/watch-scrooge-1951-online) | 1951, Sim, the alternate title *Scrooge* and Marley in the setup. The table uses Apple's 86 minutes. BFI lists 87 minutes for its entry. |
| [Apple TV U.S., George C. Scott](https://tv.apple.com/us/movie/a-christmas-carol/umc.cmc.5mbalxqjtwcnv8nvl2i35tpm8) and [Paley Center](https://www.paleycenter.org/collection/item?item=109083&p=84&q=cbs) | 1984, Scott, Apple's 101 minutes, and the CBS telecast. |
| [Disney Movies, The Muppet Christmas Carol](https://movies.disney.com/the-muppet-christmas-carol/), [Henson interview](https://www.radiotimes.com/movies/muppet-christmas-carol-30th-anniversary-rt-rewind/), [Playbill](https://playbill.com/article/disney-restores-cut-song-to-muppet-christmas-carol-december-9) and [Laughing Place](https://www.laughingplace.com/w/articles/2022/12/09/how-to-watch-the-muppet-christmas-carol-extended-cut-on-disney-restoring-when-love-is-gone/) | 1992, Caine, Kermit as Cratchit, Disney's 86-minute listing, Caine's approach, and the documented 2022 Disney+ Extras route for the restored song. |
| [Disney Movies, Jim Carrey](https://movies.disney.com/a-christmas-carol) and [New Zealand Classification Office](https://www.classificationoffice.govt.nz/find-a-rating/quick-takes/a-christmas-carol/) | 2009, Carrey, U.S. studio listing at 99 minutes and PG; the classification office describes the film's fast movement and scary ghosts. Its separate territorial runtime is outside the comparison. |
| [Disney+, Mickey’s Christmas Carol](https://www.disneyplus.com/browse/entity-fbac23ec-6c2e-43f5-9250-51e64745324d) | 1983, 26 minutes, Alan Young, familiar Disney cast. |
| [Apple TV U.S., Scrooged](https://tv.apple.com/us/movie/scrooged/umc.cmc.7j8xida5di6crnh31t66k8z3y) | 1988, Murray as television executive Frank Cross, 101 minutes, PG-13 and content advisories. |

The film pairings are editorial judgments based on cast, setup and tone. The time comparisons use 120 − 86 = 34, 120 − 101 = 19, 30 − 26 = 4, and 26 + 86 = 112 minutes. The prose stays with premises and edition details.

## Artwork

Original Hard Quiz candle, pocket watch and music sheet still life drawn in Pillow. The notes on the sheet were drawn as decoration. The two WebP renditions (1200×675 and 640×360) have source and SHA-256 records in [the asset rights file](a-christmas-carol-movie-versions-asset-rights.json). The article has descriptive alt text and a visible credit. No stills, promotional artwork, existing musical score or other third-party assets were used.

## Local verification

- Frontend production build, Cloudflare staging artifact preparation, application and worker TypeScript checks, and changed-file ESLint passed.
- The publication registry adds the proposed article with Google status unknown. The local SEO check passed for 32 pages and 233 image checks. All 51 publication tests passed.
- All 73 selected Chromium tests passed, including blog navigation, metadata, cover fallback, media provenance and the related Knives Out guide.
- Chromium loaded the generated article with JavaScript disabled at 320, 390 and 1440 px. The comparison table fit the viewport, the responsive WebP decoded, and links preserved their expected targets. The generated index and older Christmas guide link to the new article. Canonical and BlogPosting agree with RSS and sitemap.

## 18 December 2026 · reader challenge

Compare a shared 90-minute slot before and after a ten-minute break. The listed Sim and standard Muppet editions each run 86 minutes. The 26-minute Mickey short leaves four minutes in a half-hour. Retain the distinction between the regular and restored Muppet cuts. The round connects casts and runtimes to the actor game. Cross-checked the existing Disney and Apple listings.

The original URL, publication date, source links and artwork stay in place. Only the modification date changes. Three first guesses feed a local score, with explanations and a link to the picture quiz. See the 320px reader-round tests in `frontend/tests/discovery.spec.ts` and the generated publication checks.
