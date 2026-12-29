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
      className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-lg border border-line bg-card p-0 text-ink shadow-2xl backdrop:bg-black/40"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cite-title" className="font-serif text-lg font-semibold">Cite this paper</h2>
            <p className="mt-0.5 text-[13px] text-muted">{pub.title}</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current.close()}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted hover:bg-paper-2 hover:text-ink"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div role="group" aria-label="Citation format" className="mt-4 inline-flex rounded-full border border-line p-1 text-[13px]">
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
              className={`rounded-md px-2 min-h-9 sm:px-3 font-medium ${format === k ? "bg-accent text-paper" : "text-muted hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <pre
          tabIndex={0}
          className={`mt-4 [overflow-wrap:anywhere] max-h-72 overflow-auto rounded-md border border-line bg-paper-2 p-4 text-[13px] leading-6 whitespace-pre-wrap text-ink-2 ${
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
  "inline-flex items-center gap-1 rounded px-1.5 min-h-10 sm:min-h-8 text-[13px] font-medium text-link transition-colors hover:bg-accent-soft";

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
        <div role="group" aria-label="Filter publications" className="flex flex-wrap gap-1 text-[13px] sm:text-[14px]">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`rounded-md px-2 min-h-9 sm:px-3 font-medium transition-colors ${
                filter === f.key ? "bg-accent text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {f.label} <span className="tabular-nums">({counts[f.key]})</span>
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
                <li key={p.id} id={`pub-${p.id}`} className="scroll-mt-24 grid gap-2 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-5">
                  <span
                    className={`mt-1 block w-fit sm:w-full h-fit text-[12px] font-bold tracking-wider ${
                      p.type === "journal" ? "text-journal" : "text-conf"
                    }`}
                    title={p.type === "journal" ? "Journal article" : "Conference paper"}
                  >
                    {p.tag}
                  </span>
                  <div>
                    <p className="font-serif text-[1.125rem] leading-snug font-semibold text-ink">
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
