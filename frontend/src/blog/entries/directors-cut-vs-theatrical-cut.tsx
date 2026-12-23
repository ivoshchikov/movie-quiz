import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const slug = "directors-cut-vs-theatrical-cut";
const cover = `/blog-assets/${slug}.svg`;
const urls = {
  bladeTheatrical: "https://tv.apple.com/es/movie/blade-runner/umc.cmc.31vu3b779lzce3c40rprt9qxx",
  bladeFinal: "https://tv.apple.com/us/movie/blade-runner-the-final-cut/umc.cmc.2f7fxf8y3u7yidd1b24vm65hv",
  bladeVersions: "https://www.tcm.com/articles/afi-top-100/021386/blade-runner-1982",
  brazil: "https://www.criterion.com/films/211",
  brazilTheatrical: "https://sf-encyclopedia.com/entry/brazil_film",
  kingdomTheatrical: "https://www.bbfc.co.uk/release/kingdom-of-heaven-q29sbgvjdglvbjpwwc00mdywmzc",
  kingdomDisc: "https://www.20thcenturystudios.jp/movies/kingdom-of-heaven/products",
  kingdomInterview: "https://www.eyeforfilm.co.uk/feature/2006-10-24-kingdom-of-heaven-ridley-scott-interview-feature-story-by-matt-arnoldi",
};

const post: BlogPost = {
  slug,
  title: "Director’s Cut vs. Theatrical Cut: Which Version Should You Watch?",
  seoTitle: "Director’s Cut vs. Theatrical Cut: Which to Watch?",
  excerpt: "Pick the right film cut with three spoiler-free comparisons. Check narration, character scenes, edition labels and how much time to set aside.",
  date: "2026-12-23",
  tags: ["Explainers & Trivia"],
  coverUrl: `https://hard-quiz.com${cover}`,
  contents: [
    { id: "pick", label: "Which version should you start with?" },
    { id: "labels", label: "What the four labels mean" },
    { id: "blade-runner", label: "Blade Runner and the voiceover" },
    { id: "brazil", label: "Brazil and the much shorter bonus cut" },
    { id: "kingdom-of-heaven", label: "Kingdom of Heaven and the roadshow" },
    { id: "listing", label: "How to identify the cut before you pay" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Apple TV Spain | Blade Runner (1982) catalog entry", url: urls.bladeTheatrical },
    { label: "Apple TV U.S. | Blade Runner: The Final Cut catalog entry", url: urls.bladeFinal },
    { label: "TCM | Blade Runner release history (includes plot details)", url: urls.bladeVersions },
    { label: "Criterion | Brazil 4K UHD and Blu-ray editions (includes plot details)", url: urls.brazil },
    { label: "The Encyclopedia of Science Fiction | Brazil’s original U.S. release (includes plot details)", url: urls.brazilTheatrical },
    { label: "BBFC | Kingdom of Heaven U.K. theatrical classification", url: urls.kingdomTheatrical },
    { label: "20th Century Studios Japan | Kingdom of Heaven 4K UHD contents", url: urls.kingdomDisc },
    { label: "Eye For Film | Ridley Scott on restored scenes (includes plot details)", url: urls.kingdomInterview },
  ],
  content: () => <>
    <p>Pick the cut that gives you the movie you came for. If you want the original cinema release, look for the theatrical cut from the territory you have in mind. If you have a firm finish time, check the exact edition’s runtime before you pick. If the alternate cut changes whose story you follow or how much the film tells you aloud, start there when that change appeals to you. Begin with the 2007 Final Cut of <em>Blade Runner</em> for a city you have to read for yourself. Give <em>Kingdom of Heaven</em> its Director’s Cut if you have the evening for its court politics.</p>

    <section className="hq-release-index hq-viewing-index" aria-labelledby="pick">
      <h2 id="pick" tabIndex={-1}>Which version should you start with?</h2>
      <table>
        <caption>Three first picks, with durations from the named editions below.</caption>
        <thead><tr><th scope="col">Film</th><th scope="col">Our first pick and why</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#blade-runner"><em>Blade Runner</em> (1982)</a></th><td><strong>2007 Final Cut · 117 min.</strong> Read the city through its images and conversations.</td></tr>
          <tr><th scope="row"><a href="#brazil"><em>Brazil</em> (1985)</a></th><td><strong>Criterion Director’s Cut · 143 min.</strong> Give the bureaucracy and the daydreams room to collide.</td></tr>
          <tr><th scope="row"><a href="#kingdom-of-heaven"><em>Kingdom of Heaven</em> (2005)</a></th><td><strong>Director’s Cut · about 189 min.</strong> Follow the stakes at court. For a 2-hour-35-minute slot, choose the theatrical cut.</td></tr>
        </tbody>
      </table>
    </section>

    <figure>
      <ArticleImage src={cover} alt="Original diagram of two film timelines with different lengths and an audio track that appears under only one." width={1200} height={675} />
      <figcaption>An edit can change the sound as well as the length. Original Hard Quiz diagram.</figcaption>
    </figure>

    <h2 id="labels" tabIndex={-1}>What the four labels mean</h2>
    <dl>
      <dt><strong>Theatrical cut</strong></dt><dd>The edit prepared for a cinema release. Check the territory if the film had different releases.</dd>
      <dt><strong>Director’s cut</strong></dt><dd>An alternate edit presented as the director’s version. It can remove, rearrange or restore material. Look for an edition note that explains what the director approved.</dd>
      <dt><strong>Extended cut</strong></dt><dd>A version sold on the strength of extra material. Check the credits or publisher notes to see who approved it and what was added.</dd>
      <dt><strong>Final Cut</strong></dt><dd>An edition name. For <em>Blade Runner</em>, it identifies Scott’s 2007 revision, distinct from the version labeled <em>Director’s Cut</em> in 1992.</dd>
    </dl>

    <h2 id="blade-runner" tabIndex={-1}><em>Blade Runner</em> and the voiceover</h2>
    <p>Choose the 2007 Final Cut for the pleasure of piecing together a place from signs, rooms and overheard speech. Go to the 1982 U.S. theatrical cut if you want to hear Deckard guide you through the city in the style of a hard-boiled detective. <ExternalLink href={urls.bladeVersions}>TCM’s release history (contains spoilers)</ExternalLink> traces the narration to the U.S. theatrical version and explains how Scott’s subsequent revisions differ.</p>
    <p>Here the clock can send you to the wrong listing. Apple TV’s <ExternalLink href={urls.bladeTheatrical}>Spanish catalog entry for the 1982 release</ExternalLink> and its <ExternalLink href={urls.bladeFinal}>U.S. entry titled <em>Blade Runner: The Final Cut</em></ExternalLink> both display 1982 and 1 hour 57 minutes. Use the edition title to identify the 2007 Final Cut. If you want the 1982 U.S. theatrical version specifically, look for that wording in the edition notes or disc menu.</p>

    <h2 id="brazil" tabIndex={-1}><em>Brazil</em> and the much shorter bonus cut</h2>
    <p>Start with Terry Gilliam’s Director’s Cut. We’d spend the extra time because the film’s joke needs both halves of Sam Lowry’s life. His daydreams give you a sense of how small the bureaucracy makes him feel. <ExternalLink href={urls.brazil}>Criterion’s 4K UHD and Blu-ray listing (contains spoilers)</ExternalLink> gives the director-approved restoration 143 minutes and includes a 94-minute studio re-edit, labeled <em>Love Conquers All</em>, as a supplement. Try that later to see how editing can change the tone of a film made from the same material.</p>
    <p>If you’re looking for the version shown in American cinemas in 1985, <ExternalLink href={urls.brazilTheatrical}>The Encyclopedia of Science Fiction (contains plot details)</ExternalLink> records it at 132 minutes. Of these three cuts, the shortest is the studio re-edit. Check the label in the disc menu if you’re comparing it with the original U.S. release.</p>

    <h2 id="kingdom-of-heaven" tabIndex={-1}><em>Kingdom of Heaven</em> and the roadshow</h2>
    <p>The extra time has a job here. <ExternalLink href={urls.kingdomInterview}>Ridley Scott’s interview about the longer cut (contains spoilers)</ExternalLink> discusses scenes restored for Sibylla and her son. We’d choose the Director’s Cut when you want to follow what a family stands to lose in a struggle over succession. Choose the theatrical cut if the battle story is what drew you in and you have a shorter window.</p>
    <p>The <ExternalLink href={urls.kingdomTheatrical}>BBFC record for the 2005 U.K. cinema release</ExternalLink> lists 144 minutes and 26 seconds. On the <ExternalLink href={urls.kingdomDisc}>Japanese 20th Century Studios 4K UHD edition</ExternalLink>, the Director’s Cut runs about 189 minutes as a feature or about 194 in its roadshow presentation with an intermission. If you set aside another ten minutes for your own pauses, budget roughly 2 hours 35 minutes for the theatrical cut, 3 hours 19 minutes for the Director’s Cut or 3 hours 24 minutes for the roadshow. If you’d rather have the film announce a good moment to put the kettle on, pick the roadshow.</p>

    <h2 id="listing" tabIndex={-1}>How to identify the cut before you pay</h2>
    <ol>
      <li><strong>Match the edition title.</strong> Look for the full label in the listing or disc contents. Save it before you switch stores or regions.</li>
      <li><strong>Check the territory, distributor and edition date.</strong> A film’s original year may appear on a much later edit. Ask the venue or seller which cut it carries if the listing gives only the film name.</li>
      <li><strong>Use runtime as a cross-check.</strong> Compare with the same edition. A roadshow can count an intermission, and a box-set listing can include a separate edit among the extras. Leave time for your own pauses.</li>
    </ol>
    <p>Once you’ve chosen the edit, our <Link to="/blog/imax-vs-standard-cinema">IMAX screening guide</Link> helps you read the projection labels on the ticket.</p>
    <p>Edition details were checked December 23, 2026. Catalog listings describe the named editions. Check your local seller or cinema for current offers.</p>
  </>,
};

export default post;
