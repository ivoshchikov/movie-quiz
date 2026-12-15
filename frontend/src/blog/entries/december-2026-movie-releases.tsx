import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import { formatBlogDate } from "../presentation";
import type { BlogPost } from "../types";

const checkedOn = "2026-12-15";
const assetRoot = "/blog-assets/december-2026";
const cover = `${assetRoot}-cover.webp`;
const photo = {
  src: `${assetRoot}-imax-reel.webp`,
  source: "https://commons.wikimedia.org/wiki/File:Film_Reel_on_an_IMAX_15_70_mm_Film_Projector.jpg",
  license: "https://creativecommons.org/publicdomain/zero/1.0/",
};
const cinemaUnited = "https://cinemaunited.org/release-calendar/";
const searchlightPress = "https://press.searchlightpictures.com/behemoth";
const imax70mm = "https://www.imax.com/news/dune-part-three-in-imax-70mm-film";
const werwulf35mm = "https://burnsfilmcenter.org/booking/werwulf/";
const jumanjiShowtimes = "https://www.cinemark.com/movies/jumanji-3";
const violentNightShowtimes = "https://www.cinemark.com/movies/violent-night-2";
const marvelRecap = "https://thewaltdisneycompany.com/news/russo-brothers-avengers-endgame-doomsday/";

type Release = {
  id: string;
  title: string;
  date: string;
  pick: string;
  sourceLabel: string;
  source: string;
  rollout?: "Select theaters" | "Opened";
  bookingNote?: ReactNode;
  preview: ReactNode;
};

const releases: Release[] = [
  {
    id: "behemoth", title: "Behemoth!", date: "2026-12-04", pick: "A drama about coming home",
    sourceLabel: "Searchlight Pictures", source: "https://www.searchlightpictures.com/behemoth/",
    rollout: "Opened",
    preview: <><p>Pedro Pascal plays Alex Serian, a cellist returning to Los Angeles after twenty years on the road. Tony Gilroy writes and directs, with Olivia Wilde and Eva Victor among the cast.</p><p>If you missed the <ExternalLink href={searchlightPress}>December 4 opening</ExternalLink>, look for this one while you wait for <em>Look Back</em>. The two films approach a life in the arts from opposite ends. The young artists in <em>Look Back</em> are finding someone to share their work with. Alex has already given music two decades of his life. We’re curious who still counts him as a neighbor.</p></>,
  },
  {
    id: "violent-night-2", title: "Violent Night 2", date: "2026-12-04", pick: "R-rated Christmas action",
    sourceLabel: "Universal Pictures", source: "https://www.violentnightmovie.com/",
    rollout: "Opened",
    preview: <><p>David Harbour’s Santa faces a gangster terrorizing the merchants of Silver Bell Mall. <ExternalLink href={violentNightShowtimes}>Cinemark lists an R rating</ExternalLink> for this December 4 release.</p><p>The first film put Santa in a family estate. Moving him to a mall puts the fight on the one patch of ground where most people would expect to find him in December. This is our holiday action pick for a group that enjoyed the first film’s idea of Christmas cheer.</p></>,
  },
  {
    id: "zero-ad", title: "Zero A.D.: The Birth of Christ", date: "2026-12-11", pick: "A biblical drama with high stakes",
    sourceLabel: "Angel Studios", source: "https://www.angel.com/press/zero-ad",
    rollout: "Opened",
    preview: <><p>Mary tries to keep her newborn safe while King Herod sees the child as a threat to his rule. Angel lists PG-13 for strong violence and bloody imagery.</p><p>If you’re organizing a mixed-age outing, start with that warning. Everyone in the room may know the Nativity story. How long they want to spend with a mother and child in danger is a separate question.</p></>,
  },
  {
    id: "avengers-doomsday", title: "Avengers: Doomsday", date: "2026-12-18", pick: "A Marvel crossover",
    sourceLabel: "Disney Movies", source: "https://movies.disney.com/avengers-doomsday",
    preview: <><p>Anthony and Joe Russo bring together the Avengers, the Fantastic Four and returning X-Men, among others. Robert Downey Jr. plays Victor von Doom.</p><p>We’d give this ticket to the friend who can tell you exactly why two characters should never be left in a room together. A crossover can make the opening of a door an event if you already know the people on either side. Ask which team your group is most excited to see before picking a film to revisit.</p></>,
  },
  {
    id: "dune-part-three", title: "Dune: Part Three", date: "2026-12-18", pick: "Epic science fiction",
    sourceLabel: "Warner Bros.", source: "https://www.dunemovie.com/",
    bookingNote: <>Insider screenings <time dateTime="2026-12-14">Dec 14</time>–<time dateTime="2026-12-15">15</time></>,
    preview: <><p>Denis Villeneuve’s third film picks up nearly two decades after the struggle for control of Arrakis in <em>Part Two</em>. We’d go back to that film to remember what Paul asked other people to believe about him. It’s a useful question to carry across a gap that long.</p><p>Warner Bros. scheduled select Dune Insider screenings for December 14 and 15. The wide U.S. opening is December 18. For a projected print, check <ExternalLink href={imax70mm}>IMAX’s 70mm venue list</ExternalLink> and look for the format beside your exact showtime.</p></>,
  },
  {
    id: "the-angry-birds-movie-3", title: "The Angry Birds Movie 3", date: "2026-12-23", pick: "An animated comedy before Christmas",
    sourceLabel: "Paramount Pictures", source: "https://www.paramount.com/movies/the-angry-birds-movie-3",
    preview: <><p>Red has to save the world while getting to grips with fatherhood. It’s the second job we’d expect to leave him short of sleep.</p><p>The Wednesday opening gives families two extra days to fit in a screening before Christmas. Cinema United lists it as PG. If your party includes younger children, compare that with the PG-13 rating for <em>Jumanji: Open World</em> before settling on a date.</p></>,
  },
  {
    id: "jumanji-open-world", title: "Jumanji: Open World", date: "2026-12-25", pick: "A group adventure comedy",
    sourceLabel: "Sony Pictures", source: "https://jumanji.movie/",
    preview: <><p>The game breaks into the real world, with Dwayne Johnson, Kevin Hart, Jack Black and Karen Gillan back for the final film in their trilogy. <ExternalLink href={jumanjiShowtimes}>Cinemark lists December 25</ExternalLink> for the U.S. opening.</p><p>We’d pick this one for a group that has spent two films learning what each player can do inside the game. Part of the fun of a familiar rule is guessing how badly it will travel.</p></>,
  },
  {
    id: "werwulf", title: "Werwulf", date: "2026-12-25", pick: "Christmas-night folk horror",
    sourceLabel: "Focus Features", source: "https://www.focusfeatures.com/werwulf",
    bookingNote: <>35mm in Pleasantville, NY</>,
    preview: <><p>Robert Eggers directs a werewolf story with Aaron Taylor-Johnson, Lily-Rose Depp and Willem Dafoe. If your group happily spent a previous holiday with <em>Nosferatu</em>, this is the Christmas booking to consider. Check that everyone else signed up for R-rated horror before buying a row of seats.</p><p>For a film print, the <ExternalLink href={werwulf35mm}>Jacob Burns Film Center in Pleasantville, New York</ExternalLink> lists <em>Werwulf</em> on 35mm. The venue has a Christmas Eve screening ahead of the December 25 opening and charges a premium for the format. Check other theaters individually.</p></>,
  },
  {
    id: "mr-irrelevant", title: "Mr. Irrelevant", date: "2026-12-25", pick: "An NFL underdog story",
    sourceLabel: "Paramount Pictures", source: "https://www.paramount.com/movies/mr-irrelevant",
    preview: <><p>David Corenswet plays John Tuggle, the final pick of the 1983 NFL Draft, trying to earn a place with the New York Giants. Michael Shannon plays coach Bill Parcells.</p><p>Even the person at Christmas dinner who can’t name a single Giant knows what it means to be picked last. Now imagine meeting your new teammates when they already know that about you. That’s enough of a reason to consider this sports drama for a room divided over football.</p></>,
  },
  {
    id: "look-back", title: "Look Back", date: "2026-12-30", pick: "A coming-of-age story about making art",
    sourceLabel: "GKIDS", source: "https://gkids.com/films/look-back-a-film-by-kore-eda/",
    rollout: "Select theaters",
    bookingNote: <>Nationwide expansion <time dateTime="2027-01-15">Jan 15</time></>,
    preview: <><p>Hirokazu Koreeda’s live-action adaptation of Tatsuki Fujimoto’s manga follows two girls whose drawings turn rivalry into a shared creative life. It’s our pick for anyone who’s ever studied a classmate’s work with a mixture of admiration and alarm.</p><p>GKIDS lists December 30 in select theaters and January 15, 2027 nationwide. If you can’t find a local December show, try the January date before planning a long drive.</p></>,
  },
];

function releaseDate(film: Release) {
  return <><time dateTime={film.date}>{formatBlogDate(film.date)}</time><span className="hq-release-note">{film.rollout ?? "Wide release"}{film.bookingNote && <><br />{film.bookingNote}</>}</span></>;
}

const post: BlogPost = {
  slug: "december-2026-movie-releases",
  title: "December 2026 Movie Releases: US Theater Dates",
  excerpt: "Compare Dune and Avengers on December 18, pick a Christmas movie and check U.S. opening dates, early screenings and the limited release of Look Back.",
  date: "2026-11-12",
  modified: "2026-12-15",
  tags: ["Streaming & New Releases", "2020s"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: `https://hard-quiz.com${assetRoot}-640.webp`,
  socialImagePath: `${assetRoot}-social.webp`,
  contents: [
    { id: "release-dates", label: "December release calendar" },
    ...releases.map(film => ({ id: film.id, label: film.title })),
    { id: "reserve-an-evening", label: "Which evening should you reserve?" },
    { id: "what-to-watch-first", label: "What to watch before the sequels" },
    { id: "screening-formats", label: "How to choose a screening" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Cinema United — expected wide releases in North America", url: cinemaUnited },
    { label: "Searchlight Pictures press room — Behemoth! opening date", url: searchlightPress },
    ...releases.map(film => ({ label: `${film.sourceLabel} — ${film.title}`, url: film.source })),
    { label: "IMAX — Dune: Part Three 70mm venues and tickets", url: imax70mm },
    { label: "Jacob Burns Film Center — Werwulf in 35mm", url: werwulf35mm },
    { label: "Disney — the returning teams in Avengers: Doomsday (plot details)", url: marvelRecap },
    { label: "Cinemark — Jumanji: Open World U.S. opening and synopsis", url: jumanjiShowtimes },
    { label: "Cinemark — Violent Night 2 date, rating and synopsis", url: violentNightShowtimes },
  ],
  content: () => <>
    <p><strong><em>Dune: Part Three</em> and <em>Avengers: Doomsday</em> both open wide in the U.S. on December 18.</strong> Choose <em>Dune</em> to see what becomes of Paul’s promises or <em>Doomsday</em> for the pleasure of watching old teams collide. If you have two evenings to catch up, <a href="#reserve-an-evening">our two Marvel picks take 77 minutes less</a> than the first two <em>Dune</em> films.</p>
    <p>For Christmas week, <em>The Angry Birds Movie 3</em> opens December 23. <em>Jumanji: Open World</em>, <em>Werwulf</em> and <em>Mr. Irrelevant</em> share December 25. We’ve included ten December openings, from a returning cellist to a pair of young artists. We checked U.S. dates, formats and catch-up runtimes on <time dateTime={checkedOn}>December 15, 2026</time>. Our picks draw on announced stories and theater listings. This guide was prepared with AI assistance.</p>

    <section className="hq-release-index" aria-labelledby="release-dates">
      <h2 id="release-dates" tabIndex={-1}>December 2026 movie release dates at a glance</h2>
      <table>
        <caption>Selected U.S. theatrical openings and special screenings</caption>
        <thead><tr><th scope="col">Movie</th><th scope="col">U.S. opening</th><th scope="col">Pick it for</th></tr></thead>
        <tbody>{releases.map(film => <tr key={film.id}>
          <th scope="row"><a href={`#${film.id}`}>{film.title}</a></th>
          <td>{releaseDate(film)}</td>
          <td>{film.pick}</td>
        </tr>)}</tbody>
      </table>
    </section>

    <figure>
      <ArticleImage src={cover} alt="Original Hard Quiz calendar highlighting December 4, 11, 18, 23, 25 and 30, 2026 as selected U.S. movie opening dates" width={1200} height={675} />
    </figure>

    {releases.map(film => <section key={film.id} aria-labelledby={film.id}>
      <h2 id={film.id} tabIndex={-1}>{film.title}</h2>
      <p className="hq-watchlist-facts"><time dateTime={film.date}>{formatBlogDate(film.date)}</time> · <ExternalLink href={film.source}>{film.sourceLabel}</ExternalLink></p>
      {film.preview}
    </section>)}

    <h2 id="reserve-an-evening" tabIndex={-1}>Which evening should you reserve?</h2>
    <p><strong>Have 2½ hours free on each of two nights?</strong> If you remember <em>Endgame</em>, you can meet both newer Marvel teams in that time. The U.S. Disney+ listings give <ExternalLink href="https://www.disneyplus.com/browse/entity-f51dce23-7d8f-490a-9f0c-be1b5432c2a9"><em>Thunderbolts*</em></ExternalLink> 128 minutes and <ExternalLink href="https://www.disneyplus.com/browse/entity-2142a7a9-4c49-438d-a492-296c4e08b714"><em>The Fantastic Four: First Steps</em></ExternalLink> 116. That’s 4 hours and 4 minutes, with at least 22 minutes to spare each night before breaks or ads.</p>
    <p>The same plan runs over on <em>both</em> nights for <em>Dune</em>. Apple TV’s U.S. listings give <ExternalLink href="https://tv.apple.com/us/movie/dune/umc.cmc.2l7qj9p33t3jww1roxi8cgiw5">the first film</ExternalLink> 155 minutes and <ExternalLink href="https://tv.apple.com/us/movie/dune-part-two/umc.cmc.363aycnv6vy9qgekvew6fveb9"><em>Part Two</em></ExternalLink> 166. Allow 5 hours and 21 minutes before breaks or ads. If you’ve seen both, we’d find the extra 16 minutes on one night and revisit <em>Part Two</em>.</p>
    <p><strong>Christmas Day with a group?</strong> Pick <em>Jumanji</em> for a shared joke, <em>Mr. Irrelevant</em> for someone to root for or <em>Werwulf</em> if everyone wants to be scared. If you’re staying in, compare <Link to="/blog/a-christmas-carol-movie-versions">six versions of <em>A Christmas Carol</em></Link> or try <Link to="/blog/alternative-christmas-movies">five less traditional Christmas movies</Link>.</p>
    <p>For an evening at home before the January 10 ceremony, our <Link to="/blog/golden-globes-2027-movies-to-watch">2027 Golden Globes watch guide</Link> compares six nominated films by runtime and U.S. viewing options.</p>

    <h2 id="what-to-watch-first" tabIndex={-1}>What to watch before the sequels</h2>
    <ul>
      <li><strong><em>Dune: Part Three</em>.</strong> Watch <em>Dune</em> (2021) and <em>Dune: Part Two</em> (2024) in order. The first introduces Paul and the factions competing for Arrakis. The second explains how he gets to the position he holds in the new film. Our <Link to="/blog/dune-part-three-what-to-watch-first">spoiler-free Dune viewing and reading guide</Link> helps you plan the rewatch and decide when to read <em>Dune Messiah</em>.</li>
      <li><strong><em>Avengers: Doomsday</em>.</strong> For two recent films, start with <em>Thunderbolts*</em> and <em>The Fantastic Four: First Steps</em>. Use <em>Avengers Endgame: Encore</em> for a rewatch with the new connecting scenes. Our <Link to="/blog/avengers-doomsday-what-to-watch-first">spoiler-free Doomsday watch guide</Link> compares the routes by time and explains the X-Men options.</li>
      <li><strong><em>Jumanji: Open World</em>.</strong> Start with <em>Jumanji: Welcome to the Jungle</em> and continue with <em>Jumanji: The Next Level</em> to meet this group of players and see how their game works.</li>
      <li><strong><em>Violent Night 2</em>.</strong> <em>Violent Night</em> (2022) introduces Harbour's Santa and gives you a quick way to tell whether the series' mix of action and Christmas comedy suits your group.</li>
    </ul>

    <h2 id="screening-formats" tabIndex={-1}>How to choose a screening</h2>
    <p><strong>Check the opening in your city first.</strong> When we checked on December 15, <ExternalLink href={cinemaUnited}>Cinema United’s release calendar</ExternalLink> listed six wide openings for December 18–25. The calendar covers films expected at 2,000 or more North American locations. For earlier releases, check whether your local theater still has a showing.</p>
    <p><strong>Read the format next to the specific showtime.</strong> Look for “IMAX 70mm” in the <em>Dune</em> listing if you want a film print. A showtime labeled simply “IMAX” can use digital projection. Our <Link to="/blog/imax-vs-standard-cinema">guide to IMAX, 70mm and standard screenings</Link> explains when the difference might justify a longer trip.</p>
    <figure>
      <ArticleImage src={photo.src} alt="A reel of 70mm film on an IMAX projector at the Jeu de Paume in Paris" width={1000} height={750} />
      <figcaption>An IMAX 70mm film reel at the Jeu de Paume, Paris. <ExternalLink href={photo.source}>Photo by DiscoA340</ExternalLink> · <ExternalLink href={photo.license}>CC0 1.0</ExternalLink>. Resized and compressed.</figcaption>
    </figure>
    <p>Looking up an earlier opening? See the <Link to="/blog/november-2026-movie-releases">November U.S. release calendar</Link>. For a night at home, pick something from our <Link to="/blog/best-sci-fi-movies-2026">2026 sci-fi watchlist</Link> or try a round of <Link to="/movie-quiz">guessing movies from stills</Link>.</p>
  </>,
};

export default post;
