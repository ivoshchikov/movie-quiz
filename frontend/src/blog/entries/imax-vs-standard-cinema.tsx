import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const cover = "/blog-assets/imax-vs-standard-cinema.webp";
const formats = "https://www.imax.com/filmed-for-imax";
const battle = "https://www.imax.com/news/one-battle-after-another-in-imax";
const oppenheimer = "https://www.imax.com/news/oppenheimer-in-imax-70mm";
const duneStudio = "https://www.dunemovie.com/";
const duneImax = "https://www.imax.com/movie/dune-part-three";
const dunePrint = "https://www.imax.com/news/dune-part-three-in-imax-70mm-film";
const seattleListing = "https://pacificsciencecenter.org/shows/dune-part-three/";
const seattleTheater = "https://pacificsciencecenter.org/visit/imax/";

const post: BlogPost = {
  slug: "imax-vs-standard-cinema",
  title: "IMAX vs Standard Cinema: How to Choose Your Screening",
  seoTitle: "IMAX vs Standard Cinema: How to Choose",
  excerpt: "Decide when IMAX is worth the upgrade. Compare 1.90:1 and 1.43:1, read digital and 70mm showtime labels, and check the room before you book.",
  date: "2026-12-07",
  tags: ["Explainers & Trivia", "Aspect Ratio"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/imax-vs-standard-cinema-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "ticket", label: "Read the ticket before the poster" },
    { id: "frame", label: "What a taller frame changes" },
    { id: "dune", label: "Two ways to book Dune: Part Three" },
    { id: "decision", label: "When to pay the upgrade" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "IMAX | Filmed For IMAX and expanded ratios", url: formats },
    { label: "IMAX | One Battle After Another film and laser venues (2025)", url: battle },
    { label: "IMAX | Oppenheimer 15/70mm and expanded sequences (2023)", url: oppenheimer },
    { label: "Warner Bros. | Dune: Part Three release dates (plot details)", url: duneStudio },
    { label: "IMAX | Dune: Part Three expanded framing (plot details)", url: duneImax },
    { label: "IMAX | Dune: Part Three 70mm venue list (plot details)", url: dunePrint },
    { label: "Pacific Science Center | Dune: Part Three at PACCAR (plot details)", url: seattleListing },
    { label: "Pacific Science Center | PACCAR theater and accessibility", url: seattleTheater },
  ],
  content: () => <>
    <p>Pay for IMAX if you can name what the extra ticket cost buys at that showtime. It might be a taller image for a film you want to see that way, a specific 70mm print, or a bigger room with good seats. If the upgrade gives you a front-row seat, a longer trip and an unexplained IMAX label, we’d take the better seat at the standard screening.</p>

    <h2 id="ticket" tabIndex={-1}>Read the ticket before the poster</h2>
    <p>Three labels answer three questions. <ExternalLink href={formats}>Filmed For IMAX</ExternalLink> describes how a movie was made with an IMAX presentation in mind. IMAX with Laser describes digital projection. IMAX 70mm Film identifies a projected print in IMAX’s 15-perforation format, as illustrated by <ExternalLink href={oppenheimer}>the <em>Oppenheimer</em> release</ExternalLink>. If the listing just says 70mm and the print is the reason you’re going, ask whether it’s IMAX 15/70.</p>
    <p>A 1.43:1 image can also come from a digital projector. In 2025, <ExternalLink href={battle}>IMAX listed <em>One Battle After Another</em> in 1.43:1</ExternalLink> at select venues, including a film presentation at AMC Lincoln Square and a laser presentation at the Boeing IMAX Theater. IMAX advertised the tall frame throughout that release. For <em>Oppenheimer</em>, its 70mm guide specifies expansion in certain sequences. The two examples show why we check the title and the room together.</p>

    <h2 id="frame" tabIndex={-1}>What a taller frame changes</h2>
    <p>An aspect ratio is width divided by height. Hold the picture width at 10 metres and a 2.39:1 frame is about 4.18 metres tall. At 1.90:1 the frame is 5.26 metres tall, and at 1.43:1 it is 6.99 metres tall. Those frames are about 26% and 67% taller than the 2.39:1 frame, respectively. For a do-it-yourself comparison, draw three rectangles that are each 10 cm wide, using those same numbers in centimetres for the height.</p>
    <figure>
      <ArticleImage src={cover} alt="Original diagram of three equal-width cinema frames at 2.39:1, 1.90:1 and 1.43:1, from shortest to tallest" width={1200} height={675} />
      <figcaption>Same width, three frame heights. Original Hard Quiz diagram.</figcaption>
    </figure>
    <p>Picture a person standing at the bottom of a staircase. A taller composition gives the filmmaker room to keep the person and the landing in the frame together. The drawing shows the space available. What you can actually see depends on how that shot was framed and which version the theater plays. Screen widths and seat distances also vary. Our <Link to="/blog/why-2-39-1-feels-more-cinematic">guide to 2.39:1 composition</Link> shows what one frame can do with the space around a subject.</p>

    <h2 id="dune" tabIndex={-1}>Two ways to book <em>Dune: Part Three</em></h2>
    <p><ExternalLink href={duneStudio}>Warner Bros. lists December 18, 2026 for North America</ExternalLink>, and <ExternalLink href={duneImax}>IMAX advertises over an hour of expanded framing</ExternalLink>. Those announcements tell you why to look at the format. The auditorium and session tell you what you can book.</p>
    <ul>
      <li><strong>AMC Lincoln Square 13, New York.</strong> It’s on <ExternalLink href={dunePrint}>IMAX’s list of <em>Part Three</em> 70mm film venues</ExternalLink>. Use the session explicitly marked IMAX 70mm if you want the print. A title’s venue list tells you where to look for that option. Check the format again on the ticket.</li>
      <li><strong>PACCAR IMAX Theater, Seattle.</strong> Pacific Science Center names PACCAR in <ExternalLink href={seattleListing}>its <em>Part Three</em> showtimes</ExternalLink> and describes the room as digital in <ExternalLink href={seattleTheater}>its theater guide</ExternalLink>. The showtime page gives no maximum aspect ratio for that session. If that determines your choice, ask the cinema before buying.</li>
    </ul>
    <p>These are format examples from public listings checked on <time dateTime="2026-12-07">December 7, 2026</time>. For the story side of the trip, see <Link to="/blog/dune-part-three-what-to-watch-first">what to watch or read before <em>Dune: Part Three</em></Link>.</p>

    <p>If two listings name different edits of the film, use our <Link to="/blog/directors-cut-vs-theatrical-cut">director’s cut and theatrical cut guide</Link> to choose the version before comparing screens.</p>

    <h2 id="decision" tabIndex={-1}>When to pay the upgrade</h2>
    <ol>
      <li><strong>Choose what you want.</strong> For extra picture, ask which ratio this film reaches in this auditorium and whether it changes during the movie. For film projection, check for IMAX 70mm on the showtime.</li>
      <li><strong>Look at the seat map.</strong> Compare the actual seats you can reserve. If you dislike looking up to follow action, give yourself more distance from a tall screen. Check captioning or other access features on the session you plan to book.</li>
      <li><strong>Compare the whole trip.</strong> Put the ticket and fees next to the standard screening’s total. Include the extra travel and the time you’ll get home. If you would happily take the standard seat for the difference, you have your answer.</li>
    </ol>
    <p>We used public format notes and showtime listings. This source-based guide was prepared with AI assistance.</p>
  </>,
};

export default post;
