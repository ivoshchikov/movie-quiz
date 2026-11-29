import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const checkedOn = "2026-11-29";
const cover = "/blog-assets/avengers-doomsday-guide.webp";
const release = "https://movies.disney.com/avengers-doomsday";
const countdown = "https://www.disneyplus.com/explore/articles/countdown-to-avengers-doomsday";
const encoreGuide = "https://www.disneyplus.com/explore/articles/avengers-endgame-encore";
const russo = "https://thewaltdisneycompany.com/news/russo-brothers-avengers-endgame-doomsday/";
const russoInterview = "https://ew.com/joe-russo-says-marvel-fans-need-to-see-avengers-endgame-rerelease-before-doomsday-12071500";
const dinner = "https://video.disney.com/watch/the-fantastic-four-first-steps-official-clip-sunday-dinner-in-theaters-july-25-6395971aedc03deb74851fcd";
const schreier = "https://thewaltdisneycompany.com/news/marvel-studios-thunderbolts-director-jake-schreier/";
const vault = "https://www.thewrap.com/thunderbolts-jake-schreier-interview-making-of/";
const recap = "https://tv.apple.com/us/episode/avengers-endgame/umc.cmc.3tq9e379h94feexotlzpaeotx?showId=umc.cmc.32gbsbz7ufzoh399yyrru07fv";

const films = {
  firstSteps: { title: "The Fantastic Four: First Steps", minutes: 116, url: "https://www.disneyplus.com/browse/entity-2142a7a9-4c49-438d-a492-296c4e08b714" },
  thunderbolts: { title: "Thunderbolts*", minutes: 128, url: "https://www.disneyplus.com/browse/entity-f51dce23-7d8f-490a-9f0c-be1b5432c2a9" },
  encore: { title: "Avengers Endgame: Encore", minutes: 188, url: "https://www.disneyplus.com/browse/entity-28e07482-7213-4ce6-94ca-bd195963ca81" },
  endgame: { title: "Avengers: Endgame (original cut)", minutes: 185, url: "https://www.disneyplus.com/browse/entity-b39aa962-be56-4b09-a536-98617031717f" },
  infinityWar: { title: "Avengers: Infinity War", minutes: 154, url: "https://www.disneyplus.com/browse/entity-9a136e06-852a-41bf-b71d-fa061cb43225" },
  xmen: { title: "X-Men", minutes: 105, url: "https://www.disneyplus.com/browse/entity-e9f59c82-de76-4a18-a849-192532ff9b2d" },
  x2: { title: "X2", minutes: 134, url: "https://www.disneyplus.com/browse/entity-54748282-5bf7-496c-8db9-a9aa3b7f57ac" },
  wakanda: { title: "Black Panther: Wakanda Forever", minutes: 163, url: "https://www.disneyplus.com/browse/entity-86e14fdb-3841-4282-ad38-07c8c4aab4b6" },
};

function watchTime(...minutes: number[]) {
  const total = minutes.reduce((sum, value) => sum + value, 0);
  return `${Math.floor(total / 60)}h ${total % 60}m`;
}

const newTeams = watchTime(films.thunderbolts.minutes, films.firstSteps.minutes);
const threeFilms = watchTime(films.encore.minutes, films.thunderbolts.minutes, films.firstSteps.minutes);
const avengersPair = watchTime(films.infinityWar.minutes, films.encore.minutes);
const mutantPair = watchTime(films.xmen.minutes, films.x2.minutes);

const post: BlogPost = {
  slug: "avengers-doomsday-what-to-watch-first",
  title: "Before Avengers: Doomsday: What to Watch First",
  seoTitle: "What to Watch Before Avengers: Doomsday",
  excerpt: "Choose what to watch before Avengers: Doomsday with a 4h 4m two-film route, the right Endgame cut, and optional X-Men context. A spoiler-free guide.",
  date: "2026-11-29",
  tags: ["Streaming & New Releases", "Action", "Marvel", "Sci-Fi"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/avengers-doomsday-guide-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "watch-order", label: "Choose a watch order by time" },
    { id: "the-new-teams", label: "First Steps and Thunderbolts*" },
    { id: "endgame-encore", label: "Which version of Endgame to watch" },
    { id: "optional-context", label: "X-Men and other optional background" },
    { id: "disney-recommendations", label: "What Disney and the Russos recommend" },
    { id: "us-release", label: "U.S. release and viewing details" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    ...Object.values(films).map(film => ({ label: `Disney+ U.S. | ${film.title} and running time`, url: film.url })),
    { label: "Disney | The Fantastic Four Sunday dinner clip", url: dinner },
    { label: "The Walt Disney Company | Thunderbolts* director Jake Schreier interview", url: schreier },
    { label: "TheWrap | Jake Schreier on shooting the vault scene (plot details)", url: vault },
    { label: "Apple TV U.S. | Official Endgame recap episode and runtime (ending spoilers)", url: recap },
    { label: "Disney+ | What changed in Avengers Endgame: Encore (earlier-film plot details)", url: encoreGuide },
    { label: "The Walt Disney Company | Russo interview about the Encore footage (plot details)", url: russo },
    { label: "Entertainment Weekly | Joe Russo on the Encore re-release", url: russoInterview },
    { label: "Disney+ | Countdown to Doomsday collection", url: countdown },
    { label: "Disney Movies | Doomsday release, cast and trailers", url: release },
  ],
  content: () => <>
    <p>At the Fantastic Four's dinner table, turning up late is a family offense. The people in <em>Thunderbolts*</em> have to work out whether they trust each other enough to leave a room together. Those are two useful things to know before Marvel asks you to follow both groups in the same movie.</p>
    <p><strong>If you remember <em>Endgame</em>, watch <em>Thunderbolts*</em> and <em>The Fantastic Four: First Steps</em>. The pair takes {newTeams}.</strong> Start with <em>First Steps</em> if you're new to Marvel and have less than two hours. If your main question is how the old Avengers story connects to the new one, give the evening to <em>Avengers Endgame: Encore</em>. The two-film route refreshes the newer teams. <em>Encore</em> serves a different purpose.</p>

    <section className="hq-release-index" aria-labelledby="watch-order">
      <h2 id="watch-order" tabIndex={-1}>What to watch before Avengers: Doomsday</h2>
      <table>
        <caption>Pick the gap you want to fill. Film times use U.S. Disney+ listings.</caption>
        <thead><tr><th scope="col">Your situation</th><th scope="col">Time</th><th scope="col">Start with</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#endgame-encore">Need a quick recap</a></th><td>47m</td><td><em>Endgame</em> podcast</td></tr>
          <tr><th scope="row"><a href="#the-new-teams">New to Marvel</a></th><td>{watchTime(films.firstSteps.minutes)}</td><td><em>First Steps</em></td></tr>
          <tr><th scope="row"><a href="#the-new-teams">Remember the old Avengers</a></th><td>{newTeams}</td><td><em>Thunderbolts*</em>, then <em>First Steps</em></td></tr>
          <tr><th scope="row"><a href="#endgame-encore">Want the new bridge scenes</a></th><td>{watchTime(films.encore.minutes)}</td><td><em>Endgame: Encore</em></td></tr>
          <tr><th scope="row"><a href="#endgame-encore">Missed the 2018–2019 finale</a></th><td>{avengersPair}</td><td><em>Infinity War</em>, then <em>Encore</em></td></tr>
          <tr><th scope="row"><a href="#the-new-teams">Want both newer teams and the bridge</a></th><td>{threeFilms}</td><td><em>Encore</em>, then the newer pair</td></tr>
        </tbody>
      </table>
    </section>

    <figure>
      <ArticleImage src={cover} alt="Original illustration of blank cinema tickets and a strip of film on a dark counter" width={1200} height={675} />
      <figcaption>Pick the films that fit the evenings you have. Original Hard Quiz illustration, made with AI.</figcaption>
    </figure>

    <h2 id="the-new-teams" tabIndex={-1}>The two-film route for the newer teams</h2>
    <h3><em>Thunderbolts*</em> and the price of working together</h3>
    <p>In the opening vault fight, the people who will become a team are busy pursuing different targets. Director Jake Schreier <ExternalLink href={vault}>explains how the camera angles make their separate agendas readable (plot details)</ExternalLink>. Try following who looks at whom before the first fight breaks out. The angles give you a way into a crowded scene and a baseline for seeing how far these characters have to come to work together.</p>
    <p><ExternalLink href={films.thunderbolts.url}><em>Thunderbolts*</em> on Disney+</ExternalLink> takes {watchTime(films.thunderbolts.minutes)} and gives the group its starting point. <ExternalLink href={schreier}>Schreier connects their eventual bond to their setbacks</ExternalLink>. If you remember Yelena or Bucky from earlier films, that history can make the reunion richer.</p>

    <h3><em>The Fantastic Four: First Steps</em> and the family already at the table</h3>
    <p>In Disney's <ExternalLink href={dinner}>Sunday dinner clip</ExternalLink>, Johnny notices that Reed and Sue are late. It is a tiny complaint from someone who knows exactly how this household usually runs. That is why we would hand <ExternalLink href={films.firstSteps.url}><em>First Steps</em> on Disney+</ExternalLink> to a newcomer first. Within a scene you can see who is allowed to tease whom. The film starts with a family that already has habits and with a retro-futurist world that already knows them as heroes.</p>
    <p>The two films work in either order. We put <em>Thunderbolts*</em> first for the change in company. After watching people build an alliance under pressure, sit down with the four who already expect each other for dinner. If you can make only one of those appointments, <em>First Steps</em> takes {watchTime(films.firstSteps.minutes)}.</p>

    <h2 id="endgame-encore" tabIndex={-1}>Should you watch the original Endgame or Encore?</h2>
    <p>For a planned rewatch, choose <ExternalLink href={films.encore.url}><em>Avengers Endgame: Encore</em></ExternalLink>. Disney+ describes it as the <ExternalLink href={encoreGuide}>updated cut of the 2019 film (earlier-film plot details)</ExternalLink>, with additional scenes linking to <em>Doomsday</em>. The U.S. listing runs {watchTime(films.encore.minutes)}. <ExternalLink href={films.endgame.url}>The original cut</ExternalLink> is still a separate listing at {watchTime(films.endgame.minutes)}. Watching <em>Encore</em> covers the original story and the new scenes in one sitting.</p>
    <p>If you missed that phase of the Avengers entirely, start with <ExternalLink href={films.infinityWar.url}><em>Infinity War</em></ExternalLink>. It gives <em>Endgame</em> the problem and the history it assumes when the original team regroups. The pair takes {avengersPair}, so put one on each night. If the group already knows how the Thanos story sets up <em>Endgame</em>, use that earlier slot for the two 2025 teams or leave it free.</p>
    <p><strong>Already saw <em>Endgame</em> and have under an hour?</strong> Marvel's <ExternalLink href={recap}>47-minute official <em>Endgame</em> recap (ending spoilers)</ExternalLink> revisits the 2019 story. It can serve as a memory jog. Save time for the <em>Encore</em> cut itself if you want its new footage.</p>
    <p>For the three-film route, give <em>Encore</em> its own evening. The 2025 pair makes a {newTeams} double feature or two shorter nights. A group new to <em>Infinity War</em> can add it to that plan for <strong>{watchTime(films.infinityWar.minutes, films.encore.minutes, films.thunderbolts.minutes, films.firstSteps.minutes)}</strong> across all four films.</p>

    <h2 id="optional-context" tabIndex={-1}>Do you need the X-Men movies too?</h2>
    <p>If you want to recognize the returning mutant group, <ExternalLink href={films.xmen.url}><em>X-Men</em> (2000)</ExternalLink> is the compact starting point at {watchTime(films.xmen.minutes)}. Watch the difference between the public debate over mutants and the space Xavier makes for them at his school. That tells you why Xavier and Magneto can care about the same people and still clash over what to do for them. The <ExternalLink href={release}>announced <em>Doomsday</em> cast</ExternalLink> includes Patrick Stewart and Ian McKellen among several returning X-Men actors.</p>
    <p>Add <ExternalLink href={films.x2.url}><em>X2</em> (2003)</ExternalLink> for Alan Cumming's Nightcrawler and more time with those characters. Both films take {mutantPair}. They give you the history of the performers and relationships. Disney's cast and premise leave the precise continuity of the new film open.</p>
    <p><strong>Choose one other branch only if it fills a gap you care about.</strong> <ExternalLink href={films.wakanda.url}><em>Wakanda Forever</em></ExternalLink> spends {watchTime(films.wakanda.minutes)} with Shuri and Namor, including why Wakanda and Talokan approach each other warily. <em>Loki</em> is a two-season option for viewers interested in the timeline rules and the TVA. <em>Deadpool &amp; Wolverine</em> is a different sort of multiverse detour, built around the pleasure of recognizing characters from other films. <ExternalLink href={countdown}>Disney+'s wider collection</ExternalLink> gives those longer routes a place to start.</p>

    <h2 id="disney-recommendations" tabIndex={-1}>What Disney and the Russos actually recommend</h2>
    <p><ExternalLink href={countdown}>Disney+'s <em>Countdown to Doomsday</em> guide</ExternalLink>, revised November 25, groups a broader collection around the Avengers, mutants, the multiverse and newer teams. These are studio-curated options to explore. Our routes above are Hard Quiz recommendations for a limited amount of time.</p>
    <p><em>Encore</em> has a more direct endorsement. Joe Russo <ExternalLink href={russoInterview}>called the re-release “required viewing” in a Fandango interview, as reported by <em>Entertainment Weekly</em></ExternalLink>. In <ExternalLink href={russo}>Disney's interview with the directors (plot details)</ExternalLink>, Anthony Russo explains how the new footage connects the two films. That is a reason to prioritize the cut if the bridge is what you want. The two-film route above prepares you for the 2025 teams specifically.</p>

    <h2 id="us-release" tabIndex={-1}>U.S. release date and where to watch</h2>
    <p><em>Avengers: Doomsday</em> opens in U.S. theaters on <time dateTime="2026-12-18">December 18, 2026</time>. <ExternalLink href={release}>Disney's film page</ExternalLink> lists the PG-13 rating, tickets and trailers. If you want to go in with the fewest plot details, go straight from the film page to the ticket listing.</p>
    <p>We checked the U.S. Disney+ listings and announced release on <time dateTime={checkedOn}>November 29, 2026</time>. The totals add the displayed film runtimes for those editions. Allow extra time for breaks and any ads. The guide was prepared with AI assistance using the sources below.</p>
    <p>Choosing a December 18 screening with friends? Compare the two releases in our <Link to="/blog/december-2026-movie-releases#avengers-doomsday">December U.S. movie release calendar</Link>, or see what to watch and read <Link to="/blog/dune-part-three-what-to-watch-first">before <em>Dune: Part Three</em></Link>.</p>
  </>,
};

export default post;
