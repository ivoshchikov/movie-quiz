import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const cover = "/blog-assets/single-location-thrillers.webp";
const sources = {
  phoneBooth: "https://tv.apple.com/us/movie/phone-booth/umc.cmc.1x2tr508po2oqqm51gvf6qjea",
  phoneBoothPremise: "https://watch.afi.com/movie/phone-booth-2003",
  phoneBoothAfi: "https://catalog.afi.com/Film/62866-PHONE-BOOTH",
  locke: "https://a24films.com/films/locke",
  lockeFestival: "https://www.viennale.at/en/films/locke",
  lockeApple: "https://tv.apple.com/us/movie/locke/umc.cmc.2pc6f6yflq949sz8uqconamat",
  guilty: "https://tv.apple.com/us/movie/the-guilty/umc.cmc.2s1iohtj389dpl6fxy6xb4of1",
  guiltyFilmLincoln: "https://www.filmlinc.org/films/the-guilty/",
  exam: "https://tv.apple.com/us/movie/exam/umc.cmc.1zj59a6qxzwe5a1iujzt2srpo",
  examYear: "https://lumiere.obs.coe.int/movie/35174",
};

const post: BlogPost = {
  slug: "single-location-thrillers",
  title: "Single-Location Thrillers for a Tense Movie Night",
  seoTitle: "Single-Location Thrillers: Four Ways to Build Tension",
  excerpt: "Pick a contained thriller by what keeps its characters in place. Compare four films by threat, pace, puzzle and runtime.",
  date: "2026-12-13",
  tags: ["Streaming & New Releases", "Thriller", "Drama", "Mystery"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/single-location-thrillers-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "quick-pick", label: "Four kinds of pressure" },
    { id: "phone", label: "Three calls with different stakes" },
    { id: "exam", label: "A room where everyone can see your answer" },
    { id: "location", label: "What counts as one location?" },
    { id: "runtimes", label: "Runtimes and release years" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Apple TV U.S. | Phone Booth, premise and runtime", url: sources.phoneBooth },
    { label: "American Film Institute | Phone Booth, the threat and the street setting", url: sources.phoneBoothPremise },
    { label: "AFI Catalog | Phone Booth, U.S. release year", url: sources.phoneBoothAfi },
    { label: "A24 | Locke, premise and runtime", url: sources.locke },
    { label: "Viennale | Locke, 2013 festival record", url: sources.lockeFestival },
    { label: "Apple TV U.S. | Locke, alternate listed runtime", url: sources.lockeApple },
    { label: "Apple TV U.S. | The Guilty, Danish original and runtime", url: sources.guilty },
    { label: "Film at Lincoln Center | The Guilty, setting and language", url: sources.guiltyFilmLincoln },
    { label: "Apple TV U.S. | Exam, premise and runtime", url: sources.exam },
    { label: "European Audiovisual Observatory | Exam, production year", url: sources.examYear },
  ],
  content: () => <>
    <p>A ringing phone gives you three different evenings. Take <em>Phone Booth</em> if you want immediate danger, Gustav Möller’s Danish <em>The Guilty</em> (2018) if you want to assemble a case by ear, or <em>Locke</em> if you want someone to talk his way through the consequences of his own decision. Choose <em>Exam</em> if the pleasure is hearing your sofa argue over the rules.</p>
    <p>To choose between them, ask what it costs a character to walk away. The answer tells you more about the kind of tension you’ll be sitting with than the size of the room does.</p>

    <section className="hq-release-index" aria-labelledby="quick-pick">
      <h2 id="quick-pick" tabIndex={-1}>Four kinds of pressure</h2>
      <table>
        <caption>Film runtimes from the named sources. Allow extra time for pauses or ads.</caption>
        <thead><tr><th scope="col">Film and runtime</th><th scope="col">What keeps the character in place</th></tr></thead>
        <tbody>
          <tr><th scope="row"><em>Phone Booth</em> (2002)<br />80 min · Apple TV U.S.</th><td>A direct threat. The caller claims he can shoot if the man hangs up.</td></tr>
          <tr><th scope="row"><em>Locke</em> (2013)<br />85 min · A24</th><td>A decision already in motion. Slow-burn pressure from work and family.</td></tr>
          <tr><th scope="row"><em>The Guilty</em> (2018)<br />85 min · Apple TV U.S.</th><td>A duty to help from a distance. A Danish crime thriller built around listening.</td></tr>
          <tr><th scope="row"><em>Exam</em> (2009)<br />101 min · Apple TV U.S.</th><td>A job on the line. Eight candidates have a deadline and a blank question sheet.</td></tr>
        </tbody>
      </table>
    </section>
    <p>For a 100-minute slot with 10 minutes set aside for breaks, you have 90 minutes for the film. The first three fit on the listed runtimes. Give <em>Exam</em> at least 111 minutes on the same terms, even though its candidates get only 80 minutes to work.</p>

    <h2 id="phone" tabIndex={-1}>Three calls with different stakes</h2>
    <p>The booth in <em>Phone Booth</em> is out in the open. Colin Farrell’s publicist can see the street, and the people there can see him. The voice on the line has a threat that makes simply stepping out a decision. Pick it for immediate danger and the discomfort of being watched in public. The <ExternalLink href={sources.phoneBooth}>U.S. listing</ExternalLink> rates it R for strong language and violence.</p>
    <p>The dispatch desk in <em>The Guilty</em> creates almost the reverse problem. A police officer takes an emergency call and has to make decisions about people he can hear over the phone. The useful thing to listen for is the difference between what a caller actually says and what you think is happening. If you need English subtitles for the Danish audio, check the options on your service. Save it for a room quiet enough to catch a change of voice.</p>
    <p>Ivan can keep driving in <em>Locke</em>. The calls are what let him deal with work and family while staying on the road. He can’t make a second decision that puts him in both places. That makes this the quietest pick of the three. Take it when a conversation that starts professionally and turns personal sounds more tense than a weapon.</p>

    <figure>
      <ArticleImage src={cover} alt="Original illustration of four confined settings: a phone booth, a car interior, a dispatch desk and an exam room" width={1200} height={675} />
      <figcaption>Original Hard Quiz illustration.</figcaption>
    </figure>

    <h2 id="exam" tabIndex={-1}>A room where everyone can see your answer</h2>
    <p><em>Exam</em> puts eight candidates in a windowless room with a time limit and what appears to be a blank sheet. An idea that might solve the problem has to be tried in front of the competition. That gives it a different rhythm from <em>The Guilty</em>. You can watch people decide whether to share a theory as well as trying to come up with one yourself. Pick it for a rule-based group puzzle with an abrasive streak.</p>

    <h2 id="location" tabIndex={-1}>What counts as one location?</h2>
    <p>Each film returns the central decisions to one confined place. <em>Phone Booth</em> also makes use of the street around the booth, and the car in <em>Locke</em> travels while the driver stays in it. The label describes where the pressure stays. A continuous take is a separate filmmaking choice.</p>

    <h2 id="runtimes" tabIndex={-1}>Runtimes and release years</h2>
    <p>We checked the public title records on <time dateTime="2026-12-13">December 13, 2026</time>. <em>Locke</em> uses <ExternalLink href={sources.locke}>A24’s 85 minutes</ExternalLink>. <ExternalLink href={sources.lockeApple}>Apple TV U.S.</ExternalLink> lists 84. The other table times come from the named U.S. Apple TV records. These are public catalog records. Check the runtime and viewing options on your own service. Some of the linked synopses go beyond the opening setup.</p>
    <p>For <em>Phone Booth</em>, Apple’s U.S. listing labels the film 2002, while AFI catalogs its 2003 U.S. release. We use 2013 for the <em>Locke</em> festival record and 2009 for <em>Exam</em>’s production year. The U.S. catalog lists those two as 2014 and 2010 respectively. This source-based guide was prepared with AI assistance.</p>
    <p>For another kind of confinement, see our <Link to="/blog/snowbound-mystery-movies">winter mysteries where the weather changes the case</Link>.</p>
  </>,
};

export default post;
