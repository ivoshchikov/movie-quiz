import { useCallback, useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import ImageCredit from "../components/ImageCredit";
import { useReadRequest } from "../hooks/useReadRequest";
import { getPublicUrl } from "../supabase";
import AdminImage from "./AdminImage";
import QuestionEditor from "./QuestionEditor";
import QuestionMetrics from "./QuestionMetrics";
import { loadQuestion } from "./questionsApi";

type QuestionDetailProps = {
  owner: string;
  id: number;
  category: (id: number | null) => string;
  difficulty: (id: number) => string;
  levels: { id: number; name: string }[];
  reloadLevels: () => void;
};

export default function QuestionDialog({
  onClose,
  onChanged,
  ...question
}: QuestionDetailProps & {
  onClose: () => void;
  onChanged: (deleted: boolean) => void;
}) {
  const closeGuard = useRef<(() => boolean) | null>(null);
  const registerGuard = useCallback((check: (() => boolean) | null) => {
    closeGuard.current = check;
  }, []);
  const close = () => {
    if (closeGuard.current && !closeGuard.current()) return;
    onClose();
  };

  return (
    <Dialog open onClose={close} className="hq-bank-dialog">
      <div className="hq-admin-backdrop" />
      <div className="hq-bank-dialog-position">
        <DialogPanel className="hq-bank-dialog-panel">
          <div className="hq-bank-heading">
            <DialogTitle>Question #{question.id}</DialogTitle>
            <button type="button" className="hq-secondary" onClick={close}>
              Close
            </button>
          </div>
          <QuestionDetail
            {...question}
            guard={registerGuard}
            changed={(deleted) => {
              onChanged(deleted);
              if (deleted) onClose();
            }}
          />
        </DialogPanel>
      </div>
    </Dialog>
  );
}

function QuestionDetail({
  owner,
  id,
  category,
  difficulty,
  levels,
  reloadLevels,
  changed,
  guard,
}: QuestionDetailProps & {
  changed: (deleted: boolean) => void;
  guard: (check: (() => boolean) | null) => void;
}) {
  const load = useCallback(
    (signal: AbortSignal) => loadQuestion(id, signal),
    [id],
  );
  const read = useReadRequest(`${owner}:${id}`, load);
  const [zoom, setZoom] = useState(false);
  const [editing, setEditing] = useState(false);
  const [copy, setCopy] = useState("");
  const row = read.value;
  const copyValue = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopy(`${label} copied.`);
    } catch {
      setCopy(
        `Copy unavailable. Select and copy the ${label.toLowerCase()} below.`,
      );
    }
  };
  if (read.error)
    return (
      <div className="hq-bank-state" role="alert">
        This question could not load.{" "}
        <button className="hq-secondary" onClick={read.retry}>
          Try again
        </button>
      </div>
    );
  if (read.loading) return <p role="status">Loading question…</p>;
  if (!row) return <p>This question is unavailable.</p>;
  const original = getPublicUrl(row.image_url);
  const safeOriginal = /^https?:\/\//i.test(original);
  return (
    <>
      <div className={`hq-bank-full-image${zoom ? " is-zoomed" : ""}`}>
        <AdminImage
          key={original}
          src={original}
          alt={`Full image for question ${id}`}
          preview
        />
      </div>
      {row.content_metadata && <details className="hq-image-credits"><summary>Image sources and attribution</summary><ImageCredit metadata={row.content_metadata} /></details>}
      <div className="hq-bank-detail-actions">
        <button className="hq-secondary" onClick={() => setZoom((v) => !v)}>
          {zoom ? "Fit image" : "Zoom image"}
        </button>
        {safeOriginal && (
          <a
            className="hq-secondary"
            href={original}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open original
          </a>
        )}
      </div>
      {row.needs_review && (
        <p className="hq-bank-warning" role="status">
          Needs review: the stored answers are inconsistent. This question is
          shown for inspection.
        </p>
      )}
      {row.invalid_options && (
        <p className="hq-bank-warning">
          Stored options: <code>{row.invalid_options}</code>
        </p>
      )}
      <ol className="hq-bank-answers" aria-label="Answer options">
        {row.options_json.map((option, index) => {
          const answer =
            typeof option === "string" ? option : JSON.stringify(option);
          const correct =
            typeof option === "string" &&
            option.trim() === row.correct_answer.trim();
          return (
            <li key={index} className={correct ? "is-correct" : ""}>
              <span>{String.fromCharCode(65 + index)}</span>
              <p>{answer}</p>
              {correct && <strong>Correct answer</strong>}
            </li>
          );
        })}
      </ol>
      <dl className="hq-bank-details">
        <div>
          <dt>Correct answer</dt>
          <dd>{row.correct_answer}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{category(row.category_id)}</dd>
        </div>
        <div>
          <dt>Difficulty tag</dt>
          <dd>{difficulty(row.difficulty_level_id)}</dd>
        </div>
        <div>
          <dt>ID</dt>
          <dd>
            <code>{row.id}</code>
            <button
              className="hq-inline-action"
              onClick={() => void copyValue(String(row.id), "ID")}
            >
              Copy ID
            </button>
          </dd>
        </div>
        <div>
          <dt>Image path</dt>
          <dd>
            <code>{row.image_url}</code>
            <button
              className="hq-inline-action"
              onClick={() => void copyValue(row.image_url, "Image path")}
            >
              Copy image path
            </button>
          </dd>
        </div>
        <div>
          <dt>Image size</dt>
          <dd>{row.image_bytes == null ? "Unavailable" : row.image_bytes < 1024
            ? `${row.image_bytes.toLocaleString("en-US")} bytes`
            : `${(row.image_bytes / (row.image_bytes >= 1048576 ? 1048576 : 1024)).toLocaleString("en-US", { maximumFractionDigits: 1 })} ${row.image_bytes >= 1048576 ? "MiB" : "KiB"} (${row.image_bytes.toLocaleString("en-US")} bytes)`}</dd>
        </div>
      </dl>
      <p role="status">{copy}</p>
      <QuestionMetrics key={`metrics:${id}:${row.admin_revision}`} owner={owner} id={id} />
      {editing ? (
        <QuestionEditor
          key={`editor:${row.id}:${row.admin_revision}`}
          row={row}
          levels={levels}
          reloadLevels={reloadLevels}
          guard={guard}
          cancel={() => setEditing(false)}
          reload={() => {
            setEditing(false);
            read.retry();
          }}
          done={(deleted) => {
            setEditing(false);
            read.retry();
            changed(deleted);
          }}
        />
      ) : (
        <div className="hq-bank-detail-actions">
          <button className="hq-primary" onClick={() => setEditing(true)}>
            Edit or delete question
          </button>
        </div>
      )}
    </>
  );
}
