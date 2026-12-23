// src/blog/index.ts
import type { BlogPost } from "./types";
import { estimateReadingMinutes } from "./reading";

// Посты
import directorsCut from "./entries/directors-cut-vs-theatrical-cut";
import findMovie from "./entries/find-a-movie-you-cant-remember";
import shortMysteries from "./entries/mystery-movies-under-100-minutes";
import singleLocationThrillers from "./entries/single-location-thrillers";
import snowboundMysteries from "./entries/snowbound-mystery-movies";
import newYearsEveMovies from "./entries/new-years-eve-movies";
import goldenGlobesWatchGuide from "./entries/golden-globes-2027-movies-to-watch";
import imaxScreeningGuide from "./entries/imax-vs-standard-cinema";
import christmasCarolVersions from "./entries/a-christmas-carol-movie-versions";
import alternativeChristmasMovies from "./entries/alternative-christmas-movies";
import avengersViewingGuide from "./entries/avengers-doomsday-what-to-watch-first";
import mysteryMiniseries from "./entries/mystery-miniseries-complete-story";
import duneViewingGuide from "./entries/dune-part-three-what-to-watch-first";
import december2026Movies from "./entries/december-2026-movie-releases";
import thanksgiving from "./entries/thanksgiving-movies-by-mood";
import sciFiMysteries from "./entries/sci-fi-mystery-movies";
import sciFi2026 from "./entries/best-sci-fi-movies-2026";
import completedMiniseries from "./entries/completed-miniseries-to-watch";
import knivesOut          from "./entries/movies-like-knives-out";
import thriller2026        from "./entries/best-thriller-movies-2026";
import november2026Movies  from "./entries/november-2026-movie-releases";
import whalefallBook       from "./entries/is-whalefall-based-on-a-book";
import horror2026          from "./entries/best-horror-movies-2026";
import september2025Movies from "./entries/september-2025-new-movies"; // ← NEW
import august2025Movies    from "./entries/august-2025-new-movies";
import why239              from "./entries/why-2-39-feels-more-cinematic";

export const posts: BlogPost[] = [
  // Самый свежий — сверху (в любом случае список на /blog сортируется по дате)
  directorsCut,
  findMovie,
  shortMysteries,
  singleLocationThrillers,
  snowboundMysteries,
  newYearsEveMovies,
  goldenGlobesWatchGuide,
  imaxScreeningGuide,
  christmasCarolVersions,
  alternativeChristmasMovies,
  avengersViewingGuide,
  mysteryMiniseries,
  duneViewingGuide,
  december2026Movies,
  thanksgiving,
  sciFiMysteries,
  sciFi2026,
  completedMiniseries,
  knivesOut,
  thriller2026,
  november2026Movies,
  whalefallBook,
  horror2026,
  september2025Movies,
  august2025Movies,
  why239,
].map(post => ({ ...post, readingMinutes: estimateReadingMinutes(post.content()) }));

export const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/**
 * Подбор «Похожих» по общим тегам (а не просто последние).
 * При равенстве — более новые выше.
 */
export function getRelatedPosts(base: BlogPost, limit = 3): BlogPost[] {
  const baseTags = new Set(base.tags || []);
  const scored = posts
    .filter((p) => p.slug !== base.slug)
    .map((p) => {
      const overlap =
        (p.tags || []).reduce((acc, t) => acc + (baseTags.has(t) ? 1 : 0), 0) || 0;
      return { p, overlap };
    })
    .filter(({ overlap }) => overlap > 0)
    .sort((a, b) => {
      if (b.overlap !== a.overlap) return b.overlap - a.overlap;
      return +new Date(b.p.date) - +new Date(a.p.date);
    })
    .slice(0, limit)
    .map((x) => x.p);

  return scored;
}
