import { useState } from "react";

type Film = { title: string; minutes: number; id: string };
function minuteOfDay(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

export default function FinishBy({ films }: { films: Film[] }) {
  const [start, setStart] = useState("20:00");
  const [end, setEnd] = useState("22:00");
  const [pause, setPause] = useState(10);
  const difference = minuteOfDay(end) - minuteOfDay(start);
  const overnight = difference < 0;
  const budget = difference + (overnight ? 1440 : 0) - pause;
  const fits = films.filter(film => film.minutes <= budget).sort((a,b) => b.minutes - a.minutes);
  return <section className="hq-end-time" aria-labelledby="plan-a-finish">
    <h3 id="plan-a-finish">Which films fit your evening?</h3>
    <div>
      <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
      <label>Finish by<input type="time" value={end} onChange={e => setEnd(e.target.value)} /></label>
      <label>Breaks<select value={pause} onChange={e => setPause(Number(e.target.value))}>
        {[0, 5, 10, 15, 20, 30].map(n => <option key={n} value={n}>{n} min</option>)}
      </select></label>
    </div>
    <p role="status">{!start || !end ? "Enter both times." : <>
      {Math.max(budget, 0)} minutes for the film{overnight ? " (finish tomorrow)" : ""}. {fits.length ?
        `${fits.length} of ${films.length} fit.` : "None fit. The shortest is " + Math.min(...films.map(f => f.minutes)) + " minutes."}
    </>}</p>
    {!!fits.length && <ul>{fits.map(film => <li key={film.id}>
      <a href={"#" + film.id}>{film.title}</a><span>{budget === film.minutes ? "Just fits" : (budget - film.minutes) + " min spare"}</span>
    </li>)}</ul>}
    <small>Allow for ads in your break time. An earlier finish time means the following day.</small>
  </section>;
}
