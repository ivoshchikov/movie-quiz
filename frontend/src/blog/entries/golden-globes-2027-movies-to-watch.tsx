import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const slug = "golden-globes-2027-movies-to-watch";
const cover = `/blog-assets/${slug}.webp`;
const checkedOn = "2026-12-08";
const nominations = "https://goldenglobes.com/articles/nominations-announced-for-84th-annual-golden-globes/";
const toyStory = "https://movies.disney.com/Toy-Story-5";
const obsession = "https://www.peacocktv.com/stream-movies/obsession";
const bolaNegra = "https://www.netflix.com/tudum/articles/la-bola-negra-release-date-cast-photos";
const bolaNegraRuntime = "https://www.netflix.com/tudum/la-bola-negra";
const hailMary = "https://www.aboutamazon.com/news/entertainment/project-hail-mary-ryan-gosling-amazon-mgm-studios";
const hailMaryRuntime = "https://tv.apple.com/us/movie/project-hail-mary/umc.cmc.7jxdlxvz304lj3iwhtrhbe8fv";
const odyssey = "https://www.universalpicturesathome.com/movies/the-odyssey-2026";
const rayGunn = "https://media.netflix.com/en/only-on-netflix/81756797";
const rayGunnRuntime = "https://www.netflix.com/tudum/ray-gunn";

const post: BlogPost = {
  slug,
  title: "2027 Golden Globe Nominations: Which Movies to Watch",
  seoTitle: "2027 Golden Globe Nominations: Movies to Watch",
  excerpt: "Pick a movie before the January 10 Golden Globes. Compare six nominees by running time, U.S. home availability and the kind of evening you want.",
  date: "2026-12-08",
  tags: ["Streaming & New Releases", "2020s"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: `https://hard-quiz.com/blog-assets/${slug}-640.webp`,
  socialImagePath: cover,
  contents: [
    { id: "where-to-watch", label: "Where to watch the nominated movies" },
    { id: "short-evening", label: "A two-hour slot" },
    { id: "long-evening", label: "A longer evening" },
    { id: "watch-plan", label: "Four picture races in three evenings" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Golden Globes | 84th ceremony date and full list of nominees", url: nominations },
    { label: "Disney | Toy Story 5 on Disney+ and running time", url: toyStory },
    { label: "Peacock | Obsession U.S. streaming, rating and running time", url: obsession },
    { label: "Netflix Tudum | La Bola Negra U.S. streaming and story structure", url: bolaNegra },
    { label: "Netflix Tudum | La Bola Negra title record and running time", url: bolaNegraRuntime },
    { label: "Amazon | Project Hail Mary on Prime Video", url: hailMary },
    { label: "Apple TV U.S. | Project Hail Mary running time", url: hailMaryRuntime },
    { label: "Universal Pictures | The Odyssey on digital and studio running time", url: odyssey },
    { label: "Netflix | Ray Gunn U.S. streaming date and setup", url: rayGunn },
    { label: "Netflix Tudum | Ray Gunn title record and running time", url: rayGunnRuntime },
  ],
  content: () => <>
    <p>Give a two-hour slot to <strong><em>Toy Story 5</em></strong> if kids are choosing with you. If everyone wants horror, the same slot fits <strong><em>Obsession</em></strong>. For one longer evening, we’d pick <strong><em>La Bola Negra</em></strong>. It gives you a film to follow in both the drama and non-English-language races.</p>
    <p>The <ExternalLink href={nominations}>2027 Golden Globe nominations</ExternalLink> were announced December 7, and the ceremony is on <time dateTime="2027-01-10">January 10, 2027</time>. We picked six films from the drama, musical or comedy, and animated picture races with confirmed or announced U.S. home viewing. Each earns its slot by making a different demand on your evening.</p>

    <section className="hq-release-index" aria-labelledby="where-to-watch">
      <h2 id="where-to-watch" tabIndex={-1}>Where to watch the nominated movies in the U.S.</h2>
      <table>
        <caption>U.S. viewing listings checked <time dateTime={checkedOn}>December 8, 2026</time>. Times are from the named listings.</caption>
        <thead><tr><th scope="col">Film</th><th scope="col">Running time</th><th scope="col">At home</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#short-evening"><em>Toy Story 5</em></a></th><td>1h 42m</td><td><ExternalLink href={toyStory}>Disney+</ExternalLink></td></tr>
          <tr><th scope="row"><a href="#short-evening"><em>Obsession</em></a></th><td>1h 48m</td><td><ExternalLink href={obsession}>Peacock</ExternalLink></td></tr>
          <tr><th scope="row"><a href="#short-evening"><em>Ray Gunn</em></a></th><td><ExternalLink href={rayGunnRuntime}>About 2h</ExternalLink></td><td><ExternalLink href={rayGunn}>Netflix from Dec. 18</ExternalLink></td></tr>
          <tr><th scope="row"><a href="#long-evening"><em>Project Hail Mary</em></a></th><td><ExternalLink href={hailMaryRuntime}>2h 36m</ExternalLink></td><td><ExternalLink href={hailMary}>Prime Video</ExternalLink></td></tr>
          <tr><th scope="row"><a href="#long-evening"><em>La Bola Negra</em></a></th><td><ExternalLink href={bolaNegraRuntime}>About 2h 40m</ExternalLink></td><td><ExternalLink href={bolaNegra}>Netflix</ExternalLink></td></tr>
          <tr><th scope="row"><a href="#long-evening"><em>The Odyssey</em></a></th><td>2h 53m</td><td><ExternalLink href={odyssey}>Digital purchase</ExternalLink></td></tr>
        </tbody>
      </table>
    </section>

    <h2 id="short-evening" tabIndex={-1}>A two-hour slot for your group</h2>
    <p><em>Toy Story 5</em> gives a room of different ages something to argue about. <ExternalLink href={toyStory}>Disney’s setup</ExternalLink> puts a tablet in Bonnie’s room and gives the toys a rival for her attention. That’s a dispute children and adults can recognize from opposite sides. We’d choose it for a family night when everyone can come to the film with an opinion of their own.</p>
    <p>For a horror crowd, pick <em>Obsession</em>. <ExternalLink href={obsession}>Peacock’s synopsis</ExternalLink> begins with a man using a wish to win someone over. That gives the group something to argue about before the consequences arrive. When does the horror start for you? The wish already treats somebody else’s feelings as a problem he can solve. The Globes put it in the musical or comedy picture race, and the R-rated horror listing is the label we’d use to invite people.</p>
    <p>Both <em>Ray Gunn</em> and <em>Toy Story 5</em> are up for animated picture. We’d wait for <ExternalLink href={rayGunn}>Netflix’s announced December 18 release</ExternalLink> of <em>Ray Gunn</em> if the group would rather follow a private eye through a retro-future city than revisit Bonnie’s room. The recommendation comes from the advertised detective setup. Netflix lists 1h 59m 31s, so allow a little more than two hours if you expect any pauses.</p>

    <h2 id="long-evening" tabIndex={-1}>A longer evening for a puzzle, a family history or a homecoming</h2>
    <p><em>Project Hail Mary</em> and <em>Obsession</em> compete for the same picture award. The published runtimes differ by <strong>48 minutes</strong>, using Apple’s 156 minutes for <em>Project Hail Mary</em> and Peacock’s 108 for <em>Obsession</em>. Choose the longer film if your group likes working a problem out alongside a character. In <ExternalLink href={hailMary}>Amazon’s setup</ExternalLink>, Ryland Grace starts in a spacecraft with his memory missing, so figuring out what’s happened is part of figuring out what he can do next.</p>
    <p>We’d give the quietest evening to <em>La Bola Negra</em>. The film’s <ExternalLink href={bolaNegra}>directors describe a structure that moves among three generations</ExternalLink> in 1932, 1937 and 2017. We’d watch for what survives each move to a new decade. A family history told in order can give you the cause before the effect. Moving among generations gives you the chance to recognize the connection yourself.</p>
    <p><em>The Odyssey</em> suits a viewer who would rather spend a long evening with a mythic journey. <ExternalLink href={odyssey}>Universal’s home edition</ExternalLink> runs 13 minutes longer than our rounded Netflix time for <em>La Bola Negra</em>. The decision is how you want to use almost three hours. Nolan’s Homer adaptation gives you a journey to hold onto. With <em>La Bola Negra</em>, you’re piecing together a family history across the cuts. Universal links to digital stores if you want to buy <em>The Odyssey</em> separately.</p>

    <h2 id="watch-plan" tabIndex={-1}>Four picture races in three evenings</h2>
    <p>Put <em>Obsession</em> on the short night, keep a longer night free for <em>La Bola Negra</em>, and save <em>Toy Story 5</em> for a group watch. That comes to <strong>6 hours 10 minutes</strong> of film time using the listings above, with Netflix’s 2h 39m 33s rounded to 160 minutes. Allow extra time for pauses and any ads. Between those three films you have a nominee to follow in drama, musical or comedy, animation and non-English-language picture.</p>
    <figure>
      <ArticleImage src={cover} alt="Original illustration comparing three film strips by running time: Toy Story 5 at 102 minutes, Obsession at 108 and La Bola Negra at about 160" width={1200} height={675} />
      <figcaption>The strips share a time scale. Original Hard Quiz illustration.</figcaption>
    </figure>
    <p>If you can do only two evenings, put <em>La Bola Negra</em> beside <em>Toy Story 5</em> for three of those picture races in <strong>4 hours 22 minutes</strong>. If you want one of your evenings out instead, use our <Link to="/blog/december-2026-movie-releases">December U.S. theater calendar</Link> to choose the trip.</p>
    <p>We used public studio, service and awards listings and kept the recommendations to the advertised setups. This guide was prepared with AI assistance.</p>
  </>,
};

export default post;
