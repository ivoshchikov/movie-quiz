import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { boardFrom, type Board } from "./boards";
import { faces } from "../games/warmups";
import { Credit } from "../components/CategoryQuestionPreview";

const pairs = [[0, 1], [1, 2], [2, 0]] as const;

export default function PairWarmup() {
  const [params] = useSearchParams();
  const board = boardFrom(params.get("board"));
  return <Pairs board={board} key={board} />;
}

function Pairs({ board }: { board: Board }) {
  const [picks, setPicks] = useState<number[]>([]);
  const [failed, setFailed] = useState<string[]>([]);
  const people = faces[board];
  const heading = useRef<HTMLHeadingElement>(null);
  const pair = pairs[picks.length];
  const counts = people.map((_, i) => picks.filter(p => p === i).length);
  const leader = counts.indexOf(2);
  const prompt = pair ? `Warm-up · Pair ${picks.length + 1} of 3`
    : leader >= 0 ? people[leader].answer + " won both matchups"
    : counts.every(count => count === 1) ? "A three-way tie" : "Your three matchups";
  function pick(i: number) {
    setPicks(old => old.length === picks.length ? [...old, i] : old);
    requestAnimationFrame(() => heading.current?.focus());
  }
  return <figure className="hq-mode-preview hq-pair-demo" aria-label="This or That preview: three practice pairs">
    <h3 ref={heading} tabIndex={-1}>{prompt}</h3>
    {pair ? <>
      <p>Who would you cast in a mystery?</p>
      <div className="hq-preview-pair">
        {pair.map((i, index) => {
          const { image, answer } = people[i];
          return <button key={i} style={{ gridColumn: index ? 3 : 1 }} type="button" onClick={() => pick(i)}>
            {!failed.includes(image.src) && <img {...image} alt="" loading="lazy"
              onError={() => setFailed(old => [...old, image.src])} />}
            <span>{answer}</span>
          </button>;
        })}
        <span className="hq-preview-or">or</span>
      </div>
      <button className="hq-inline-action" type="button" onClick={() => pick(-1)}>No preference</button>
    </> : <>
      <ul>{people.map(({ answer }, i) => <li key={answer}>{answer} · {counts[i]} of 2</li>)}</ul>
      <button className="hq-inline-action" type="button" onClick={() => { setPicks([]); heading.current?.focus(); }}>Try again</button>
    </>}
    <figcaption>Practice only. No votes saved.</figcaption>
    <details><summary>Photo credits</summary>{people.map(person =>
      <div key={person.answer}>{person.answer}<Credit photo={person} /></div>)}</details>
  </figure>;
}
