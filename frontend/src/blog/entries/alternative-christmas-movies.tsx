import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const cover = "/blog-assets/alternative-christmas-movies.webp";
const holdovers = "https://www.universalpicturesathome.com/movies/the-holdovers";
const tokyo = "https://tv.apple.com/us/movie/tokyo-godfathers/umc.cmc.3clh5wigrj6nrii23l4miv11j";
const gkids = "https://gkids.com/films/tokyo-godfathers/";
const carol = "https://tv.apple.com/us/movie/carol/umc.cmc.3mtykklssx0817gml31vu9aaq";
const bfiCarol = "https://www.bfi.org.uk/lists/10-great-films-set-department-stores";
const tangerine = "https://tv.apple.com/us/movie/tangerine/umc.cmc.68czchw7opvi5dhnudzb4bobb";
const magnolia = "https://www.magpictures.com/tangerine/";
const batman = "https://tv.apple.com/us/movie/batman-returns/umc.cmc.zebdhe8v15m7ey865c0kmgf1";
const gothamTree = "https://www.youtube.com/watch?v=iAowfELuCl4";

const post: BlogPost = {
  slug: "alternative-christmas-movies",
  title: "Christmas Movies for When You Want Something Different",
  seoTitle: "Alternative Christmas Movies: Five Picks by Mood",
  excerpt: "Pick an alternative Christmas movie by mood and time. Compare five films from Tokyo Godfathers to Batman Returns, with spoiler-free notes and U.S. listings.",
  date: "2026-12-03",
  tags: ["Streaming & New Releases", "Comedy", "Drama", "Action", "Animation"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/alternative-christmas-movies-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "quick-pick", label: "Five Christmas movies by mood" },
    { id: "warmth", label: "Warmth with some friction" },
    { id: "city", label: "Two speeds for a city Christmas" },
    { id: "gotham", label: "A Christmas tree and a bad feeling" },
    { id: "viewing", label: "U.S. viewing notes" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Universal Pictures At Home | The Holdovers details and viewing options", url: holdovers },
    { label: "GKIDS | Tokyo Godfathers synopsis and editions", url: gkids },
    { label: "Apple TV U.S. | Tokyo Godfathers running time and languages", url: tokyo },
    { label: "Apple TV U.S. | Carol listing", url: carol },
    { label: "BFI | The toy department scene in Carol", url: bfiCarol },
    { label: "Magnolia Pictures | Tangerine synopsis", url: magnolia },
    { label: "Apple TV U.S. | Tangerine running time and content advisories", url: tangerine },
    { label: "Apple TV U.S. | Batman Returns running time and rating", url: batman },
    { label: "DC | The Christmas tree scene from Batman Returns", url: gothamTree },
  ],
  content: () => <>
    <p>Pick <em>Tokyo Godfathers</em> if you want some Christmas warmth and have about 90 minutes. Pick <em>The Holdovers</em> if you have a longer evening and want the warmth to take its time. For a quiet romance, choose <em>Carol</em>. If the room wants more noise, <em>Tangerine</em> gives you a chase across Los Angeles and <em>Batman Returns</em> gives you a city that should have canceled its tree lighting.</p>
    <p>We chose films where the holiday puts people in a situation they would rarely face on an ordinary day. The school empties, a gift brings two strangers together, or a city gathers under a tree. Those details tell you more about the evening than the amount of snow on the poster.</p>

    <section className="hq-release-index" aria-labelledby="quick-pick">
      <h2 id="quick-pick" tabIndex={-1}>Five alternative Christmas movies by mood</h2>
      <table>
        <caption>Choose for the people in the room. Times come from the linked U.S. listings.</caption>
        <thead><tr><th scope="col">Film and time</th><th scope="col">Pick it for</th><th scope="col">Consider first</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#warmth"><em>Tokyo Godfathers</em></a><br />1h 31m</th><td>A brisk, warm group watch</td><td>Child abandonment. Japanese audio and English dub listed.</td></tr>
          <tr><th scope="row"><a href="#warmth"><em>The Holdovers</em></a><br />2h 14m</th><td>Slow-building, prickly company</td><td>Bereavement and strong language</td></tr>
          <tr><th scope="row"><a href="#city"><em>Carol</em></a><br />1h 58m</th><td>Quiet attention and romantic tension</td><td>Family pressure. Better in a room that settles down.</td></tr>
          <tr><th scope="row"><a href="#city"><em>Tangerine</em></a><br />1h 24m</th><td>Fast, funny adult company</td><td>Explicit language and sexual content</td></tr>
          <tr><th scope="row"><a href="#gotham"><em>Batman Returns</em></a><br />2h 6m</th><td>Gothic action with a crooked sense of humor</td><td>Dark fantasy violence</td></tr>
        </tbody>
      </table>
    </section>

    <figure>
      <ArticleImage src={cover} alt="Original illustration of four holiday scenes: a lit window, a city street, a shop display and a tree in a dark plaza" width={1200} height={675} />
      <figcaption>Four places to spend a holiday evening. Original Hard Quiz illustration.</figcaption>
    </figure>

    <h2 id="warmth" tabIndex={-1}>Warmth with some friction</h2>
    <p>In <em>Tokyo Godfathers</em> (2003), three people without a home spend Christmas Eve looking for the family of a baby they find in a rubbish heap. The search gives a mixed group of viewers an immediate question to follow. The scrapes along the way leave room for humor without making the baby's situation light. <ExternalLink href={gkids}>GKIDS lists on-demand options</ExternalLink>, including separate original-language and English-dub listings on Prime Video. Agree on the version before everyone sits down.</p>
    <p><em>The Holdovers</em> (2023) gets its warmth from people who have run out of ways to avoid one another. A boarding school's holiday departure leaves a teacher, a student and a grieving cook on the same campus. Choose it over <em>Tokyo Godfathers</em> when you want to hear those people talk their way into or out of a bad mood. At the listed runtimes, the school break takes 43 minutes more than the search through Tokyo. <ExternalLink href={holdovers}>Universal lists the U.S. digital and disc editions</ExternalLink>.</p>

    <h2 id="city" tabIndex={-1}>Two speeds for a city Christmas</h2>
    <p>In <em>Carol</em> (2015), a customer can ask a toy clerk about a train set without anyone giving the conversation a second thought. <ExternalLink href={bfiCarol}>The BFI singles out that department-store encounter</ExternalLink>. Watch how the transaction gives Therese and Carol a reason to keep talking while each has to guess how much the other means. It's the pick for two people who want to pay attention to a glance across a counter.</p>
    <p><em>Tangerine</em> (2015) sends two friends out from a doughnut shop into Los Angeles on Christmas Eve. Sin-Dee wants answers about her boyfriend, and Alexandra has an evening of her own to get to. <ExternalLink href={magnolia}>Magnolia's synopsis</ExternalLink> follows the rush through different corners of the city. We would choose it over <em>Carol</em> for friends who want the energy of an argument that keeps acquiring witnesses. At 84 minutes in the linked U.S. listing, it leaves six minutes inside a 90-minute slot before breaks or ads.</p>

    <h2 id="gotham" tabIndex={-1}>A Christmas tree and a bad feeling</h2>
    <p>The crowd in <em>Batman Returns</em> (1992) knows where to look. Gotham has put a tree in the plaza and made a ceremony of turning the lights on. In <ExternalLink href={gothamTree}>DC's clip of the ceremony</ExternalLink>, the Penguin lurks beneath the streets while the city looks up. We like the tree as a piece of misdirection. It lets Burton put civic cheer on display and keep trouble just outside the crowd's field of view. Pick Gotham if the group wants a big, dark spectacle. The <ExternalLink href={batman}>U.S. listing</ExternalLink> gives it a PG-13 rating for dark violence.</p>

    <h2 id="viewing" tabIndex={-1}>U.S. viewing notes</h2>
    <p>We checked the public U.S. listings on <time dateTime="2026-12-03">December 3, 2026</time>. <em>The Holdovers</em> uses Universal's runtime. The other times come from the Apple TV listings for <ExternalLink href={tokyo}><em>Tokyo Godfathers</em></ExternalLink>, <ExternalLink href={carol}><em>Carol</em></ExternalLink>, <ExternalLink href={tangerine}><em>Tangerine</em></ExternalLink> and <ExternalLink href={batman}><em>Batman Returns</em></ExternalLink>. Check the offer and audio options in your region before paying. We used public catalog pages and did not test playback. This source-based guide was prepared with AI assistance.</p>
    <p>If the room has already agreed on Dickens, use our <Link to="/blog/a-christmas-carol-movie-versions">comparison of six versions of <em>A Christmas Carol</em></Link>.</p>
    <p>If the group would rather spend the evening guessing who did it, compare our <Link to="/blog/movies-like-knives-out">ensemble mysteries and comic whodunits</Link>.</p>
    <p>Planning December 31 instead? Our <Link to="/blog/new-years-eve-movies">New Year’s Eve movie guide</Link> works backward from midnight so the credits can finish before the countdown.</p>
  </>,
};

export default post;
