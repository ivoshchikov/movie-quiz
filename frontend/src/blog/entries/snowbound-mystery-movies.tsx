import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const cover = "/blog-assets/snowbound-mystery-movies.webp";
const sources = {
  deadOfWinter: "https://tv.apple.com/us/movie/dead-of-winter/umc.cmc.4db9fvuskj92fuv1j7mczpvpv",
  windRiver: "https://tv.apple.com/us/movie/wind-river/umc.cmc.4dta3bgx0g3mym4ukzhjc95rp",
  cannes: "https://www.festival-cannes.com/en/f/wind-river/",
  windRiverAfi: "https://watch.afi.com/movie/wind-river",
  theThing: "https://theofficialjohncarpenter.com/the-thing/",
  universal: "https://www.universalpicturesathome.com/movies/the-thing-1982",
  hatefulEight: "https://tv.apple.com/us/movie/the-hateful-eight/umc.cmc.1t2k0vp0w0w0ayfvezfym9s1e",
  afi: "https://watch.afi.com/movie/the-hateful-eight",
};

const post: BlogPost = {
  slug: "snowbound-mystery-movies",
  title: "Snowbound Mystery Movies for a Winter Night",
  seoTitle: "Snowbound Mystery Movies: Four Picks for a Winter Night",
  excerpt: "Pick a snowbound mystery by the kind of tension you want. Compare four winter films by puzzle, intensity and how much of your evening they take.",
  date: "2026-12-11",
  tags: ["Streaming & New Releases", "Mystery", "Thriller", "Drama"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: "https://hard-quiz.com/blog-assets/snowbound-mystery-movies-640.webp",
  socialImagePath: cover,
  contents: [
    { id: "quick-pick", label: "Four kinds of winter mystery" },
    { id: "tracks", label: "Follow the tracks in Wind River" },
    { id: "indoors", label: "Two ways to get snowed in" },
    { id: "outpost", label: "The Thing and the problem of recognition" },
    { id: "runtimes", label: "Which runtime to use" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Apple TV U.S. | Dead of Winter (1987), runtime (plot spoilers)", url: sources.deadOfWinter },
    { label: "Apple TV U.S. | Wind River (2017), runtime and content advisory", url: sources.windRiver },
    { label: "Festival de Cannes | Wind River, festival record and premise", url: sources.cannes },
    { label: "American Film Institute | Wind River, Wyoming setting and winter isolation", url: sources.windRiverAfi },
    { label: "John Carpenter’s official site | The Thing (1982), release and runtime", url: sources.theThing },
    { label: "Universal Pictures | The Thing, premise and home viewing page", url: sources.universal },
    { label: "Apple TV U.S. | The Hateful Eight, feature runtime and content advisory", url: sources.hatefulEight },
    { label: "American Film Institute | The Hateful Eight, the stagecoach and the blizzard", url: sources.afi },
  ],
  content: () => <>
    <p>Pick <em>Wind River</em> if you want to follow an investigation out into the snow. For a mystery that locks the door behind you, pick <em>Dead of Winter</em> (1987). <em>The Hateful Eight</em> gives you a whole lodge full of people to doubt, and <em>The Thing</em> makes that same exercise considerably worse for anyone sharing a room.</p>
    <p>The snow has a job in all four. It shapes where an investigator can go, who gets stranded together, or how far away help is. That matters more for choosing your film than how much of the screen is white.</p>

    <section className="hq-release-index" aria-labelledby="quick-pick">
      <h2 id="quick-pick" tabIndex={-1}>Four kinds of winter mystery</h2>
      <table>
        <caption>Film runtimes in minutes. Allow extra time for pauses or ads.</caption>
        <thead><tr><th scope="col">Film and runtime</th><th scope="col">What you’re trying to work out</th></tr></thead>
        <tbody>
          <tr><th scope="row"><em>Dead of Winter</em> (1987)<br />100 min · Apple TV U.S.</th><td>Why an audition needs a look-alike.</td></tr>
          <tr><th scope="row"><em>Wind River</em> (2017)<br />107 min · Apple TV U.S.</th><td>What a tracker can piece together about a death in remote Wyoming.</td></tr>
          <tr><th scope="row"><em>The Thing</em> (1982)<br />109 min · John Carpenter’s site</th><td>Who can still be trusted in a sci-fi horror story set in Antarctica.</td></tr>
          <tr><th scope="row"><em>The Hateful Eight</em> (2015)<br />167 min · Apple TV U.S.</th><td>Which stories hold up in a room full of strangers.</td></tr>
        </tbody>
      </table>
    </section>
    <p>With two hours free and 15 minutes set aside for pauses, you have 105 minutes for the film. <em>Dead of Winter</em> fits with five minutes to spare. <em>Wind River</em> and <em>The Thing</em> run only two minutes apart. Choose between those two by appetite for grief or body horror.</p>

    <h2 id="tracks" tabIndex={-1}>Follow the tracks in Wind River</h2>
    <p>An FBI agent and a local tracker look into a young woman’s death on Wyoming’s Wind River Reservation. The pairing gives the film two ways to ask a question. The agent can interview someone, while the tracker can read the country between one interview and the next. The cold makes distances count. A place that looks close on a map is still somewhere the pair have to reach.</p>
    <p>This is the pick for someone who wants a case to investigate and is prepared to sit with the grief around it. The U.S. catalog flags sexual violence. Save it for a night when the room has agreed on something this heavy.</p>

    <h2 id="indoors" tabIndex={-1}>Two ways to get snowed in</h2>
    <p>In <em>Dead of Winter</em>, Mary Steenburgen plays an actor drawn to an isolated estate for a screen test during a snowstorm. She’s brought in because she resembles another woman. An audition already asks you to trust the people appraising you. Here, being good at the job gives them one more reason to keep you there. Pick it if you want one person trying to read the house around her.</p>
    <p>In <em>The Hateful Eight</em>, a blizzard sends a stagecoach party into a stopover already occupied by strangers. Nobody chose the company, and the storm makes it hard to leave. With time to talk and nowhere useful to go, a name or a claimed job becomes something everyone else can test. Give the 167-minute feature the whole evening if you like hearing somebody talk long enough to make you doubt them. It contains graphic violence and sexual violence.</p>

    <figure>
      <ArticleImage src={cover} alt="Original illustration of four snowy settings: a trail of footprints, a dark estate, a remote outpost and a lodge lit through the storm" width={1200} height={675} />
      <figcaption>Original Hard Quiz illustration.</figcaption>
    </figure>

    <h2 id="outpost" tabIndex={-1}>The Thing and the problem of recognition</h2>
    <p>John Carpenter strands a research crew in Antarctica with an organism that can imitate other life. The Western gives you people whose accounts might be false. Carpenter gives you people whose faces might be false. That makes this the choice for viewers who want to question what they see and can stomach graphic creature effects.</p>

    <h2 id="runtimes" tabIndex={-1}>Which runtime to use</h2>
    <p>We checked the listed sources on <time dateTime="2026-12-11">December 11, 2026</time>. <em>Wind River</em> is 107 minutes in <ExternalLink href={sources.windRiver}>Apple’s U.S. record</ExternalLink> and 111 in the <ExternalLink href={sources.cannes}>Cannes festival record</ExternalLink>. The table uses the U.S. listing for that film and the standalone 167-minute feature listing for <em>The Hateful Eight</em>. <em>The Thing</em> uses the director’s published runtime. Use the time on the version you open. These runtimes come from public title records. Check your local service for viewing options, and beware of spoilers in catalog synopses. This guide was prepared with AI assistance using published sources.</p>
    <p>If the thing you want from the lodge is a group with competing stories, try our <Link to="/blog/movies-like-knives-out">guide to ensemble mysteries like <em>Knives Out</em></Link>.</p>
    <p>For more films where a confined setting does the work, see our <Link to="/blog/single-location-thrillers">single-location thrillers</Link>.</p>
  </>,
};

export default post;
