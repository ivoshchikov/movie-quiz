import { useState } from "react";
import ExternalLink from "../blog/components/ExternalLink";

export type CategoryQuestion = {
  prompt: string;
  image: { src: string; alt: string; width: number; height: number };
  choices: readonly [string, string, string, string];
  answer: string;
  explanation?: string;
  credit: {
    name: string;
    source: string;
    license: string;
    licenseUrl?: string;
    badge?: string;
    legalCodeUrl?: string;
    changes: string;
  };
};

export default function CategoryQuestionPreview({ question }: { question: CategoryQuestion }) {
  const [selected, setSelected] = useState<string>();
  const [imageFailed, setImageFailed] = useState(false);
  const { prompt, image, choices, answer, credit } = question;

  return <section className="hq-mode-preview hq-category-example" aria-labelledby="sample-question">
    <h3 id="sample-question">{prompt}</h3>
    <div className="hq-category-example-image">
      {imageFailed ? <p>Sample image unavailable.</p> : <img {...image} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />}
    </div>
    <div className="hq-category-example-answers" role="group" aria-label="Sample answers">
      {choices.map(choice => <button
        key={choice}
        type="button"
        aria-pressed={selected === choice}
        disabled={imageFailed}
        onClick={() => setSelected(choice)}
      >{choice}</button>)}
    </div>
    <p className="hq-category-example-result" role="status">
      {imageFailed ? "Reload the page to try this sample again." : selected ? <>
        <span>{selected === answer ? `Correct — ${answer}.` : `The answer is ${answer}.`}</span>
        {question.explanation && ` ${question.explanation}`}
      </> : "Pick an answer to try a sample question."}
    </p>
    <details className="hq-category-example-credit">
      <summary className="min-h-11 content-center">
        Image credit
        {credit.badge && <img className="ml-1 inline-block align-middle" src={credit.badge} alt={credit.license} width="80" height="15" />}
      </summary>
      <ExternalLink href={credit.source}>{credit.name}</ExternalLink>
      {" · "}
      {credit.licenseUrl ? <ExternalLink href={credit.licenseUrl}>{credit.license}</ExternalLink> : credit.license}
      {credit.legalCodeUrl && <> · <ExternalLink href={credit.legalCodeUrl}>Legal code (DE)</ExternalLink></>}
      {". "}{credit.changes}
    </details>
  </section>;
}
