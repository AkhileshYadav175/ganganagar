/** Text logo. Swap for the real logo file once it's available. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-full bg-saffron text-white shadow-sm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="size-[18px]" aria-hidden>
          <path d="M3 17h2m14 0h2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM5 17V11l2-5h10l2 5v6M5 11h14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block text-[15px] font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          Ganganagar
        </span>
        <span
          className={`block text-[12px] font-medium ${light ? "text-white/75" : "text-ink/60"}`}
        >
          Tour &amp; Travels
        </span>
      </span>
    </span>
  );
}
