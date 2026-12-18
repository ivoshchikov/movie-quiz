import FinishBy from "../components/FinishBy";
import CategoryQuestionPreview from "../../components/CategoryQuestionPreview";
import { Link } from "react-router-dom";
import type { BlogPost } from "../types";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";

const coverPath = "/blog-assets/best-thriller-movies-2026-cover.webp";
const official = {
  crime: "https://www.aboutamazon.com/news/entertainment/crime-101-chris-hemsworth-amazon-mgm-studios",
  rip: "https://www.netflix.com/tudum/articles/rip-ben-affleck-matt-damon-release-date-photos-news",
  weight: "https://www.augenschein-filmproduktion.de/en/news/first-trailer-for-the-weight-starring-ethan-hawke-and-russell-crowe.html",
  primetime: "https://a24films.com/films/primetime",
  disclosure: "https://www.peacocktv.com/stream-movies/disclosure-day",
  apex: "https://www.netflix.com/tudum/articles/apex-release-date-cast-news",
  help: "https://www.20thcenturystudios.com/movies/send-help",
};
const viewing = {
  crime: "https://www.primevideo.com/detail/0POWEB96I8FC2W0GIT68SKMQ2V",
  crimeApple: "https://tv.apple.com/us/movie/crime-101/umc.cmc.5ehogrykfkoxztizi9hjo9pd8",
  rip: "https://www.netflix.com/title/81915745",
  weight: "https://athome.fandango.com/content/browse/details/The-Weight/5129384",
  apex: "https://www.netflix.com/title/81763251",
};
const reviews = {
  crime: "https://www.rottentomatoes.com/m/crime_101_2026",
  rip: "https://www.rottentomatoes.com/m/the_rip",
  weight: "https://www.rottentomatoes.com/m/the_weight_2026",
  primetime: "https://www.rottentomatoes.com/m/primetime",
  disclosure: "https://www.rottentomatoes.com/m/disclosure_day",
  apex: "https://www.rottentomatoes.com/m/apex_2026",
  help: "https://www.rottentomatoes.com/m/send_help",
};
const picks = [
  { id: "crime-101", title: "Crime 101", minutes: 142, mood: "A jewel heist seen from three sides" },
  { id: "the-rip", title: "The Rip", minutes: 115, mood: "A police team counting cash and doubting each other" },
  { id: "the-weight", title: "The Weight", minutes: 114, mood: "A dangerous bargain in the wilderness" },
  { id: "primetime", title: "Primetime", minutes: 110, mood: "A TV sting with an audience to please" },
  { id: "disclosure-day", title: "Disclosure Day", minutes: 145, mood: "A conspiracy on a global scale" },
  { id: "apex", title: "Apex", minutes: 98, mood: "A chase through the Australian wild" },
  { id: "send-help", title: "Send Help", minutes: 113, mood: "Office politics with a vicious comic streak" },
];

const post: BlogPost = {
  slug: "best-thriller-movies-2026",
  title: "Best Thriller Movies of 2026 to Watch Tonight",
  seoTitle: "Best Thriller Movies of 2026 to Watch Tonight",
  excerpt: "Set a start time, a deadline and a break to see which of seven 2026 thrillers fit tonight. Compare heists, chases and conspiracies with US viewing links.",
  date: "2026-10-22",
  modified: "2026-12-18",
  tags: ["Streaming & New Releases", "Thriller", "2020s"],
  coverUrl: "https://hard-quiz.com" + coverPath,
  listingCoverUrl: "https://hard-quiz.com" + coverPath,
  socialImagePath: "/blog-assets/best-thriller-movies-2026-social.webp",
  contents: [
    { id: "quick-picks", label: "Seven picks for an 8 p.m. start" },
    ...picks.map(({ id, title }) => ({ id, label: title })),
    { id: "who-holds-advantage", label: "Who holds the advantage?" },
    { id: "where-to-watch", label: "Where to watch in the US" },
    { id: "how-we-chose", label: "How we chose the films" },
    { id: "thriller-questions", label: "Questions before you watch" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Amazon | Crime 101, cast, adaptation and Prime membership", url: official.crime },
    { label: "Prime Video | Crime 101, listed runtime", url: viewing.crime },
    { label: "Apple TV US | Crime 101, alternative runtime", url: viewing.crimeApple },
    { label: "Netflix Tudum | The Rip, premise, credits and runtime", url: official.rip },
    { label: "augenschein | The Weight, premise and US theatrical release", url: official.weight },
    { label: "Fandango at Home | The Weight, runtime and digital offers", url: viewing.weight },
    { label: "A24 | Primetime, cast, release, runtime and digital offers", url: official.primetime },
    { label: "Peacock | Disclosure Day, release, runtime, rating and US viewing", url: official.disclosure },
    { label: "Netflix Tudum | Apex, cast, production and runtime", url: official.apex },
    { label: "20th Century Studios | Send Help, release, runtime and home viewing", url: official.help },
    { label: "Rotten Tomatoes | Crime 101, critical reception and US release", url: reviews.crime },
    { label: "Rotten Tomatoes | The Rip, critical reception", url: reviews.rip },
    { label: "Rotten Tomatoes | The Weight, critical reception", url: reviews.weight },
    { label: "Rotten Tomatoes | Primetime, critical reception", url: reviews.primetime },
    { label: "Rotten Tomatoes | Disclosure Day, critical reception", url: reviews.disclosure },
    { label: "Rotten Tomatoes | Apex, critical reception", url: reviews.apex },
    { label: "Rotten Tomatoes | Send Help, critical reception", url: reviews.help },
  ],
  content: () => <>
    <p><strong>With an 8 p.m. start, give <a href="#crime-101">Crime 101</a> until 10:22.</strong> A jewel thief needs a method he can repeat. The detective needs him to repeat it. Add an insurance broker with a career on the line and you have our pick for a heist you can argue about from three seats on the sofa.</p>
    <p>Need to finish by ten? <a href="#the-rip">The Rip</a> gets you to 9:55 with a team of cops who have every reason to watch each other count money. If you want a break, <a href="#apex">Apex</a> leaves 22 minutes to spare. Both are on Netflix in the US. Allow extra time for ads.</p>

    <figure>
      <ArticleImage src={coverPath} alt="Original Hard Quiz thriller artwork: seven connected case-file markers, a beam of light and the words Thrillers 2026" width={1200} height={675} priority />
      <figcaption>Original Hard Quiz artwork, created for this guide.</figcaption>
    </figure>

    <section className="hq-release-index hq-mystery-index" aria-labelledby="quick-picks">
      <h2 id="quick-picks" tabIndex={-1}>Which thriller fits an 8 p.m. start?</h2>
      <table>
        <caption>Estimated finish times assume uninterrupted playback. <a href="#where-to-watch">Check US viewing options</a></caption>
        <thead><tr><th scope="col">Film and finish time</th><th scope="col">Choose it for</th></tr></thead>
        <tbody>{picks.map(({ id, title, minutes, mood }) => (
          <tr key={id}>
            <th scope="row">
              <a href={"#" + id}>{title}</a>
              <span className="hq-release-note">{minutes} min · {8 + Math.floor(minutes / 60)}:{String(minutes % 60).padStart(2, "0")} p.m.</span>
            </th>
            <td>{mood}</td>
          </tr>
        ))}</tbody>
      </table>
    </section>

    <FinishBy films={picks} />
    <p>Ten minutes for the kettle changes the recommendation. In a two-hour window, <em>The Rip</em> misses the deadline by five minutes. <em>Primetime</em> lands exactly on it. If you also want to argue about the ending before bed, give <em>Apex</em> those spare twelve minutes.</p>

    <section className="hq-watchlist-entry" aria-labelledby="crime-101">
      <h2 id="crime-101" tabIndex={-1}>The tell in Crime 101</h2>
      <p className="hq-watchlist-facts">Directed by Bart Layton · With Chris Hemsworth, Halle Berry, Mark Ruffalo · US opening February 13, 2026</p>
      <p>A detective thinks he’s spotted a pattern in a string of jewel robberies along LA’s 101 freeway. In most heist stories, the thief’s precision is part of the fun. Here, every familiar move gives the detective a little more to work with.</p>
      <p>Halle Berry’s insurance broker gives you a third way into the job. A thief and a detective can each measure success by whether someone gets caught. What would count as a win for a woman weighing up her own professional future? That’s the question worth taking into <ExternalLink href={official.crime}>Layton’s adaptation of Don Winslow’s novella</ExternalLink>. Leave it for a longer evening if you’re after a quick puzzle.</p>
    </section>

    <section className="hq-watchlist-entry" aria-labelledby="the-rip">
      <h2 id="the-rip" tabIndex={-1}>Counting the cash in The Rip</h2>
      <p className="hq-watchlist-facts">Written and directed by Joe Carnahan · With Matt Damon, Ben Affleck, Teyana Taylor, Steven Yeun · Netflix debut January 16, 2026</p>
      <p>Miami police find millions of dollars in a stash house. In <ExternalLink href={official.rip}>Joe Carnahan’s setup</ExternalLink>, the officers have to count the cash before they can leave. Every bundle takes the team closer to a reliable total and gives them more time to wonder who might pocket some of it.</p>
      <p>There’s a good reason to cast Damon and Affleck together here. If you’ve spent years watching them play friends, you may be quicker to trust them than anyone else in the house. For more stories about the cost of walking away, try our <Link to="/blog/single-location-thrillers">single-location thrillers</Link>.</p>
    </section>

    <section className="hq-watchlist-entry" aria-labelledby="the-weight">
      <h2 id="the-weight" tabIndex={-1}>The price of freedom in The Weight</h2>
      <p className="hq-watchlist-facts">Directed by Padraic McKinley · With Ethan Hawke, Russell Crowe, Julia Jones · US opening September 18, 2026</p>
      <p>In Depression-era America, Samuel Murphy faces losing custody of his daughter while he’s in a prison camp. A warden offers him a way back to her if he’ll help smuggle gold across the wilderness. The <ExternalLink href={official.weight}>producer’s announcement</ExternalLink> sets out the terms of the bargain.</p>
      <p>Think about what happens when someone in the group starts to fall behind. There’s the human question of helping a fellow prisoner and the less charitable one of who will have to carry his share. Pick this for a long, uneasy journey with people whose interests only partly overlap.</p>
    </section>

    <section className="hq-watchlist-entry" aria-labelledby="primetime">
      <h2 id="primetime" tabIndex={-1}>The second audience in Primetime</h2>
      <p className="hq-watchlist-facts">Directed by Lance Oppenheim · With Robert Pattinson, Skyler Gisondo, Merritt Wever · US opening September 25, 2026</p>
      <p>Robert Pattinson plays <em>To Catch a Predator</em> host Chris Hansen in <ExternalLink href={official.primetime}>Lance Oppenheim’s dramatization</ExternalLink>, set in 2006. A television sting has two audiences. There’s the person in the room and there’s everyone who’ll watch the footage afterward.</p>
      <p>Imagine the host asking a question he already knows the answer to. Is he trying to establish a fact, or to get a reaction that will make good television? If you’d rather keep your own appetite for suspense out of the investigation, this may be an uncomfortable evening.</p>
    </section>

    <section className="hq-watchlist-entry" aria-labelledby="disclosure-day">
      <h2 id="disclosure-day" tabIndex={-1}>Getting the word out in Disclosure Day</h2>
      <p className="hq-watchlist-facts">Directed by Steven Spielberg · With Emily Blunt, Josh O'Connor, Colin Firth · US opening June 12, 2026</p>
      <p>A meteorologist and a government cybersecurity whistleblower are caught up in a race to reveal evidence of extraterrestrial life. In <ExternalLink href={official.disclosure}>Spielberg and screenwriter David Koepp’s story</ExternalLink>, the distance between knowing something and getting the rest of the world to believe it is big enough for a conspiracy.</p>
      <p>Give this one the biggest screen and the longest slot of the seven. If the discussion in your house is about who gets to stay up for it, Peacock lists a PG-13 rating and a running time of 2 hours and 25 minutes.</p>
    </section>

    <section className="hq-watchlist-entry" aria-labelledby="apex">
      <h2 id="apex" tabIndex={-1}>A climber’s eye for danger in Apex</h2>
      <p className="hq-watchlist-facts">Directed by Baltasar Kormákur · With Charlize Theron, Taron Egerton, Eric Bana · Netflix debut April 24, 2026</p>
      <p>Sasha, a grieving climber, heads into the Australian wilderness and finds herself hunted by a killer. Netflix’s <ExternalLink href={official.apex}>production guide</ExternalLink> describes the New South Wales shoot and Theron’s climbing work.</p>
      <p>Look for the difference between a good route for a climber and a good route for someone being followed. A clear stretch of rock can make the next move easier to see for both people. That’s the appeal of this chase. Several <ExternalLink href={reviews.apex}>reviews collected by Rotten Tomatoes</ExternalLink> take issue with the familiar story, a fair warning if you’re hoping to spend the evening piecing together motives.</p>
    </section>

    <section className="hq-watchlist-entry" aria-labelledby="send-help">
      <h2 id="send-help" tabIndex={-1}>Office politics wash ashore in Send Help</h2>
      <p className="hq-watchlist-facts">Directed by Sam Raimi · With Rachel McAdams, Dylan O'Brien · US opening January 30, 2026</p>
      <p>Two colleagues survive a plane crash and wash up on an island with a workplace grudge between them. The trouble with being the boss is that a job title won’t tell you what’s safe to eat.</p>
      <p>Raimi gives an office grudge a practical test. If the person you most want to prove wrong is the only one who can help you, how long can you afford to enjoy being right? Expect some nasty laughs and R-rated horror. Our <Link to="/blog/best-horror-movies-2026">2026 horror watchlist</Link> looks at the frightening side of the same bargain.</p>
    </section>

    <h2 id="who-holds-advantage" tabIndex={-1}>Who holds the advantage?</h2>
    <p>Put <em>Primetime</em> and <em>Disclosure Day</em> on the same bill and watch the advantage change hands. For a TV host, controlling the image can mean controlling the story. For a whistleblower, a story that depends on one person’s word is a precarious thing. Between films, try agreeing on one image you’d accept as proof of a visitor from another world. With a 15-minute break, the two films take 4 hours and 30 minutes.</p>

    <section className="hq-release-index hq-viewing-index" aria-labelledby="where-to-watch">
      <h2 id="where-to-watch" tabIndex={-1}>Where to watch these thrillers in the US</h2>
      <table>
        <caption>US listings checked December 15, 2026. Confirm your plan or the rental terms before you start.</caption>
        <thead><tr><th scope="col">Film</th><th scope="col">Subscription or separate payment</th></tr></thead>
        <tbody>
          <tr><th scope="row">Crime 101</th><td><ExternalLink href={official.crime}>Prime Video with Prime membership</ExternalLink></td></tr>
          <tr><th scope="row">The Rip</th><td><ExternalLink href={viewing.rip}>Netflix subscription</ExternalLink></td></tr>
          <tr><th scope="row">The Weight</th><td><ExternalLink href={viewing.weight}>Rent or buy on Fandango at Home</ExternalLink></td></tr>
          <tr><th scope="row">Primetime</th><td><ExternalLink href={official.primetime}>Rent or buy through A24</ExternalLink></td></tr>
          <tr><th scope="row">Disclosure Day</th><td><ExternalLink href={official.disclosure}>Peacock subscription</ExternalLink></td></tr>
          <tr><th scope="row">Apex</th><td><ExternalLink href={viewing.apex}>Netflix subscription</ExternalLink></td></tr>
          <tr><th scope="row">Send Help</th><td><ExternalLink href={official.help}>Hulu subscription, including Hulu on Disney+ with eligible plans, or digital purchase</ExternalLink></td></tr>
        </tbody>
      </table>
      <p>We used the times listed by Prime Video, Netflix Tudum, Fandango at Home, A24, Peacock and 20th Century Studios. Listings can differ by a few minutes. For <em>Crime 101</em>, <ExternalLink href={viewing.crimeApple}>Apple TV US</ExternalLink> lists 139 minutes and <ExternalLink href={viewing.crime}>Prime Video</ExternalLink> lists 142. We used the longer figure, which takes you to 10:22 p.m.</p>
    </section>

    <h2 id="how-we-chose" tabIndex={-1}>How we chose the films</h2>
    <p>We picked seven thrillers released to US audiences by October 22, 2026. Each puts an advantage in doubt, whether it’s a thief’s discipline, a host’s control of the camera or a boss’s authority. We kept that October selection and checked the viewing options again in December. The order follows the kind of suspense on offer.</p>

    <section className="hq-article-faq" aria-labelledby="thriller-questions">
      <h2 id="thriller-questions" tabIndex={-1}>Questions before you watch</h2>
      <h3>Which Netflix thriller fits a late start?</h3>
      <p>If it’s already 8:15 p.m., <em>Apex</em> finishes at 9:53 and <em>The Rip</em> at 10:10 before ads or pauses. For a puzzle that fits a similar slot, try our <Link to="/blog/mystery-movies-under-100-minutes">mystery movies under 100 minutes</Link>.</p>
      <h3>Which one works for someone who dislikes horror?</h3>
      <p>We’d go with the heist in <em>Crime 101</em>. For psychological discomfort, <em>Primetime</em> is the stronger choice, though the subject of exploitation can be distressing. Skip <em>Send Help</em> if you want to avoid horror.</p>
      <h3>Do I need to watch anything beforehand?</h3>
      <p>All seven stand alone. You can follow <em>Crime 101</em> without reading the novella, and <em>Primetime</em> without watching the original TV show.</p>
    </section>

    <CategoryQuestionPreview editorial="movie" title="Thriller clues" path="/blog/best-thriller-movies-2026#reader-quiz" questions={[
      {
        prompt: "A TV host has a sting to stage. Which film puts the audience in the equation?",
        choices: ["The Weight", "Primetime", "Apex", "Crime 101"],
        answer: "Primetime",
        explanation: "Primetime asks who benefits when a sting makes good television.",
      },
      {
        prompt: "Which film strands two colleagues on an island with their office hierarchy in tatters?",
        choices: ["The Rip", "Disclosure Day", "Send Help", "The Weight"],
        answer: "Send Help",
        explanation: "In Send Help, a job title carries very little weight on the beach.",
      },
      {
        prompt: "It’s 8:15 p.m. Which pick ends before ten, with five minutes for a break?",
        choices: ["Apex", "Primetime", "Send Help", "The Rip"],
        answer: "Apex",
        explanation: "There are 105 minutes left. Apex uses 98, leaving two after your break.",
      },
    ]} />

    <h2>Keep the movie night going</h2>
    <p>For another survival story adapted from a novel, our <Link to="/blog/is-whalefall-based-on-a-book">Whalefall book and movie guide</Link> explains the source material. For a cinema trip, compare the <Link to="/blog/december-2026-movie-releases">December 2026 US releases</Link>.</p>
    <p>Would you recognise a familiar face without the costume or the setting? Try the <Link to="/actress-quiz">actress photo quiz</Link> as a guest, browse <Link to="/">all four game modes</Link> or sign in for the <Link to="/daily">Daily Challenge</Link>.</p>
    <p><small>Prepared with AI assistance using studio and provider listings, production notes and published reviews. The recommendations reflect our reading of those sources. We checked runtimes and US viewing options on December 15, 2026. We didn’t test playback or conduct screenings for this guide.</small></p>
  </>,
};

export default post;
