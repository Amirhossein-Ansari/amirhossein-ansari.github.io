/* A page section: title column (sticky on wide screens) + content column. */
export function Section({ id, icon: Icon, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="page-section"
    >
      <div className="section-rail">
        <div className="section-heading">
          <Icon aria-hidden="true" className="section-icon" strokeWidth={1.65} />
          <h2 id={`${id}-title`} className="section-title">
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
    <a className={primary ? "control primary-control" : "control"} href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {icon}{label}
    </a>
  );
}
