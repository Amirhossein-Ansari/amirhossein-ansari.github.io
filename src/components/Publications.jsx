import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Quote, X } from "lucide-react";
import { copyText } from "../hooks.js";
import { bibtex, ieee } from "../citation.js";
import { ExtLink } from "./ui.jsx";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "journal", label: "Journals" },
  { key: "conference", label: "Conferences" },
];

/* Bold + underline the site owner's name inside an author string. */
function Authors({ text, me }) {
  const i = text.indexOf(me);
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="font-semibold text-ink underline decoration-gold decoration-1 underline-offset-[3px]">{me}</span>
      {text.slice(i + me.length)}
    </>
  );
}

/* Modal dialog with IEEE and BibTeX formats. */
function CiteDialog({ pub, onClose }) {
  const ref = useRef(null);
  const [format, setFormat] = useState("ieee");
  const [status, setStatus] = useState("idle"); // idle | copied | error
  const text = format === "ieee" ? ieee(pub) : bibtex(pub);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const copy = async () => {
    const ok = await copyText(text);
    setStatus(ok ? "copied" : "error");
    if (ok) window.setTimeout(() => setStatus("idle"), 1800);
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="cite-title"
      className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-lg border border-line bg-card p-0 text-ink shadow-2xl backdrop:bg-black/40"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cite-title" className="font-serif text-lg font-semibold">Cite this paper</h2>
            <p className="mt-0.5 text-[13px] text-muted">{pub.title.split(":")[0]}</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current.close()}
            className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-paper-2 hover:text-ink"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div role="tablist" aria-label="Citation format" className="mt-4 inline-flex rounded-full border border-line p-1 text-[13px]">
          {[
            ["ieee", "IEEE"],
            ["bibtex", "BibTeX"],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={format === k}
              onClick={() => {
                setFormat(k);
                setStatus("idle");
              }}
              className={`rounded-full px-3 py-1 font-medium ${format === k ? "bg-accent text-paper" : "text-muted hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <pre
          className={`mt-4 max-h-72 overflow-auto rounded-md border border-line bg-paper-2 p-4 text-[13px] leading-6 whitespace-pre-wrap text-ink-2 ${
            format === "bibtex" ? "font-mono" : "font-sans"
          }`}
        >
          {text}
        </pre>

        <div className="mt-4 flex items-center justify-end gap-3">
          <span aria-live="polite" className={`text-[13px] ${status === "error" ? "text-conf" : "text-muted"}`}>
            {status === "copied" ? "Copied to clipboard." : status === "error" ? "Copy failed — please select the text and copy it manually." : ""}
          </span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[13px] font-medium text-paper hover:opacity-90"
          >
            {status === "copied" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            Copy
          </button>
        </div>
      </div>
    </dialog>
  );
}

const actionCls =
  "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[13px] font-medium text-link transition-colors hover:bg-accent-soft";

export default function Publications({ items, me, scholarUrl }) {
  const [filter, setFilter] = useState("all");
  const [citing, setCiting] = useState(null);

  const counts = useMemo(
    () => ({
      all: items.length,
      journal: items.filter((p) => p.type === "journal").length,
      conference: items.filter((p) => p.type === "conference").length,
    }),
    [items]
  );

  const byYear = useMemo(() => {
    const groups = new Map();
    items
      .filter((p) => filter === "all" || p.type === filter)
      .forEach((p) => {
        if (!groups.has(p.year)) groups.set(p.year, []);
        groups.get(p.year).push(p);
      });
    return [...groups.entries()].sort((a, b) => b[0] - a[0]);
  }, [items, filter]);

  return (
    <div>
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] leading-7 text-ink-2">
          Peer-reviewed publications. See also <ExtLink href={scholarUrl}>Google Scholar</ExtLink>.
        </p>
        <div role="group" aria-label="Filter publications" className="no-print inline-flex self-start rounded-full border border-line bg-card p-1 text-[13px]">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                filter === f.key ? "bg-accent text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {f.label} <span className="tabular-nums opacity-75">({counts[f.key]})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-9">
        {byYear.map(([year, pubs]) => (
          <div key={year}>
            <h3 className="mb-4 flex items-center gap-4 font-serif text-lg font-semibold text-muted tabular-nums">
              {year}
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </h3>
            <ol className="space-y-6">
              {pubs.map((p) => (
                <li key={p.id} id={`pub-${p.id}`} className="scroll-mt-24 grid grid-cols-[3.25rem_minmax(0,1fr)] gap-4 sm:gap-5">
                  <span
                    className={`mt-1 block h-fit rounded-sm border px-1 py-0.5 text-center text-[11px] font-semibold tracking-wide ${
                      p.type === "journal" ? "border-journal/40 text-journal" : "border-conf/40 text-conf"
                    }`}
                    title={p.type === "journal" ? "Journal article" : "Conference paper"}
                  >
                    {p.tag}
                  </span>
                  <div>
                    <p className="font-serif text-[1.075rem] leading-snug font-semibold text-ink">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="decoration-link/40 underline-offset-4 hover:text-link hover:underline"
                      >
                        {p.title}
                      </a>
                    </p>
                    <p className="mt-1.5 text-[15px] leading-6 text-ink-2">
                      <Authors text={p.authors} me={me} />
                    </p>
                    <p className="mt-0.5 text-[14.5px] leading-6 text-muted">
                      <em className="font-serif text-[15.5px]">{p.venue}</em>
                      {p.volume ? `, vol. ${p.volume}` : ""}
                      {p.number ? `, no. ${p.number}` : ""}
                      {p.pages ? `, pp. ${p.pages}` : ""}
                    </p>
                    <div className="no-print mt-1.5 -ml-1.5 flex flex-wrap items-center gap-x-1">
                      {p.doi ? (
                        <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className={actionCls}>
                          DOI
                        </a>
                      ) : null}
                      {p.pdf ? (
                        <a href={p.pdf} target="_blank" rel="noopener noreferrer" className={actionCls}>
                          PDF
                        </a>
                      ) : null}
                      <button type="button" onClick={() => setCiting(p)} className={actionCls} aria-haspopup="dialog">
                        <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                        Cite
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      {citing ? <CiteDialog key={citing.id} pub={citing} onClose={() => setCiting(null)} /> : null}
    </div>
  );
}
