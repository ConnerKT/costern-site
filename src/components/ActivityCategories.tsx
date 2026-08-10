"use client";

import { useEffect, useState } from "react";
import type { ActivityCategory, ActivitySnapshot } from "@/lib/activitySource";
import { CategoryIcon } from "./icons/CategoryIcons";
import OfflineFlatline from "./OfflineFlatline";
import Section from "./Section";

function CategoryImage({ category }: { category: ActivityCategory }) {
  const [failed, setFailed] = useState(!category.image);

  if (failed) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded border border-border bg-background-raised">
        <CategoryIcon category={category.category} className="h-10 w-10 text-accent/60" />
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={category.image}
      alt={category.category}
      className="aspect-video w-full rounded border border-border object-cover"
      onError={() => setFailed(true)}
    />
  );
}

export default function ActivityCategories() {
  const [data, setData] = useState<ActivitySnapshot | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/activity")
      .then((res) => res.json())
      .then((json: ActivitySnapshot) => {
        setData(json);
        setSelected((prev) => prev ?? json.categories[0]?.category ?? null);
      })
      .catch(() => setData(null));
  }, []);

  const active = data?.categories.find((c) => c.category === selected) ?? null;
  const maxBreakdown = active?.breakdown
    ? Math.max(...active.breakdown.map((b) => b.hours))
    : 1;

  return (
    <Section title="what it's actually doing">
      {!data ? (
        <p className="text-sm text-muted">loading...</p>
      ) : data.categories.length === 0 ? (
        <OfflineFlatline label="no categories tracked — waiting on costerns-systems-api" />
      ) : (
        <div>
          <div className="flex flex-wrap gap-2">
            {data.categories.map((c) => (
              <button
                key={c.category}
                onClick={() => setSelected(c.category)}
                className={`flex items-center gap-2 rounded border px-3 py-2 text-sm transition-colors ${
                  selected === c.category
                    ? "border-accent bg-accent-dim/40 text-foreground"
                    : "border-border text-muted hover:border-accent-dim"
                }`}
              >
                <CategoryIcon category={c.category} className="h-4 w-4 shrink-0" />
                {c.category}
                <span className="text-xs opacity-70">{c.percent}%</span>
              </button>
            ))}
          </div>

          {active && (
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,220px)_1fr]">
              <CategoryImage category={active} />

              <div>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold text-foreground">{active.category}</h3>
                  <span className="text-sm text-muted">
                    {active.hours.toLocaleString()}h &middot; {active.percent}%
                  </span>
                </div>

                {active.breakdown ? (
                  <div className="mt-4 space-y-2.5">
                    {active.breakdown.map((b) => (
                      <div key={b.label}>
                        <div className="flex items-baseline justify-between text-sm">
                          <span className="text-foreground/90">{b.label}</span>
                          <span className="text-muted">{b.hours}h</span>
                        </div>
                        <div className="mt-1 h-2 w-full rounded-full bg-border">
                          <div
                            className="h-2 rounded-full bg-accent"
                            style={{ width: `${(b.hours / maxBreakdown) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-muted">no further breakdown tracked yet</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
