import { Link } from "react-router-dom";
import { useId, useRef, useState } from "react";
import ExternalLink from "../blog/components/ExternalLink";
import type { CategoryQuestion } from "../games/categoryQuestions";
import type { WarmupQuestion } from "../games/warmups";
import ShareResult from "./ShareResult";
import "../quiz-categories.css";

export function Credit({ photo }: { photo: CategoryQuestion }) {
  const { credit } = photo;
  return <details className="hq-category-example-credit">
    <summary className="min-h-11 content-center">
      Image credit
      {credit.badge && <img className="ml-1 inline-block align-middle" src={credit.badge} alt={credit.license} width="80" height="15" />}
    </summary>
    <ExternalLink href={credit.source}>{credit.name}</ExternalLink>
    {credit.source.includes("/wiki/File:") && credit.license.startsWith("CC BY-SA") &&
      " · " + decodeURIComponent(credit.source.split("/wiki/File:")[1]).replace(/_/g, " ")}
    {" · "}
    {credit.licenseUrl ? <ExternalLink href={credit.licenseUrl}>{credit.license}</ExternalLink> : credit.license}
    {credit.legalCodeUrl && <> · <ExternalLink href={credit.legalCodeUrl}>Legal code (DE)</ExternalLink></>}
    {". "}{credit.changes}
  </details>;
}

export default function CategoryQuestionPreview({ questions, path, title, editorial }: {
  questions: readonly WarmupQuestion[];
  path: string;
  title: string;
  editorial?: "actor" | "movie";
}) {
  const [scores, setScores] = useState<boolean[]>([]);
  const [selected, setSelected] = useState<string>();
  const [imageFailed, setImageFailed] = useState(false);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const question = questions[step];
  if (!question) return null;
  const { prompt, choices, answer } = question;
  const score = scores.filter(Boolean).length;
  const complete = scores.length === questions.length;
  const photo = "image" in question ? question : null;
  const next = () => {
    if (complete) setScores([]);
    setStep(complete ? 0 : step + 1);
    setImageFailed(false);
    setSelected(undefined);
    requestAnimationFrame(() => heading.current?.focus());
  };

  return <section id={editorial ? "reader-quiz" : "warm-up"} className={`hq-category-example ${editorial ? "hq-reader-round" : "hq-mode-preview"}`} aria-labelledby={id}>
    <div className="hq-warmup-meta">
      <span>{editorial ? title : "Warm-up"} · {step + 1} of {questions.length}</span>
      <span>{score} / {questions.length} correct</span>
    </div>
    <h3 id={id} ref={heading} tabIndex={-1}>{prompt}</h3>
    {photo && <div className="hq-category-example-image">
      {imageFailed ? <p>Sample image unavailable.</p> :
        <img key={step} {...photo.image} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />}
    </div>}
    {"clue" in question && question.clue && <div className="hq-warmup-clue">{question.clue}</div>}
    <div className="hq-category-example-answers" role="group" aria-label="Sample answers">
      {choices.map(choice => <button key={choice} type="button" aria-pressed={selected === choice} disabled={imageFailed}
        data-answer={selected && choice === answer ? "correct" : selected === choice ? "incorrect" : undefined}
        onClick={() => {
          setSelected(choice);
          // A correction helps the player learn, but never changes the first-try score.
          setScores(previous => previous.length === step ? [...previous, choice === answer] : previous);
        }}
      >{choice}</button>)}
    </div>
    <p className="hq-category-example-result" role="status">
      {imageFailed ? "Reload the page to try this sample again." : selected ? <>
        <span>{selected === answer ? `Correct — ${answer}.` : `The answer is ${answer}.`}</span>
        {question.explanation && ` ${question.explanation}`}
        {"source" in question && question.source && <> <ExternalLink href={question.source}>Source</ExternalLink></>}
        {complete && <strong> First tries · {score} out of {questions.length}</strong>}
      </> : "Untimed. Your first choice counts here only."}
    </p>
    {selected && <button type="button" className="hq-primary hq-warmup-next" onClick={next}>
      {complete ? "Try again" : "Next question"}
    </button>}
    {complete && <ShareResult path={path} text={`I scored ${score}/${questions.length} on the Hard Quiz ${title}. Your turn!`} />}
    {editorial && <Link className="hq-reader-next" to={editorial === "actor" ? "/actor-quiz" : "/movie-quiz"}>
      {editorial === "actor" ? "Recognise an actor from a photo" : "Try three movie stills"}
    </Link>}
    {photo && <Credit key={step} photo={photo} />}
  </section>;
}
