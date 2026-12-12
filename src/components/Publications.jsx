import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Quote } from "lucide-react";
import { copyText } from "../hooks.js";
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
      <span className="font-semibold text-ink underline decoration-gold/70 decoration-1 underline-offset-[3px]">{me}</span>
      {text.slice(i + me.length)}
    </>
  );
}

function citation(p) {
  const where = p.type === "conference" ? `in Proc. ${p.venue}` : p.venue;
  return `${p.authors}, "${p.title}," ${where}, ${p.year}.`;
}

function CiteButton({ pub }) {
  const [copied, setCopied] = useState(false);
  const onClick = async () => {
    const ok = await copyText(citation(pub));
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12.5px] font-medium text-muted transition-colors hover:bg-paper-2 hover:text-accent"
      aria-label={`Copy citation for ${pub.title.split(":")[0]}`}
    >
      {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Quote className="h-3.5 w-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : "Cite"}</span>
    </button>
  );
}

export default function Publications({ items, me, scholarUrl }) {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(
    () => ({
      all: items.length,
      journal: items.filter((p) => p.type === "journal").length,
      conference: items.filter((p) => p.type === "conference").length,
    }),
    [items]
  );

  const byYear = useMemo(() => {
    const shown = items.filter((p) => filter === "all" || p.type === filter);
    const groups = new Map();
    shown.forEach((p) => {
      if (!groups.has(p.year)) groups.set(p.year, []);
      groups.get(p.year).push(p);
    });
    return [...groups.entries()].sort((a, b) => b[0] - a[0]);
  }, [items, filter]);

  // Continuous numbering, newest = highest number (classic CV style).
  const numberOf = (p) => items.length - items.indexOf(p);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] leading-7 text-ink-2">
          Peer-reviewed publications. See also{" "}
          <ExtLink href={scholarUrl}>Google Scholar</ExtLink>.
        </p>
        <div role="group" aria-label="Filter publications" className="inline-flex self-start rounded-full border border-line bg-card p-1 text-[12.5px]">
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
              {f.label} <span className="tabular-nums opacity-70">{counts[f.key]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-10">
        {byYear.map(([year, pubs]) => (
          <div key={year}>
            <h3 className="mb-4 flex items-center gap-4 font-serif text-lg font-semibold text-muted tabular-nums">
              {year}
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </h3>
            <ol className="space-y-6">
              {pubs.map((p) => (
                <li key={p.title} className="group grid grid-cols-[3.75rem_minmax(0,1fr)] gap-4 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-5">
                  <div className="pt-0.5">
                    <span
                      className={`block rounded border px-1 py-1 text-center text-[11px] font-bold tracking-wide ${
                        p.type === "journal" ? "border-journal/40 text-journal" : "border-conf/40 text-conf"
                      }`}
                      title={p.type === "journal" ? "Journal article" : "Conference paper"}
                    >
                      {p.tag}
                    </span>
                    <span className="mt-1.5 block text-center text-[11px] text-muted tabular-nums">[{numberOf(p)}]</span>
                  </div>
                  <div>
                    <p className="font-serif text-[1.075rem] leading-snug font-semibold text-ink">
                      {p.url ? (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="decoration-link/40 underline-offset-4 hover:text-link hover:underline"
                        >
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-6 text-ink-2">
                      <Authors text={p.authors} me={me} />
                    </p>
                    <p className="mt-0.5 text-[14.5px] leading-6 text-muted">
                      <em className="font-serif text-[15px]">{p.venue}</em>, {p.year}
                    </p>
                    <div className="mt-2 -ml-1.5 flex flex-wrap items-center gap-1">
                      {p.url ? (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12.5px] font-medium text-muted transition-colors hover:bg-paper-2 hover:text-accent"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          {p.url.endsWith(".pdf") ? "PDF" : "IEEE Xplore"}
                        </a>
                      ) : null}
                      <CiteButton pub={p} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
