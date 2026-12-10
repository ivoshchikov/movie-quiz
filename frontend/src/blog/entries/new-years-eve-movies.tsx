import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const cover = "/blog-assets/new-years-eve-movies.webp";
const harry = "https://tv.apple.com/us/movie/when-harry-met-sally/umc.cmc.3n0qubhb7c64zuw893z0vfdov";
const harryStudio = "https://www.20thcenturystudios.com/movies/when-harry-met-sally";
const thinMan = "https://athome.fandango.com/content/browse/details/After-the-Thin-Man/10458";
const thinManApple = "https://tv.apple.com/us/movie/after-the-thin-man/umc.cmc.t97sv91cqln95m01imlwik4u";
const thinManAfi = "https://catalog.afi.com/Film/3674-AFTER-THE-THIN-MAN";
const poseidon = "https://tv.apple.com/us/movie/the-poseidon-adventure/umc.cmc.2g2i5nifm1bpdqcwxymilpskk";
const apartment = "https://tv.apple.com/us/movie/the-apartment/umc.cmc.1720r16d0p7cvx2aciwwxotnj";
const apartmentAfi = "https://catalog.afi.com/Film/53080-the-apartment";
const newYearBfi = "https://www.bfi.org.uk/lists/new-years-eve-film-10-classic-movie-moments";

const post: BlogPost = {
  slug: "new-years-eve-movies",
  title: "New Year’s Eve Movies: Choose Your Last Film of the Year",
  seoTitle: "New Year’s Eve Movies: Four Picks Before Midnight",
  excerpt: "Pick a New Year’s Eve movie by mood and start time. Compare four films and work backward from midnight, with a 15-minute buffer for your own countdown.",
  date: "2026-12-10",
  tags: ["Streaming & New Releases", "Comedy", "Drama", "Mystery"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/new-years-eve-movies-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "latest-starts", label: "Four movies and their latest start times" },
    { id: "romance", label: "Two kinds of romantic evening" },
    { id: "group", label: "A party that becomes a puzzle or a rescue" },
    { id: "double-bill", label: "Fit a double bill before midnight" },
    { id: "viewing", label: "U.S. listings and runtime differences" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "20th Century Studios | When Harry Met Sally… synopsis and release", url: harryStudio },
    { label: "Apple TV U.S. | When Harry Met Sally… runtime and advisory", url: harry },
    { label: "Fandango at Home | After the Thin Man catalog runtime", url: thinMan },
    { label: "Apple TV U.S. | After the Thin Man alternate listed runtime", url: thinManApple },
    { label: "AFI Catalog | After the Thin Man (full plot)", url: thinManAfi },
    { label: "Apple TV U.S. | The Poseidon Adventure (1972) runtime and premise", url: poseidon },
    { label: "Apple TV U.S. | The Apartment runtime and opening setup", url: apartment },
    { label: "AFI Catalog | The Apartment (full plot)", url: apartmentAfi },
    { label: "BFI | New Year’s Eve on film (contains spoilers)", url: newYearBfi },
  ],
  content: () => <>
    <p>If everyone settles in at 10 p.m., choose <em>When Harry Met Sally…</em> (1989). The U.S. Apple TV listing puts it at 95 minutes, which gets you to about 11:35 and leaves time to find the countdown. Start earlier for the dry wit of <em>After the Thin Man</em>, the rougher romance of <em>The Apartment</em>, or the spectacle of <em>The Poseidon Adventure</em>.</p>
    <p>Each of these films puts New Year’s Eve to work. A party can hurry along a conversation, put a detective back on duty or leave a ship full of passengers in the wrong room. That gives you a better way to choose than counting the number of toasts.</p>

    <section className="hq-release-index" aria-labelledby="latest-starts">
      <h2 id="latest-starts" tabIndex={-1}>Four New Year’s Eve movies and their latest start times</h2>
      <table>
        <caption>Approximate local start times for a film that ends by 11:45 p.m. Allow extra time for ads or pauses.</caption>
        <thead><tr><th scope="col">Film and runtime</th><th scope="col">Pick it for</th><th scope="col">Start by</th></tr></thead>
        <tbody>
          <tr><th scope="row"><ExternalLink href={harry}><em>When Harry Met Sally…</em></ExternalLink><br />95 min · Apple TV U.S.</th><td>A talky, funny romance</td><td>10:10 p.m.</td></tr>
          <tr><th scope="row"><ExternalLink href={thinMan}><em>After the Thin Man</em></ExternalLink><br />112 min · Fandango at Home</th><td>Banter and a case to solve</td><td>9:53 p.m.</td></tr>
          <tr><th scope="row"><ExternalLink href={poseidon}><em>The Poseidon Adventure</em> (1972)</ExternalLink><br />117 min · Apple TV U.S.</th><td>A crowd-pleasing disaster film</td><td>9:48 p.m.</td></tr>
          <tr><th scope="row"><ExternalLink href={apartment}><em>The Apartment</em></ExternalLink><br />125 min · Apple TV U.S.</th><td>A bittersweet choice for a quieter room</td><td>9:40 p.m.</td></tr>
        </tbody>
      </table>
    </section>

    <h2 id="romance" tabIndex={-1}>Two kinds of romantic evening</h2>
    <p>Harry and Sally start out arguing on a long car ride and cross paths for years. Their <ExternalLink href={harryStudio}>friendship</ExternalLink> gets them this far. New Year’s Eve gives them a deadline to say what they mean. We’d choose this for people who like a romance they can hear developing. Someone can change their mind within a line of dialogue. Save it for after dinner if the table is still talking over the screen. The U.S. listing rates it R and flags sexual content and language.</p>
    <p>In <em>The Apartment</em> (1960), lending out a key counts as office politics. A clerk lets his bosses use his apartment and gets ahead at work. That setup makes every favor worth a second look, and it gives the turn of the year a sharper edge than the party in <em>When Harry Met Sally…</em>. Give Billy Wilder the earlier slot if you want to sit with those choices. The film deals with workplace exploitation and attempted suicide.</p>

    <h2 id="group" tabIndex={-1}>A party that becomes a puzzle or a rescue</h2>
    <p>Nick and Nora Charles get home on New Year’s Eve to find a party already under way. In <em>After the Thin Man</em> (1936), their hope for a quiet night barely survives the front door. Pick it for friends who want to follow a missing-person case through a holiday crowd. There’s a new case to follow if you’ve never seen the first film. Keep the subtitles handy if people will be talking: a remark at dinner can carry more weight than the room gives it.</p>
    <p>For a group less inclined to track names and alibis, <em>The Poseidon Adventure</em> (1972) gives everyone the same problem. A wave capsizes a ship at New Year, and the route out runs up through spaces designed to be climbed down. You can follow the basic problem from across the room. The choice comes with peril and deaths, so check that the group wants a disaster film before supplying one.</p>

    <h2 id="double-bill" tabIndex={-1}>Fit a double bill before midnight</h2>
    <p>For an early start, put <em>After the Thin Man</em> first and <em>When Harry Met Sally…</em> second. The mystery gives people a case to discuss in the break, and the shorter romance leaves room for the evening to change pace. The two listed runtimes add up to about <strong>3h 27m</strong> (112 + 95 minutes). Add 10 minutes to switch films and 15 for your own countdown, and the latest planned start is <strong>8:08 p.m.</strong> Starting at 8 p.m. buys eight more minutes. If you have to wait for the late arrivals, keep the shorter film for a one-movie plan.</p>
    <figure>
      <ArticleImage src={cover} alt="Original illustration of a film strip crossing a clock that reads 11:50" width={1200} height={675} />
      <figcaption>Original Hard Quiz illustration.</figcaption>
    </figure>

    <h2 id="viewing" tabIndex={-1}>U.S. listings and runtime differences</h2>
    <p>We checked the public Apple TV U.S. listings on <time dateTime="2026-12-10">December 10, 2026</time>. Fandango’s U.S. catalog lists <em>After the Thin Man</em> at 112 minutes, while <ExternalLink href={thinManApple}>Apple’s U.S. record</ExternalLink> gives 107. The studio lists <em>When Harry Met Sally…</em> at 96 minutes, one minute longer than Apple. Check the runtime and offer you see before committing. Some catalog synopses reveal plot details. We used public title pages and did not test playback. This source-based guide was prepared with AI assistance.</p>
    <p>For a different holiday night, see our <Link to="/blog/alternative-christmas-movies">five alternative Christmas movies</Link>.</p>
  </>,
};

export default post;
