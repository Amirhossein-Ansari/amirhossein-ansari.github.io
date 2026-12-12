import { ArrowUpRight } from "lucide-react";

/* A numbered page section with a sticky label column on wide screens. */
export function Section({ id, index, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="reveal scroll-mt-20 border-t border-line py-14 md:py-16 lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-12"
    >
      <div className="mb-8 lg:mb-0">
        <div className="lg:sticky lg:top-24">
          <p className="flex items-center gap-2.5 font-serif text-[15px] font-semibold text-gold tabular-nums">
            {String(index).padStart(2, "0")}
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          </p>
          <h2 id={`${id}-title`} className="mt-2 font-serif text-[1.75rem] leading-tight font-semibold tracking-tight text-ink">
            {title}
          </h2>
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/* External link that opens in a new tab, styled for body text. */
export function ExtLink({ href, children, className = "prose-link" }) {
  if (!href) return <span>{children}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-paper-2 px-2.5 py-0.5 text-[12px] leading-5 text-ink-2">
      {children}
    </span>
  );
}

/* Pill-shaped action button used in the hero. */
export function ActionLink({ href, icon, label, primary = false, external = true, download = false }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200 focus-visible:outline-offset-2";
  const look = primary
    ? "bg-accent text-paper hover:opacity-90 shadow-sm"
    : "border border-line bg-card text-ink-2 hover:border-accent hover:text-accent";
  return (
    <a
      href={href}
      className={`${base} ${look}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {icon}
      <span>{label}</span>
      {external && !primary ? <ArrowUpRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" /> : null}
    </a>
  );
}

/* Turns known phrases inside a plain string into links (first match each). */
export function Linkified({ text, links }) {
  const parts = [];
  let rest = text;
  let key = 0;
  const used = new Set();
  while (rest.length) {
    let best = null;
    for (const phrase of Object.keys(links)) {
      if (used.has(phrase)) continue;
      const i = rest.indexOf(phrase);
      if (i !== -1 && (best === null || i < best.i)) best = { i, phrase };
    }
    if (!best) {
      parts.push(rest);
      break;
    }
    if (best.i > 0) parts.push(rest.slice(0, best.i));
    parts.push(
      <ExtLink key={key++} href={links[best.phrase]}>
        {best.phrase}
      </ExtLink>
    );
    used.add(best.phrase);
    rest = rest.slice(best.i + best.phrase.length);
  }
  return <>{parts}</>;
}
