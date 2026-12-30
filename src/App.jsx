import { useEffect, useRef, useState } from "react";
import {
  ArrowUp, Award, BookOpenText, Cpu, FileText, FlaskConical, GraduationCap,
  Handshake, Mail, Menu, Moon, Orbit, Presentation, Sun, X,
} from "lucide-react";

import {
  bio,
  education,
  experience,
  honors,
  languages,
  profile,
  publications,
  researchThemes,
  service,
  site,
  skills,
  teaching,
} from "./data/content.js";
import { useScrollSpy, useTheme } from "./hooks.js";
import { ActionLink, ExtLink, Section } from "./components/ui.jsx";
import { GitHubIcon, LinkedInIcon, ScholarIcon } from "./components/BrandIcons.jsx";
import ResearchMark from "./components/ResearchMark.jsx";
import Publications from "./components/Publications.jsx";

const NAV = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "teaching", label: "Teaching" },
];
const NAV_IDS = NAV.map((n) => n.id);

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
function Header({ theme, onToggleTheme }) {
  const active = useScrollSpy(NAV_IDS);
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} className="site-header">
      <div className="container-width header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            className="monogram"
          >
            AH
          </span>
          <span className="brand-name max-[360px]:sr-only">{profile.name}</span>
          <span className="sr-only">Back to top</span>
        </a>

        <nav aria-label="Sections" className="desktop-nav hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className="nav-link"
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className="nav-indicator"
                  />
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a
                href={profile.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="control outline-control header-cv"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" /> CV
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            onClick={onToggleTheme}
            className="icon-control"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="icon-control lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            ref={trigger}
            aria-controls={open ? "mobile-nav" : undefined}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Sections" className="mobile-nav lg:hidden">
          <ul className="container-width mobile-grid">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="nav-link"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} onClick={() => setOpen(false)} target="_blank" rel="noopener noreferrer" className="nav-link text-link">
                Curriculum Vitae (PDF)
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */
function Profile() {
  return (
    <section id="about" aria-labelledby="name" className="profile scroll-mt-20">
      <div className="identity">
        <p className="role">
          <Orbit aria-hidden="true" size={19} strokeWidth={1.7} />
          {profile.role}
        </p>
        <h1 id="name" className="font-serif font-semibold tracking-tight">{profile.name}</h1>
      </div>
      <picture className="portrait">
        <source srcSet={profile.photoWebp} type="image/webp" />
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="640" height="640" fetchPriority="high" />
      </picture>
      <div className="intro">
        <div className="biography">
          {bio.map((para) => <p key={para}>{para}</p>)}
        </div>
        <div className="academic-links no-print">
          <ActionLink href={profile.cv} primary icon={<FileText />} label="CV (PDF)" />
          <ActionLink href={`mailto:${profile.email}`} external={false} icon={<Mail />} label="Email" />
          <ActionLink href={profile.links.scholar} icon={<ScholarIcon />} label="Google Scholar" />
          <ActionLink href={profile.links.linkedin} icon={<LinkedInIcon />} label="LinkedIn" />
          <ActionLink href={profile.links.github} icon={<GitHubIcon />} label="GitHub" />
        </div>
        <p className="hidden print:block">{profile.email}</p>
      </div>
    </section>
  );
}

function ResearchThemes() {
  return (
    <section id="research" className="themes scroll-mt-20" aria-labelledby="research-title">
      <h2 id="research-title" className="sr-only">Research interests</h2>
      <ul>
        {researchThemes.map((theme) => (
          <li key={theme.icon}>
            <ResearchMark kind={theme.icon} />
            <h3 className="font-serif font-semibold">{theme.title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Timeline({ children }) {
  return <ol className="timeline">{children}</ol>;
}

function TimelineItem({ period, children }) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="timeline-dot"
      />
      <p className="period">{period}</p>
      {children}
    </li>
  );
}

function Meta({ label, children }) {
  return (
    <div className="record meta-row">
      <dt className="text-muted">{label}</dt>
      <dd className="text-ink-2">{children}</dd>
    </div>
  );
}

function Education() {
  return (
    <Timeline>
      {education.map((e) => (
        <TimelineItem key={e.degree} period={e.period}>
          <h3 className="item-title">{e.degree}</h3>
          <p className="mt-1">
            <ExtLink href={e.schoolUrl}>{e.school}</ExtLink>
          </p>
          <dl className="meta-list">
            <Meta label="CGPA">
              <span className="tabular-nums">{e.gpa}</span>
            </Meta>
            <Meta label="Supervisor">
              <ExtLink href={e.supervisorUrl}>{e.supervisor}</ExtLink>
            </Meta>
            <Meta label={e.thesisLabel}>{e.thesis}</Meta>
          </dl>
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
          <h3 className="item-title">
            <ExtLink href={x.labUrl} className="hover:text-link hover:underline decoration-link/40 underline-offset-4">
              {x.lab}
            </ExtLink>
          </h3>
          <p className="mt-1 text-ink-2">
            {x.role}, {x.org}
            {x.supervisor ? (
              <>
                <span className="text-muted"> · Supervisor: </span>
                <ExtLink href={x.supervisorUrl}>{x.supervisor}</ExtLink>
              </>
            ) : null}
          </p>
          <p className="mt-3 text-ink-2">{x.bullets.join(" ")}</p>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function Teaching() {
  return (
    <div className="space-y-8">
      <p className="font-medium text-ink">
        {profile.institution} <span className="font-normal text-muted">— {profile.department}</span>
      </p>
      {teaching.map((g) => (
        <div key={g.group}>
          <h3 className="item-title mb-3">{g.group}</h3>
          <ul className="divide-y divide-line border-y border-line">
            {g.items.map((it) => (
              <li key={it.course + it.instructor} className="record course">
                <span>
                  <span className="text-ink">{it.course}</span>
                  <span className="text-muted"> — {it.instructor}</span>
                </span>
                <span className="course-terms">{it.terms}</span>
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
    <dl className="divide-y divide-line border-y border-line">
      {service.map((g) => (
        <div key={g.group} className="record service-row">
          <dt className="record-title">{g.group}</dt>
          <dd>
            <ul className="space-y-2 text-ink-2">
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Honors() {
  return (
    <ul className="space-y-4 text-ink-2">
      {honors.map((h) => (
        <li key={h} className="relative pl-5">
          <span aria-hidden="true" className="honor-dot" />
          {h}
        </li>
      ))}
    </ul>
  );
}

function Skills() {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {[...skills, ["Languages", languages]].map(([cat, list]) => (
        <div key={cat} className="record skill-row">
          <dt className="font-medium text-ink">{cat}</dt>
          <dd className="text-ink-2">{list}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
function Footer() {
  const iconLink =
    "icon-control";
  return (
    <footer className="border-t border-line">
      <div className="container-width footer-row">
        <p>
          <a className="prose-link" href={`mailto:${profile.email}`}>{profile.email}</a><br />
          © {site.lastUpdatedISO.slice(0, 4)} {profile.name} · Last updated {new Date(site.lastUpdatedISO).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}
        </p>
        <div className="no-print -ml-2 flex items-center gap-1 md:ml-0">
          <a className={iconLink} href={profile.links.scholar} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar">
            <ScholarIcon />
          </a>
          <a className={iconLink} href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className={iconLink} href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a className={iconLink} href="#top" aria-label="Back to top">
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

  return (
    <div id="top" className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" className="container-width">
        <Profile />
        <ResearchThemes />
        <Section id="publications" icon={BookOpenText} title="Publications">
          <Publications items={publications} me={profile.shortName} />
        </Section>
        <Section id="education" icon={GraduationCap} title="Education">
          <Education />
        </Section>
        <Section id="experience" icon={FlaskConical} title="Research Experience">
          <Experience />
        </Section>
        <Section id="teaching" icon={Presentation} title="Teaching Experience">
          <Teaching />
        </Section>
        <Section id="service" icon={Handshake} title="Academic Service">
          <Service />
        </Section>
        <Section id="honors" icon={Award} title="Honors & Awards">
          <Honors />
        </Section>
        <Section id="skills" icon={Cpu} title="Technical Skills">
          <Skills />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
