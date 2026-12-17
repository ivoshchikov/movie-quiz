import { Link } from "react-router-dom";
import ArticleImage from "../components/ArticleImage";
import ExternalLink from "../components/ExternalLink";
import type { BlogPost } from "../types";

const slug = "find-a-movie-you-cant-remember";
const cover = `/blog-assets/${slug}.webp`;
const coverAlt = "Original illustration of four film frames with crop marks, quotation marks, a profile and a piano, with a magnifying glass over the piano.";
const urls = {
  lens: "https://support.google.com/websearch/answer/1325808?hl=en",
  search: "https://support.google.com/websearch/answer/2466433?hl=en",
  imdb: "https://help.imdb.com/article/imdb/discover-watch/using-the-advanced-search-feature/GLUEUYWPQNPTEVPU",
  moon: "https://player.bfi.org.uk/free/film/watch-a-trip-to-the-moon-1902-online",
  airplane: "https://silver.afi.com/movies/detail/0100004962/",
  piano: "https://www.nfsa.gov.au/collection/item/piano-piano-beach",
  pianoCredits: "https://www.criterion.com/films/30424-the-piano",
};

const post: BlogPost = {
  slug,
  title: "How to Find a Movie You Can’t Remember",
  seoTitle: "How to Find a Movie From a Scene, Quote or Screenshot",
  excerpt: "Find a forgotten movie from a screenshot, a line, a familiar face or a scene. Use three worked searches to narrow the results and verify the title.",
  date: "2026-12-17",
  tags: ["Explainers & Trivia"],
  coverUrl: `https://hard-quiz.com${cover}`,
  listingCoverUrl: `https://hard-quiz.com/blog-assets/${slug}-640.webp`,
  socialImagePath: cover,
  contents: [
    { id: "clue", label: "Which clue should you search first?" },
    { id: "frame", label: "A still or a screenshot" },
    { id: "line", label: "A line you might be misremembering" },
    { id: "face", label: "A familiar face or an approximate year" },
    { id: "scene", label: "A scene with one unusual detail" },
    { id: "check", label: "How to confirm the title" },
    { id: "sources", label: "Sources" },
  ],
  sources: [
    { label: "Google Search Help | Search with an image", url: urls.lens },
    { label: "Google Search Help | Find exact phrases and refine searches", url: urls.search },
    { label: "IMDb Help | Using Advanced Search", url: urls.imdb },
    { label: "BFI Player | A Trip to the Moon, year and imagery", url: urls.moon },
    { label: "AFI Silver | Airplane!, year and dialogue", url: urls.airplane },
    { label: "National Film and Sound Archive of Australia | The Piano, opening scene", url: urls.piano },
    { label: "Criterion | The Piano, year, director and cast", url: urls.pianoCredits },
  ],
  content: () => <>
    <p><strong>Start with the detail you could point to on screen.</strong> If you have a screenshot, search the image. If the picture exists only in your head, pair an unusual object with what happens to it. A piano is a prop. A piano left on a beach is a search query.</p>
    <p>Write down what feels solid before looking at results. Keep your guesses about the year, actor or genre in a separate line. That way, you can drop one guess without losing the detail that led you there.</p>

    <section className="hq-release-index" aria-labelledby="clue">
      <h2 id="clue" tabIndex={-1}>Which clue should you search first?</h2>
      <table>
        <caption>Choose a starting search and change one clue if it stalls.</caption>
        <thead><tr><th scope="col">What you have</th><th scope="col">First search</th><th scope="col">If it stalls</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#frame">A screenshot</a></th><td>Search the image.</td><td>Crop to the action or try another frame.</td></tr>
          <tr><th scope="row"><a href="#line">A line</a></th><td>Quote the words you trust.</td><td>Drop the quotes. Add the setting.</td></tr>
          <tr><th scope="row"><a href="#face">An actor</a></th><td>Filter by cast.</td><td>Widen the year range.</td></tr>
          <tr><th scope="row"><a href="#scene">A scene</a></th><td>Name a prop and place.</td><td>Add one detail you can picture.</td></tr>
        </tbody>
      </table>
    </section>

    <figure>
      <ArticleImage src={cover} alt={coverAlt} width={1200} height={675} />
      <figcaption>Four places to start, from a screenshot to a prop you remember. Original Hard Quiz artwork.</figcaption>
    </figure>

    <h2 id="frame" tabIndex={-1}>A still or a screenshot</h2>
    <p>Open <ExternalLink href={urls.lens}>Google’s image search instructions</ExternalLink> for your device. Try the full frame first so the room, clothes and props can help. If the results mostly recognize a logo or subtitle, crop to the scene and search again. Keep the original frame handy. A face by itself may bring back pictures of the actor from a dozen different films.</p>
    <p>For a picture you can only describe, turn the composition into words. In our text searches, <code>movie face in moon</code> surfaced unrelated results, including articles about “moon face.” <code>film black and white moon face capsule eye</code> surfaced the scene from <em>A Trip to the Moon</em>. The <ExternalLink href={urls.moon}>BFI’s record for Georges Méliès’s 1902 film</ExternalLink> confirms the shot. The capsule and the eye did the work together. You can try the same kind of observation in the <Link to="/movie-quiz">movie stills quiz</Link>.</p>

    <h2 id="line" tabIndex={-1}>A line you might be misremembering</h2>
    <p><ExternalLink href={urls.search}>Quotation marks ask Google for an exact match</ExternalLink>. Use them around the words you’d bet on. Our search for <code>film "don't call me surly"</code> brought back unrelated dialogue and references to the joke. <code>film "don't call me Shirley"</code> surfaced the relevant clip. The <ExternalLink href={urls.airplane}>AFI’s screening notes for <em>Airplane!</em> (1980)</ExternalLink> confirm the line.</p>
    <p>You may have heard a name as an ordinary word. Try two spellings or remove the quotes and add where the line was spoken. If you saw a dubbed version, search the words in the language you heard before trying a translation.</p>

    <h2 id="face" tabIndex={-1}>A familiar face or an approximate year</h2>
    <p>If you can name the actor, use their filmography or <ExternalLink href={urls.imdb}>IMDb’s Advanced Title Search</ExternalLink> to narrow the list by cast and release range. Use the date you watched it as an approximate upper bound. A film you saw in 2005 might have been made thirty years earlier. If the face feels familiar but you don’t know the name, try a wider crop that includes the costume or setting. Treat names from the results as leads until a cast list or official still confirms the match.</p>

    <h2 id="scene" tabIndex={-1}>A scene with one unusual detail</h2>
    <p>Our search for <code>film piano beach</code> surfaced <em>The Piano</em>. The longer query <code>film piano beach New Zealand mother daughter</code> surfaced accounts that place the characters and the piano together on the beach. That gives you a scene to match against your memory. The <ExternalLink href={urls.piano}>Australian film archive’s clip record</ExternalLink> describes Ada and her daughter on the beach. <ExternalLink href={urls.pianoCredits}>Criterion’s edition</ExternalLink> confirms Holly Hunter, Anna Paquin and Jane Campion’s 1993 film.</p>
    <p>Start with the shortest useful version. “Piano on beach” can stand on its own. If you’re less sure it was a beach, the prop, the mother and daughter, and the period clothes give you another way in.</p>

    <h2 id="check" tabIndex={-1}>How to confirm the title</h2>
    <p>Check two things from your original memory before you settle on a result. Compare a scene or premise with a studio or archive description. Then match a second detail such as the performer or the language. When a remake shares the title and premise, compare the cast and original release year to identify the film you remember. If you also need a specific cut, check its label and runtime in the distributor’s listing.</p>
    <p>Stop at the trailer or the opening setup if you want to avoid spoilers. Some archive pages describe later scenes. If two titles still fit, keep both and write down what would settle it. Asking someone about the two clues you trust gives them a better starting point than asking them to guess from a decade.</p>
    <p><small>Hard Quiz checked the three text-search examples and the linked documentation on December 17, 2026. Results vary by search engine and wording. The checks used text queries and catalog records. The image-search steps follow Google Help. Prepared with AI assistance.</small></p>
  </>,
};

export default post;
