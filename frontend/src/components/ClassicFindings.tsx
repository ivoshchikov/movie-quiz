import { Link } from "react-router-dom";
import { classicCategories } from "../games/classicCategories";
import { classicSnapshot, formatCount, rate, sampleDate } from "../games/classicSnapshot";
import ShareResult from "./ShareResult";

export default function ClassicFindings() {
  const count = classicSnapshot.reduce((n, row) => n + row.attempts, 0);
  const movies = classicSnapshot.find(row => row.name === "All movies")!;
  const tv = classicSnapshot.find(row => row.name === "TV series")!;
  return <section id="quiz-statistics" tabIndex={-1} className="hq-howto-section hq-findings" aria-labelledby="accuracy-heading">
    <h2 id="accuracy-heading">Which picture quiz trips people up?</h2>
    <p>Two banks of 500 portraits, almost 20 percentage points apart. In {formatCount(count)} recorded Classic answers across all four categories, the lowest hit rate was in Actresses. For a gentler first game, try TV Series on Easy.</p>
    <p className="hq-finding-date">Hard Quiz · {sampleDate} · All Classic levels combined</p>
    <ul className="hq-findings-list">{[...classicSnapshot].sort((a,b) => b.hits / b.attempts - a.hits / a.attempts).map(row => {
      const category = classicCategories.find(item => item.catalogName === row.name)!;
      return <li key={row.name}>
        <Link to={"/" + category.slug}>{category.label}</Link>
        <strong>{rate(row)}</strong>
        <span className="hq-hit-track" aria-hidden="true"><span style={{ width: rate(row) }} /></span>
        <span>{formatCount(row.hits)} of {formatCount(row.attempts)} correct · {row.tried} of {row.bank} questions answered at least once</span>
      </li>;
    })}</ul>
    <p><strong>A tough question or a small sample?</strong> We looked for pictures with at least ten answers. On {movies.belowHalf} of {movies.qualified} qualifying movie stills, fewer than half the guesses were right. That happened on {tv.belowHalf} of {tv.qualified} TV stills. Only one actor portrait and no actress portraits cleared the ten-answer cutoff, so we can’t name a toughest face.</p>
    <details className="hq-copy-details">
      <summary>How we counted</summary>
      <p>We used the current versions of playable questions at the snapshot date. We divided correct answers by correct plus wrong answers. The counts include guests, accounts and repeat plays. We excluded timeouts, unanswered questions, warm-ups and other modes.</p>
      <p>One person can contribute many answers. Different people chose different games and clocks. We can describe this mix of plays, but we can’t say that one cast is inherently harder to recognise. Ten is a minimum for this comparison, and one more answer can still move a picture across the halfway mark.</p>
    </details>
    <ShareResult label="Share the comparison" text={`How often do people recognise a face or a film still? Hard Quiz compared ${formatCount(count)} Classic answers.`} path="/how-to-play#quiz-statistics" />
  </section>;
}
