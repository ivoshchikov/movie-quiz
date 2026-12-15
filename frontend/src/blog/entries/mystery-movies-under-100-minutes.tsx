import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const cover = "/blog-assets/mystery-movies-under-100-minutes.webp";
const sources = {
  following: "https://www.criterion.com/films/28030-following",
  followingFestival: "https://iffr.com/en/iffr/1999/films/following",
  followingBfi: "https://www.bfi.org.uk/film/36d6b5b2-b8a1-5b72-aa3e-a796419e0468/following",
  identity: "https://tv.apple.com/us/movie/identity/umc.cmc.5c9klf5phtha7j0tktw4ycuaw",
  identityStudio: "https://www.sonypictures.com/movies/identity",
  weekendAway: "https://www.netflix.com/title/81283586",
  netflixTiming: "https://www.netflix.com/tudum/articles/90-minute-movies",
  ladyVanishes: "https://www.criterion.com/films/358",
  ladyVanishesBfi: "https://player.bfi.org.uk/rentals/film/watch-the-lady-vanishes-1938-online",
};

const post: BlogPost = {
  slug: "mystery-movies-under-100-minutes",
  title: "Mystery Movies Under 100 Minutes for a Short Movie Night",
  seoTitle: "Mystery Movies Under 100 Minutes: Four Short Picks",
  excerpt: "Find a mystery that fits your evening. Compare four films from 70 to 96 minutes, with a plan for breaks and notes on how each puzzle plays.",
  date: "2026-12-15",
  tags: ["Streaming & New Releases", "Mystery", "Thriller"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/mystery-movies-under-100-minutes-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "time", label: "How much time do you have?" },
    { id: "following", label: "Following asks you to put scenes in order" },
    { id: "identity", label: "Identity spends its 90 minutes on suspicion" },
    { id: "missing", label: "Two disappearances, two kinds of company" },
    { id: "editions", label: "Which runtimes did we use?" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Criterion | Following, edition runtime and premise", url: sources.following },
    { label: "International Film Festival Rotterdam | Following, 1998 film year", url: sources.followingFestival },
    { label: "BFI | Following, alternate listed runtime", url: sources.followingBfi },
    { label: "Apple TV U.S. | Identity, runtime and content advisory", url: sources.identity },
    { label: "Sony Pictures | Identity, motel setup", url: sources.identityStudio },
    { label: "Netflix | The Weekend Away, title and premise", url: sources.weekendAway },
    { label: "Netflix Tudum | The Weekend Away, listed runtime", url: sources.netflixTiming },
    { label: "Criterion | The Lady Vanishes, edition runtime and premise", url: sources.ladyVanishes },
    { label: "BFI Player | The Lady Vanishes, passengers and cricket", url: sources.ladyVanishesBfi },
  ],
  content: () => <>
    <p>If the evening has a hard stop in 100 minutes, two of these mysteries fit with ten minutes for pauses. Christopher Nolan’s <em>Following</em> (1998) takes 80 minutes with that buffer and leaves time to talk over the puzzle. James Mangold’s <em>Identity</em> (2003) takes the whole slot. Pick it if the room would rather argue about suspects than sort a story into order.</p>
    <p>If you can stretch past that stop time, <em>The Weekend Away</em> takes 101 minutes with pauses and Alfred Hitchcock’s <em>The Lady Vanishes</em> (1938) takes 106. Both build their opening mystery around a disappearance. One asks you to piece together the previous night, the other to decide which witnesses deserve your trust.</p>

    <section className="hq-release-index" aria-labelledby="time">
      <h2 id="time" tabIndex={-1}>How much time do you have?</h2>
      <table>
        <caption>All four films run under 100 minutes. The planned slot adds ten minutes for pauses. Leave more room if your service runs ads.</caption>
        <thead><tr><th scope="col">Film and runtime</th><th scope="col">The puzzle</th><th scope="col">With pauses</th></tr></thead>
        <tbody>
          <tr><th scope="row"><em>Following</em> (1998)<br />70 min · Criterion</th><td>Sorting scenes. Noir.</td><td>80 min</td></tr>
          <tr><th scope="row"><em>Identity</em> (2003)<br />90 min · Apple TV U.S.</th><td>Naming a suspect. Strong violence and language.</td><td>100 min</td></tr>
          <tr><th scope="row"><em>The Weekend Away</em> (2022)<br />91 min · Netflix Tudum</th><td>Filling gaps in Beth’s account.</td><td>101 min</td></tr>
          <tr><th scope="row"><em>The Lady Vanishes</em> (1938)<br />96 min · Criterion</th><td>Weighing witness accounts. Comic suspense.</td><td>106 min</td></tr>
        </tbody>
      </table>
    </section>

    <h2 id="following" tabIndex={-1}>Following asks you to put scenes in order</h2>
    <p>A young writer follows strangers through London and gets drawn into a criminal scheme. In <em>Following</em>, a scene can make sense on its own and change meaning once you know when it happened. The scrambled chronology makes it a poor choice if people plan to drift in and out. Give it to the group that will pause to work out where a scene belongs.</p>

    <h2 id="identity" tabIndex={-1}>Identity spends its 90 minutes on suspicion</h2>
    <p><em>Identity</em> gathers strangers at a motel in a rainstorm. There are enough people in the opening setup for a roomful of viewers to disagree about whom they trust. The pleasure is putting a name forward and then having to defend it. The <ExternalLink href={sources.identity}>Apple TV U.S. listing</ExternalLink> reports the U.S. R rating for strong violence and language. Pick it for a group that wants the harder edge of a slasher with its suspect list.</p>

    <figure>
      <ArticleImage src={cover} alt="Original illustration of four film strips in increasing lengths against the same time scale" width={1200} height={675} />
      <figcaption>Original Hard Quiz illustration. The table gives the runtimes and pause allowance.</figcaption>
    </figure>

    <h2 id="missing" tabIndex={-1}>Two disappearances, two kinds of company</h2>
    <p><em>The Weekend Away</em> has Beth looking for a friend who disappears during a trip to Croatia. She has to reconstruct the night they spent together. Pick it when you want to follow one person’s search and keep asking what happened during the part she can’t account for.</p>
    <p>In <em>The Lady Vanishes</em>, Iris has a train full of people to ask about her missing traveling companion. Some passengers deny ever seeing her. Two are more interested in getting back to England for the cricket. That divided attention gives the questioning a comic edge. If you have those five extra minutes and want the room to enjoy the odd company as much as the case, take the train.</p>

    <h2 id="editions" tabIndex={-1}>Which runtimes did we use?</h2>
    <p>We checked the linked records on <time dateTime="2026-12-15">December 15, 2026</time>. <em>Following</em> uses Criterion’s 70-minute feature listing and the 1998 film year from Rotterdam’s archive. Criterion lists a chronological edit as a separate extra. Criterion’s catalog labels the film 1999, and the BFI lists 69 minutes. <em>The Weekend Away</em> uses the 91 minutes listed by Netflix Tudum. Runtime records and viewing options can vary by edition and region. Check the listing you plan to use for timing, ads and access. This source-based guide was prepared with AI assistance.</p>
    <p>If the group has a longer slot and wants to compare the jokes, suspects and social games, try our <Link to="/blog/movies-like-knives-out">guide to mysteries like <em>Knives Out</em></Link>.</p>
  </>,
};

export default post;
