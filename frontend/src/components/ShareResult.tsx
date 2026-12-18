import { useState } from "react";
import "./share-result.css";

// The caller supplies public text and a stable entry point. Never copy a play
// URL, account, answer, preference, session ID or browser navigation state.
export default function ShareResult({ text, path, label = "Share result" }: {
  text: string;
  path: string;
  label?: string;
}) {
  const [state, setState] = useState<"idle" | "busy" | "copied" | "manual">("idle");
  const url = "https://hard-quiz.com" + path;
  const message = text + " " + url;
  async function share() {
    setState("busy");
    if (navigator.share) {
      try {
        await navigator.share({ text, url });
        setState("idle");
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          setState("idle");
          return;
        }
        // A browser can offer Web Share but restrict it for this document.
        setState("manual");
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(message);
      setState("copied");
    } catch {
      setState("manual");
    }
  }

  return <div className="hq-share">
    <button className="hq-inline-action" type="button" disabled={state === "busy"} onClick={share}>
      {label}
    </button>
    <span aria-live="polite">{state === "copied" ? "Copied with a link" : ""}</span>
    {state === "manual" && <label>Copy this message
      <textarea readOnly rows={3} onFocus={event => event.currentTarget.select()} value={message} />
    </label>}
  </div>;
}
