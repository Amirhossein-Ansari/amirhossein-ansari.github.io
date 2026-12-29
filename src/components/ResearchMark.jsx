export default function ResearchMark({ kind }) {
  return (
    <svg aria-hidden="true" width="44" height="36" viewBox="-1 -2 44 36" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {kind === "architecture" && (
        <>
          <rect x="3" y="2" width="36" height="28" rx="3"/>
          <path d="M3 21h36M11 21v4h20v-4M21 25v5"/>
          <g stroke="var(--gold-text)">
            <rect x="8" y="7" width="10" height="9" rx="1"/>
            <rect x="24" y="7" width="10" height="9" rx="1"/>
            <path d="M18 11.5h6M13 16v5m16-5v5"/>
          </g>
        </>
      )}
      {kind === "embedded-ml" && (
        <>
          <rect x="7" y="5" width="29" height="22" rx="3" />
          <path d="M14 1v4m7-4v4m7-4v4M14 27v4m7-4v4m7-4v4M3 10h4m-4 6h4m-4 6h4M36 10h4m-4 6h4m-4 6h4" />
          <g stroke="var(--gold-text)">
            <path d="m16 12 4 3m-4 5 4-3m4-2 4-3m-4 5 4 3"/>
            <circle cx="14" cy="11" r="2"/><circle cx="14" cy="21" r="2"/>
            <circle cx="22" cy="16" r="2.3"/>
            <circle cx="30" cy="11" r="2"/><circle cx="30" cy="21" r="2"/>
          </g>
        </>
      )}
      {kind === "cps" && (
        <>
          <rect x="2" y="10" width="13" height="12" rx="2"/>
          <path d="M5 16h2l2-3 2 6 1-3M35 10l6 3.5v6L35 23l-6-3.5v-6ZM29 13.5l6 3.5 6-3.5M35 17v6"/>
          <path stroke="var(--gold-text)" d="M9 7Q22-4 35 7m-5 0h5V2M35 25Q22 36 9 25m5 0H9v5"/>
        </>
      )}
      {kind === "real-time" && (
        <>
          <circle cx="21" cy="16" r="15"/>
          <path d="M21 4v2m0 20v2M9 16h2m20 0h2"/>
          <path stroke="var(--gold-text)" d="M21 9v7l6 4"/>
          <circle cx="21" cy="16" r="1.5" fill="var(--gold-text)" stroke="none"/>
        </>
      )}
      {kind === "iot" && (
        <>
          <path d="M21 19v5m-4-7-8 5m16-5 8 5"/>
          <circle cx="21" cy="15" r="4"/>
          <rect x="2" y="22" width="8" height="7" rx="1.5"/>
          <rect x="17" y="24" width="8" height="7" rx="1.5"/>
          <rect x="32" y="22" width="8" height="7" rx="1.5"/>
          <path stroke="var(--gold-text)" d="M9 6Q21-4 33 6M13 9q8-7 16 0"/>
        </>
      )}
      {kind === "edge" && (
        <>
          <rect x="9" y="1" width="24" height="8" rx="2"/>
          <rect x="9" y="10" width="24" height="8" rx="2"/>
          <path d="M13 5h1m3 0h1m-5 9h1m3 0h1m7-9h4m-4 9h4"/>
          <path d="M21 18v5M5 26v-3h32v3M21 23v3"/>
          <g stroke="var(--gold-text)">
            <circle cx="5" cy="29" r="2.6"/><circle cx="21" cy="29" r="2.6"/>
            <circle cx="37" cy="29" r="2.6"/>
          </g>
        </>
      )}
      {kind === "fault-tolerance" && (
        <>
          <path d="M21 1c4 3 8 4 13 5v8c0 8-5 13-13 17C13 27 8 22 8 14V6c5-1 9-2 13-5Z"/>
          <path stroke="var(--gold-text)" strokeWidth="2.3" d="m15 15 4 4 8-9"/>
        </>
      )}
      {kind === "low-power" && (
        <>
          <path d="M17 6H5a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h8m11 0h10a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-6m9 6h3v8h-3"/>
          <path stroke="var(--gold-text)" d="M23 1 11 18h8l-3 13 13-18h-9Z"/>
        </>
      )}
    </svg>
  );
}
