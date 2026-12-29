/* A page section: title column (sticky on wide screens) + content column. */
export function Section({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 border-t border-line py-8 md:py-10 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12"
    >
      <div className="mb-6 lg:mb-0">
        <div className="lg:sticky lg:top-24">
          <span aria-hidden="true" className="mb-3 block h-[2px] w-8 bg-gold" />
          <h2 id={`${id}-title`} className="font-serif text-[1.6rem] leading-tight font-semibold tracking-tight text-ink">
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

export function ActionLink({ href, icon, label, primary = false, external = true }) {
  return (
    <a className={primary ? "cv-link" : undefined} href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {icon}{label}
    </a>
  );
}
