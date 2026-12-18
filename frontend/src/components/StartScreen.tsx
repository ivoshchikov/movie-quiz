import { lazy, Suspense, useCallback } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { countQuestions } from "../api";
import featuredPosts from "../featuredPostMetadata.json";
import { classicCategoryLabel, useQuizCatalog } from "../hooks/useQuizCatalog";
import QuizFilters from "./QuizFilters";
import pageMetadata from "../pageMetadata.json";
import Seo from "./Seo";
import SiteIcon from "./SiteIcon";
import StatusMessage from "./StatusMessage";
import ModeSwitcher from "./ModeSwitcher";
import GameModeLinks from "./GameModeLinks";
import QuizCategoryLinks from "./QuizCategoryLinks";
import { gameMode } from "../games/modes";
import ModePreview from "./ModePreview";
import CategoryQuestionPreview from "./CategoryQuestionPreview";
import { classicCategories } from "../games/classicCategories";
import { warmups } from "../games/warmups";
import { useReadRequest } from "../hooks/useReadRequest";
import "../modes.css";

const DailySetup = lazy(() => import("./DailySetup"));
const TimeAttackSetup = lazy(() => import("../pages/TimeAttackPage").then(module => ({ default: module.TimeAttackSetup })));
const ThisThatSetup = lazy(() => import("../pages/ThisThatPage").then(module => ({ default: module.ThisThatSetup })));

interface QuizSelection { categoryId?: number; difficultyId?: number; }

export function ClassicSetup({ fixedCategoryName }: { fixedCategoryName?: string } = {}) {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const requested = location.state as QuizSelection | null;
  const { categories, difficulties, loading, error, reload } = useQuizCatalog();
  // Resolve the live catalog by name. A category URL must never start another
  // category through query parameters, navigation state or numeric ID fallback.
  const categoryId = (fixedCategoryName ? categories.find(c => c.name === fixedCategoryName)
    : categories.find(c => c.id === Number(params.get("category"))) ?? categories.find(c => c.id === requested?.categoryId) ?? categories[0])?.id;
  const difficultyId = (difficulties.find(d => d.id === Number(params.get("difficulty"))) ?? difficulties.find(d => d.id === requested?.difficultyId) ?? difficulties.find(d => d.key === "easy") ?? difficulties[0])?.id;
  const selectionKey = String(categoryId);
  const loadAvailability = useCallback((signal: AbortSignal) => countQuestions(categoryId ?? 0, undefined, signal), [categoryId]);
  const availability = useReadRequest(selectionKey, loadAvailability, !loading && !error && categoryId != null && difficultyId != null);

  const category = categories.find(cat => cat.id === categoryId);
  const level = difficulties.find(item => item.id === difficultyId);
  const count = !availability.loading && !availability.error ? availability.value : undefined;
  const canPlay = !loading && !error && !!category && !!level && count != null && count > 0;

  function select(key: string, value: number) {
    const next = new URLSearchParams(params); next.set(key, String(value)); setParams(next, { preventScrollReset: true });
  }
  const controls = <div className="hq-classic-setup" aria-busy={loading || availability.loading}>
          {loading ? <StatusMessage tone="loading">Loading quiz options…</StatusMessage>
            : error ? <StatusMessage tone="error">Quiz options could not be loaded. <button className="hq-inline-action" onClick={reload}>Try again</button></StatusMessage>
            : fixedCategoryName && !category ? <StatusMessage>This quiz category is currently unavailable. <Link className="hq-inline-action" to="/">Choose another quiz</Link></StatusMessage>
            : !categories.length || !difficulties.length ? <StatusMessage>New quizzes are coming soon.</StatusMessage>
            : <>
              {fixedCategoryName && category && <p className="hq-fixed-category">Category: <strong>{classicCategoryLabel(category)}</strong></p>}
              <QuizFilters categories={categories} difficulties={difficulties} categoryId={categoryId} difficultyId={difficultyId} onCategoryChange={id => select("category", id)} onDifficultyChange={id => select("difficulty", id)}
                showCategory={!fixedCategoryName} labelCategory={classicCategoryLabel} describeLevel={id => {
                  const item = difficulties.find(d => d.id === id);
                  return item && `${item.time_limit_secs} s · ${item.lives} ${item.lives === 1 ? "life" : "lives"}`;
                }} />
              {availability.error && <StatusMessage tone="error">Questions could not be checked. <button className="hq-inline-action" onClick={availability.retry}>Try again</button></StatusMessage>}
              {count === 0 && <StatusMessage>No questions in this category yet. Try another category.</StatusMessage>}
              <span className="sr-only" role="status">{availability.loading ? "Checking questions…" : ""}</span>
            </>}
          <button className="hq-primary" disabled={!canPlay} onClick={() => {
            if (canPlay) navigate("/play", { state: { categoryId, difficultyId, category, level } });
          }}>
            {loading ? "Loading…" : error || !category || !level || availability.error ? "Play quiz" : count === 0 ? "Coming soon" : count == null ? "Checking questions…" : `Play ${classicCategoryLabel(category)}`}
            <SiteIcon name="arrow" />
          </button>
      {canPlay && count && <p className="hq-bank-note">
        <strong>{count.toLocaleString("en-US")} {count === 1 ? "question" : "questions"}</strong> available
        {level && Number.isInteger(level.lives) && level.lives > 0 && level.time_limit_secs > 0 && <>
          {" · "}One miss {level.lives === 1 ? "ends your run" : `leaves ${level.lives - 1} ${level.lives === 2 ? "life" : "lives"}`}.
          {" "}A correct answer at 25s {level.time_limit_secs > 25 ? "scores a point." : "is too late."}
        </>}
      </p>}
      <p className="hq-mode-note">No account needed. <Link className="hq-inline-action" to="/how-to-play#classic">Classic rules</Link></p>
    </div>;

  if (fixedCategoryName) return controls;

  // The initial HTML can show the public movie sample before the catalogue arrives.
  // Never infer live category or question IDs from this preview.
  const slug = category ? classicCategories.find(item => item.catalogName === category.name)?.slug : "movie-quiz";
  const sample = slug && warmups[slug];
  return <>
    <div className="hq-mode-content">
      <header className="hq-mode-heading">
        <h2 id="selected-mode-title">Classic</h2>
        <p>Pick a category and try three warm-up questions. Press Play to start the timed quiz. Each question has four choices.</p>
      </header>
      {controls}
    </div>
    {sample ? <CategoryQuestionPreview key={slug} questions={sample} path={"/" + slug} title={slug.replace(/-/g, " ") + " warm-up"} /> : <ModePreview mode="classic" />}
  </>;
}

export default function StartScreen() {
  const [params, setParams] = useSearchParams();
  const mode = gameMode(params.get("mode"));
  const titles = { "time-attack": "Time Attack", "this-or-that": "This or That", daily: "Daily Challenge" };
  const copy = { "time-attack": pageMetadata["time-attack"].intro, "this-or-that": pageMetadata["this-or-that"].intro, daily: pageMetadata.daily.intro };
  return <><Seo {...pageMetadata.home} /><div className="hq-home hq-games-home">
    <header className="hq-hero"><h1>{pageMetadata.home.heading}</h1><p>{pageMetadata.home.intro}</p></header>
    <ModeSwitcher value={mode} onChange={value => { const next = new URLSearchParams(params); next.set("mode", value); setParams(next, { preventScrollReset: true }); }} />
    <section className="hq-panel hq-mode-panel" aria-labelledby="selected-mode-title">
      {mode === "classic" ? <ClassicSetup /> : <>
        <div className="hq-mode-content">
          <header className="hq-mode-heading"><h2 id="selected-mode-title">{titles[mode]}</h2><p>{copy[mode]}</p></header>
          <Suspense fallback={<p role="status">Loading game options…</p>}>
            {mode === "time-attack" ? <TimeAttackSetup embedded /> : mode === "this-or-that" ? <ThisThatSetup embedded /> : <DailySetup />}
          </Suspense>
        </div>
        <ModePreview key={mode} mode={mode} />
      </>}
    </section>
    <div className="hq-games-links"><Link className="hq-text-action" to={`/leaderboard?${new URLSearchParams({ ...Object.fromEntries(params), mode })}`}><SiteIcon name="trophy" />{mode === "this-or-that" ? "Actor favourites" : "View rankings"}</Link></div>
    <GameModeLinks current="classic" />
    <QuizCategoryLinks />
    <section className="hq-home-guide" aria-labelledby="home-picture-quiz">
      <h2 id="home-picture-quiz">Which game should you play?</h2>
      <p>Want a longer look at each face? In Classic, choose Easy for more time per question. All levels use the same questions within a category. Each mistake or timeout costs a life.</p>
      <p>Prefer a sprint? <Link className="hq-inline-action" to="/time-attack">Time Attack</Link> gives you one clock for the whole run. For a game without a timer, pick your favourites from ten pairs of photos in <Link className="hq-inline-action" to="/this-or-that">This or That</Link>.</p>
      <p>Play any of those three as a guest. Sign in for the <Link className="hq-inline-action" to="/daily">Daily Challenge</Link> to tackle the same question as everyone else once a day.</p>
      <p><Link className="hq-inline-action" to="/how-to-play#quiz-statistics">Which pictures fool the most players?</Link> Compare real answer rates across all four Classic categories.</p>
      <Link className="hq-inline-action" to="/how-to-play">Compare the rules before you play</Link>
    </section>
    <nav className="hq-blog-strip" aria-labelledby="home-guides">
      <div className="hq-blog-strip-heading">
        <h2 id="home-guides">From the blog</h2>
        <Link to="/blog" className="hq-text-action">Explore the blog <SiteIcon name="arrow" /></Link>
      </div>
      <ul>{featuredPosts.map(post => <li key={post.slug}>
        <Link className="hq-blog-title" to={`/blog/${post.slug}`}>{post.title}<SiteIcon name="chevron" /></Link>
      </li>)}</ul>
    </nav>
  </div></>;
}
