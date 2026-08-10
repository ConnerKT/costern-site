"use client";

import { useEffect, useState } from "react";

function useLocalClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function useUptime() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function StatusMarquee() {
  const time = useLocalClock();
  const uptime = useUptime();
  const [linked, setLinked] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/now-playing")
      .then((res) => res.json())
      .then((d) => setLinked(Boolean(d.connected)))
      .catch(() => setLinked(false));
  }, []);

  const linkLabel = linked === null ? "checking" : linked ? "online" : "offline";

  const segment = `costern.sys  •  local ${time}  •  session uptime ${uptime}  •  api link: ${linkLabel}  •  `;
  const track = segment.repeat(6);

  return (
    <div
      className="relative overflow-hidden border-y border-border py-2.5"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="marquee-track flex w-max whitespace-nowrap text-[11px] tracking-wider text-muted">
        <span>{track}</span>
        <span aria-hidden="true">{track}</span>
      </div>
    </div>
  );
}
