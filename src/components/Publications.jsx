import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Quote, X } from "lucide-react";
import { copyText } from "../hooks.js";
import { bibtex, ieee } from "../citation.js";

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
      className="cite-dialog"
    >
      <div className="dialog-body">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cite-title" className="item-title">Cite this paper</h2>
            <p className="mt-2 text-sm text-muted">{pub.title}</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current.close()}
            className="icon-control shrink-0"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div role="group" aria-label="Citation format" className="segments mt-5">
          {[
            ["ieee", "IEEE"],
            ["bibtex", "BibTeX"],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={format === k}
              onClick={() => {
                setFormat(k);
                setStatus("idle");
              }}
              className="segment"
            >
              {label}
            </button>
          ))}
        </div>

        <pre
          tabIndex={0}
          className={`citation-text ${
            format === "bibtex" ? "font-mono" : "font-sans"
          }`}
        >
          {text}
        </pre>

        <div className="mt-4 flex items-center justify-end gap-3">
          <span aria-live="polite" className={`text-sm ${status === "error" ? "text-conf" : "text-muted"}`}>
            {status === "copied" ? "Copied to clipboard." : status === "error" ? "Copy failed — please select the text and copy it manually." : ""}
          </span>
          <button
            type="button"
            onClick={copy}
            className="control primary-control"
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
  "control paper-action";

export default function Publications({ items, me }) {
  const [filter, setFilter] = useState("all");
  const [citing, setCiting] = useState(null);

  useEffect(() => {
    const revealPaper = () => {
      const hash = window.location.hash.slice(1);
      const paper = items.find((p) => "pub-" + p.id === hash);
      if (paper && filter !== "all" && paper.type !== filter) {
        setFilter("all");
        requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
      }
    };
    window.addEventListener("hashchange", revealPaper);
    return () => window.removeEventListener("hashchange", revealPaper);
  }, [items, filter]);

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
      <div className="no-print mb-5">
        <p className="sr-only" role="status">{counts[filter]} {counts[filter] === 1 ? "paper" : "papers"} shown</p>
        <div role="group" aria-label="Filter publications" className="segments filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className="segment"
            >
              {f.label} <span className="tabular-nums">({counts[f.key]})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-9">
        {byYear.map(([year, pubs]) => (
          <div key={year}>
            <h3 className="year">
              {year}
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </h3>
            <ol className="papers">
              {pubs.map((p) => (
                <li key={p.id} id={`pub-${p.id}`} className="paper">
                  <span
                    className={`venue-label ${
                      p.type === "journal" ? "text-journal" : "text-conf"
                    }`}
                    title={p.type === "journal" ? "Journal article" : "Conference paper"}
                  >
                    {p.tag}
                  </span>
                  <div>
                    <p className="item-title">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="decoration-link/40 underline-offset-4 hover:text-link hover:underline"
                      >
                        {p.title}
                      </a>
                    </p>
                    <p className="authors">
                      <Authors text={p.authors} me={me} />
                    </p>
                    <p className="venue">
                      <em className="font-serif">{p.venue}</em>
                      {p.volume ? `, vol. ${p.volume}` : ""}
                      {p.number ? `, no. ${p.number}` : ""}
                      {p.pages ? `, pp. ${p.pages}` : ""}
                    </p>
                    <div className="no-print paper-actions">
                      {p.doi ? (
                        <a aria-label={`DOI for ${p.title}`} href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className={actionCls}>
                          DOI
                        </a>
                      ) : null}
                      {p.pdf ? (
                        <a href={p.pdf} target="_blank" rel="noopener noreferrer" className={actionCls}>
                          PDF
                        </a>
                      ) : null}
                      <button type="button" onClick={() => setCiting(p)} aria-label={`Cite ${p.title}`} className={actionCls} aria-haspopup="dialog">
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
