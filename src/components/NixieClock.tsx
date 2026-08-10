"use client";

import { useEffect, useState } from "react";

function Tube({ children }: { children: string }) {
  return (
    <span
      className="inline-flex h-12 w-8 items-center justify-center rounded border border-accent-dim bg-background-raised text-xl font-bold text-accent sm:h-14 sm:w-10 sm:text-2xl"
      style={{ textShadow: "0 0 8px var(--accent), 0 0 2px var(--accent)" }}
    >
      {children}
    </span>
  );
}

export default function NixieClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    return <div className="h-12 sm:h-14" />;
  }

  const digits = [
    ...now.getHours().toString().padStart(2, "0"),
    ...now.getMinutes().toString().padStart(2, "0"),
    ...now.getSeconds().toString().padStart(2, "0"),
  ];

  return (
    <div className="flex items-center gap-1.5">
      {digits.map((d, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <Tube>{d}</Tube>
          {(i === 1 || i === 3) && <span className="text-lg text-accent/50">:</span>}
        </span>
      ))}
    </div>
  );
}
