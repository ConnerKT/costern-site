"use client";

import { useEffect, useMemo, useState } from "react";
import type { ActivityMetric, ActivitySnapshot } from "@/lib/activitySource";
import { formatCompact } from "@/lib/format";
import OfflineFlatline from "./OfflineFlatline";
import Section from "./Section";

const METRIC_LABELS: Record<ActivityMetric, string> = {
  leftClicks: "Left Clicks",
  rightClicks: "Right Clicks",
  middleClicks: "Middle Clicks",
  keypresses: "Keypresses",
  mouseFeet: "Mouse Movement",
};

const METRICS = Object.keys(METRIC_LABELS) as ActivityMetric[];
const HOUR_LABELS = ["00:00", "06:00", "12:00", "18:00"];

function AreaChart({ points }: { points: { hour: number; value: number }[] }) {
  const width = 600;
  const height = 120;
  const max = Math.max(...points.map((p) => p.value), 1);

  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * width;
    const y = height - (p.value / max) * height;
    return `${x},${y}`;
  });

  const linePath = `M${coords.join(" L")}`;
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-28 w-full" preserveAspectRatio="none">
      <path d={areaPath} fill="var(--accent)" opacity={0.12} />
      <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function Activity() {
  const [data, setData] = useState<ActivitySnapshot | null>(null);
  const [metric, setMetric] = useState<ActivityMetric>("leftClicks");

  useEffect(() => {
    fetch("/api/activity")
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  const maxWeekly = useMemo(() => {
    if (!data) return 1;
    return Math.max(...data.weekly[metric].map((d) => d.value), 1);
  }, [data, metric]);

  return (
    <Section title="my activity">
      {!data ? (
        <p className="text-sm text-muted">loading...</p>
      ) : !data.connected ? (
        <OfflineFlatline label="no activity data — waiting on costerns-systems-api" />
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {METRICS.map((m) => (
              <button
                key={m}
                onClick={() => setMetric(m)}
                className={`rounded border px-3 py-2.5 text-left transition-colors ${
                  metric === m
                    ? "border-accent bg-accent-dim/40"
                    : "border-border hover:border-accent-dim"
                }`}
              >
                <div className="text-[10px] uppercase tracking-wide text-muted">
                  {METRIC_LABELS[m]}
                </div>
                <div className="mt-1 text-lg font-semibold text-foreground">
                  {formatCompact(data.totals[m])}
                  {m === "mouseFeet" && <span className="text-xs text-muted"> ft</span>}
                </div>
              </button>
            ))}
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-muted">past 24 hours</p>
            <div className="mt-3">
              <AreaChart points={data.hourly[metric]} />
              <div className="mt-1 flex justify-between text-[10px] text-muted">
                {HOUR_LABELS.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-muted">avg daily activity</p>
            <div className="mt-3 flex h-28 items-end gap-2 sm:gap-3">
              {data.weekly[metric].map((d) => (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-20 w-full items-end">
                    <div
                      className="w-full rounded-t bg-accent-dim transition-all hover:bg-accent"
                      style={{ height: `${(d.value / maxWeekly) * 100}%` }}
                      title={`${d.value}`}
                    />
                  </div>
                  <span className="text-[10px] text-muted">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
