// A neural network on a chip, a feedback loop, and connected devices.
export default function ResearchMark({ kind }) {
  return (
    <svg aria-hidden="true" width="48" height="32" viewBox="0 0 48 32" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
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
    </svg>
  );
}
