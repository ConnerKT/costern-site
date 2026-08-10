export default function OfflineFlatline({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-3">
      <svg
        viewBox="0 0 200 34"
        className="h-8 w-full max-w-xs text-accent/70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 17 H200" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
        <path
          d="M0 17 H72 L82 4 L92 30 L102 17 H200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="flatline-path"
        />
      </svg>
      <p className="animate-pulse text-xs uppercase tracking-[0.25em] text-muted">{label}</p>
    </div>
  );
}
