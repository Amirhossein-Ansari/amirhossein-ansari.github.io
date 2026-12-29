// Small illustrations of a schedule, redundant paths and a thermal trace.
export default function ResearchMark({ kind }) {
  return (
    <svg aria-hidden="true" width="48" height="32" viewBox="0 0 48 32" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {kind === "schedule" && <>
        <path d="M2 3v26h43M6 6h12v5H6zM20 15h12v5H20zM34 6h9v5h-9z" />
        <path stroke="var(--gold-text)" d="M37 14v12M34 23l3 3 3-3M8 16h7v4H8z"/>
      </>}
      {kind === "recovery" && <>
        <path d="M8 16h4l6-10h11l6 10h5M12 16l6 10h11l6-10"/>
        <circle cx="5" cy="16" r="3" /><circle cx="43" cy="16" r="3"/>
        <path stroke="var(--gold-text)" d="m19 15 3 3 7-7"/>
      </>}
      {kind === "thermal" && <>
        <path d="M2 3v26h43M6 24c6 0 6-14 11-14s4 10 10 10 8-14 16-14" />
        <path stroke="var(--gold-text)" strokeDasharray="3 4" d="M6 12h38"/>
      </>}
    </svg>
  );
}
