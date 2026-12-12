import { useEffect, useState } from "react";
import { ArrowUp, Award, FileText, Mail, MapPin, Menu, Moon, Sun, X } from "lucide-react";

import {
  bio,
  education,
  experience,
  honors,
  languages,
  news,
  profile,
  projects,
  publications,
  researchInterests,
  service,
  skills,
  teaching,
} from "./data/content.js";
import { useReveal, useScrollSpy, useTheme } from "./hooks.js";
import { ActionLink, ExtLink, Linkified, Section, Tag } from "./components/ui.jsx";
import { GitHubIcon, LinkedInIcon, ScholarIcon } from "./components/BrandIcons.jsx";
import Publications from "./components/Publications.jsx";

const NAV = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "publications", label: "Publications" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "teaching", label: "Teaching" },
  { id: "service", label: "Service" },
  { id: "honors", label: "Honors & Skills" },
];
const NAV_IDS = NAV.map((n) => n.id);

/* Phrases in the biography that become links. */
const BIO_LINKS = {
  "Sharif University of Technology": profile.institutionUrl,
  "Dr. Alireza Ejlali": "https://sharif.edu/~ejlali/",
  "Embedded Systems Research Laboratory (ESRLab)": "http://esrlab.ce.sharif.ir/",
  "Cyber-Physical Systems Laboratory (CPSLab)": "http://cpslab.ce.sharif.edu/",
};

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
function Header({ theme, onToggleTheme }) {
  const active = useScrollSpy(NAV_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-md bg-accent font-serif text-[15px] font-bold tracking-tight text-paper"
          >
            AH
          </span>
          <span className="font-serif text-[17px] font-semibold tracking-tight text-ink">{profile.name}</span>
        </a>

        <nav aria-label="Sections" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={`relative rounded-md px-2.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                    active === n.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 -bottom-[17px] h-[2px] rounded-full bg-gold transition-opacity ${
                      active === n.id ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-paper-2 hover:text-ink"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-paper-2 hover:text-ink xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Sections" className="border-t border-line bg-paper xl:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 px-5 py-3 sm:grid-cols-3 sm:px-8">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-2.5 text-[15px] ${
                    active === n.id ? "font-semibold text-ink" : "text-ink-2"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero / About                                                        */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section id="about" aria-label="About" className="scroll-mt-20 pt-12 pb-14 md:pt-20 md:pb-20">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_250px] md:gap-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="order-2 md:order-1">
          <p className="text-[11.5px] font-semibold tracking-[0.2em] text-gold uppercase">
            {profile.role} · {profile.institution}
          </p>
          <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-ink sm:text-[3.4rem]">
            {profile.name}
          </h1>
          <p className="mt-3 font-serif text-xl text-ink-2 italic">
            {profile.degree}, {profile.institution}
          </p>

          <div className="mt-7 max-w-[42rem] space-y-4 text-[16.5px] leading-[1.8] text-ink-2">
            {bio.map((para) => (
              <p key={para.slice(0, 24)}>
                <Linkified text={para} links={BIO_LINKS} />
              </p>
            ))}
          </div>

          <div className="no-print mt-8 flex flex-wrap gap-2.5">
            <ActionLink href={profile.cv} primary icon={<FileText className="h-4 w-4" />} label="Curriculum Vitae" />
            <ActionLink href={`mailto:${profile.email}`} external={false} icon={<Mail className="h-4 w-4" />} label="Email" />
            <ActionLink href={profile.links.scholar} icon={<ScholarIcon />} label="Google Scholar" />
            <ActionLink href={profile.links.linkedin} icon={<LinkedInIcon />} label="LinkedIn" />
            <ActionLink href={profile.links.github} icon={<GitHubIcon />} label="GitHub" />
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {profile.institution}, {profile.location}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-ink">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" /> {profile.email}
            </a>
          </div>
        </div>

        <figure className="order-1 mx-auto w-48 sm:w-56 md:order-2 md:mx-0 md:w-full">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-3 translate-y-3 rounded-sm border border-gold/50"
            />
            <picture>
              <source srcSet={profile.photoWebp} type="image/webp" />
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="640"
                height="640"
                fetchPriority="high"
                className="relative aspect-square w-full rounded-sm border border-line object-cover shadow-[0_10px_30px_-12px_rgba(16,24,40,0.25)]"
              />
            </picture>
          </div>
          <figcaption className="mt-6 hidden border-l-2 border-gold/60 pl-4 text-[13px] leading-6 text-muted md:block">
            <span className="block font-medium text-ink-2">{profile.department}</span>
            {profile.institution}
            <span className="block">ESRLab &amp; CPSLab</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-12 border-t border-line pt-6 md:mt-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
          <h2 className="shrink-0 text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">Research interests</h2>
          <ul className="flex flex-wrap gap-2">
            {researchInterests.map((r) => (
              <li key={r}>
                <span className="inline-flex rounded-full border border-line bg-card px-3 py-1 font-serif text-[14.5px] text-ink-2">
                  {r}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */
function News() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {news.map((n) => (
        <li key={n.date + n.text} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)]">
          <span className="pt-px text-[13px] font-medium text-muted tabular-nums">{n.date}</span>
          <span className="text-[15.5px] leading-7 text-ink-2">
            {n.highlight ? (
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-gold align-middle" aria-hidden="true" />
            ) : null}
            {n.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ children }) {
  return <ol className="relative space-y-10 border-l border-line pl-7 sm:pl-8">{children}</ol>;
}

function TimelineItem({ period, children }) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute top-2 -left-[33px] h-2.5 w-2.5 rounded-full border-2 border-paper bg-gold ring-1 ring-gold/40 sm:-left-[37px]"
      />
      <p className="text-[12.5px] font-semibold tracking-wide text-muted tabular-nums uppercase">{period}</p>
      {children}
    </li>
  );
}

function Education() {
  return (
    <Timeline>
      {education.map((e) => (
        <TimelineItem key={e.degree} period={e.period}>
          <h3 className="mt-1.5 font-serif text-[1.3rem] leading-snug font-semibold text-ink">{e.degree}</h3>
          <p className="mt-1 text-[15px] text-ink-2">
            <ExtLink href={e.schoolUrl}>{e.school}</ExtLink>
            <span className="text-muted"> · {e.location}</span>
          </p>
          <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-0.5 text-[14.5px] leading-6 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-y-2">
            <dt className="mt-2 text-[12.5px] text-muted sm:mt-0 sm:text-[14.5px]">GPA</dt>
            <dd className="text-ink-2 tabular-nums">{e.gpa}</dd>
            <dt className="mt-2 text-[12.5px] text-muted sm:mt-0 sm:text-[14.5px]">Thesis</dt>
            <dd className="font-serif text-[15.5px] text-ink-2 italic">{e.thesis}</dd>
            <dt className="mt-2 text-[12.5px] text-muted sm:mt-0 sm:text-[14.5px]">Supervisor</dt>
            <dd className="text-ink-2">
              <ExtLink href={e.supervisorUrl}>{e.supervisor}</ExtLink>
            </dd>
          </dl>
          {e.courses ? (
            <details className="group mt-3 text-[14px]">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-medium text-link select-none [&::-webkit-details-marker]:hidden">
                <span className="transition-transform group-open:rotate-90" aria-hidden="true">
                  ›
                </span>
                Selected coursework
              </summary>
              <p className="mt-2 leading-6 text-ink-2">{e.courses}</p>
            </details>
          ) : null}
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function Experience() {
  return (
    <Timeline>
      {experience.map((x) => (
        <TimelineItem key={x.lab} period={x.period}>
          <h3 className="mt-1.5 font-serif text-[1.3rem] leading-snug font-semibold text-ink">{x.role}</h3>
          <p className="mt-1 text-[15px] text-ink-2">
            <ExtLink href={x.labUrl}>{x.lab}</ExtLink>
            <span className="text-muted"> · {x.org}</span>
          </p>
          <ul className="mt-3 space-y-2 text-[15px] leading-7 text-ink-2">
            {x.bullets.map((b) => (
              <li key={b} className="relative pl-5">
                <span aria-hidden="true" className="absolute top-[0.8em] left-0 h-px w-2.5 bg-gold" />
                {b}
              </li>
            ))}
          </ul>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function Projects() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {projects.map((p) => {
        const ongoing = p.period.includes("Present");
        return (
          <article
            key={p.title}
            className="flex flex-col rounded-lg border border-line bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_8px_24px_-12px_rgba(16,24,40,0.18)]"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-[12px] font-semibold tracking-wide text-muted tabular-nums uppercase">{p.period}</p>
              {ongoing ? (
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">Ongoing</span>
              ) : null}
            </div>
            <h3 className="mt-2 font-serif text-[1.1rem] leading-snug font-semibold text-ink">{p.title}</h3>
            <p className="mt-2 flex-1 text-[14.5px] leading-6 text-ink-2">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tools.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Teaching() {
  return (
    <div className="space-y-9">
      <p className="text-[15px] leading-7 text-ink-2">
        All teaching took place at the Department of Computer Engineering, {profile.institution}.
      </p>
      {teaching.map((g) => (
        <div key={g.group}>
          <h3 className="mb-3 font-serif text-[1.15rem] font-semibold text-ink">{g.group}</h3>
          <ul className="divide-y divide-line border-y border-line">
            {g.items.map((it) => (
              <li
                key={it.course + it.instructor}
                className="grid gap-x-6 gap-y-0.5 py-3 text-[14.5px] sm:grid-cols-[minmax(0,1fr)_auto]"
              >
                <span>
                  <span className="font-medium text-ink">{it.course}</span>
                  <span className="text-muted"> — {it.instructor}</span>
                </span>
                <span className="text-[13.5px] text-muted tabular-nums sm:text-right">{it.terms}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Service() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {service.map((g) => (
        <div key={g.group}>
          <h3 className="mb-3 border-b border-line pb-2 font-serif text-[1.05rem] font-semibold text-ink">{g.group}</h3>
          <ul className="space-y-2 text-[14px] leading-6 text-ink-2">
            {g.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function HonorsAndSkills() {
  return (
    <div className="space-y-12">
      <div>
        <h3 className="mb-4 font-serif text-[1.15rem] font-semibold text-ink">Honors &amp; Awards</h3>
        <ul className="space-y-3">
          {honors.map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-7 text-ink-2">
              <Award className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-4 font-serif text-[1.15rem] font-semibold text-ink">Technical Skills</h3>
        <dl className="divide-y divide-line border-y border-line">
          {Object.entries(skills).map(([cat, list]) => (
            <div key={cat} className="grid gap-2 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
              <dt className="text-[13.5px] font-semibold text-ink">{cat}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {list.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </dd>
            </div>
          ))}
          <div className="grid gap-2 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-[13.5px] font-semibold text-ink">Languages</dt>
            <dd className="text-[14.5px] text-ink-2">{languages}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
function Footer() {
  const iconLink =
    "grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent";
  return (
    <footer className="border-t border-line bg-paper-2/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-[17px] font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 text-[13.5px] text-muted">
            {profile.department}, {profile.institution} ·{" "}
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              {profile.email}
            </a>
          </p>
          <p className="mt-3 text-[12.5px] text-muted">
            © {new Date().getFullYear()} {profile.name} · Last updated {profile.lastUpdated}
          </p>
        </div>
        <div className="no-print flex items-center gap-2">
          <a className={iconLink} href={`mailto:${profile.email}`} aria-label="Email">
            <Mail className="h-4 w-4" />
          </a>
          <a className={iconLink} href={profile.links.scholar} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar">
            <ScholarIcon />
          </a>
          <a className={iconLink} href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className={iconLink} href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a className={iconLink} href={profile.cv} target="_blank" rel="noopener noreferrer" aria-label="Curriculum Vitae (PDF)">
            <FileText className="h-4 w-4" />
          </a>
          <a className={`${iconLink} ml-2`} href="#top" aria-label="Back to top">
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function App() {
  const [theme, toggleTheme] = useTheme();
  useReveal();

  return (
    <div id="top" className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" className="mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
        <Section id="news" index={1} title="News">
          <News />
        </Section>
        <Section id="publications" index={2} title="Publications">
          <Publications items={publications} me={profile.shortName} scholarUrl={profile.links.scholar} />
        </Section>
        <Section id="education" index={3} title="Education">
          <Education />
        </Section>
        <Section id="experience" index={4} title="Research Experience">
          <Experience />
        </Section>
        <Section id="projects" index={5} title="Projects">
          <Projects />
        </Section>
        <Section id="teaching" index={6} title="Teaching">
          <Teaching />
        </Section>
        <Section id="service" index={7} title="Professional Service">
          <Service />
        </Section>
        <Section id="honors" index={8} title="Honors & Skills">
          <HonorsAndSkills />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
