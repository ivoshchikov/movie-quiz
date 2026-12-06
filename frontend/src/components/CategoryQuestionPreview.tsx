import { useState } from "react";
import ExternalLink from "../blog/components/ExternalLink";

export type CategoryQuestion = {
  prompt: string;
  image: { src: string; alt: string; width: number; height: number };
  choices: readonly [string, string, string, string];
  answer: string;
  credit: {
    name: string;
    source: string;
    license: string;
    licenseUrl?: string;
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
      {selected ? (selected === answer ? `Correct — ${answer}.` : `The answer is ${answer}.`) : "Pick an answer to try a sample question."}
    </p>
    <details className="hq-category-example-credit">
      <summary>Image credit</summary>
      <ExternalLink href={credit.source}>{credit.name}</ExternalLink>
      {" · "}
      {credit.licenseUrl ? <ExternalLink href={credit.licenseUrl}>{credit.license}</ExternalLink> : credit.license}
      {". "}{credit.changes}
    </details>
  </section>;
}
