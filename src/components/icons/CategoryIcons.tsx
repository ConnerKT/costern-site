export function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const key = category.toLowerCase();

  if (key === "gaming") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
        <path d="M6 10h4M8 8v4M15 11h.01M17.5 9.5h.01" strokeLinecap="round" />
        <path
          d="M7 6h10a4 4 0 0 1 4 4l1 5a2.5 2.5 0 0 1-4.3 1.75L16 15H8l-1.7 1.75A2.5 2.5 0 0 1 2 15l1-5a4 4 0 0 1 4-4Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === "coding") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
        <path d="M9 8 4 12l5 4M15 8l5 4-5 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key === "browsing") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.5 2.4 3.8 5.3 3.8 8.5s-1.3 6.1-3.8 8.5c-2.5-2.4-3.8-5.3-3.8-8.5S9.5 5.9 12 3.5Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 16v.01M12 13a2 2 0 1 0-2-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
