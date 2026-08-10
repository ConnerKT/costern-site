"use client";

import { useEffect, useState } from "react";
import type { NowPlaying as NowPlayingData } from "@/lib/activitySource";
import Section from "./Section";

export default function NowPlaying() {
  const [data, setData] = useState<NowPlayingData | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/now-playing");
        const json: NowPlayingData = await res.json();
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) setData({ connected: false, active: false });
      }
    }

    load();
    const interval = setInterval(load, 30_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <Section title="now">
      <div className="flex items-center gap-3">
        <span className="relative flex h-2 w-2 shrink-0">
          {data?.active && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              data?.active ? "bg-accent" : "bg-muted"
            }`}
          />
        </span>

        {!data ? (
          <span className="text-sm text-muted">loading...</span>
        ) : !data.connected ? (
          <span className="text-sm text-muted">waiting on costerns-systems-api...</span>
        ) : !data.active ? (
          <span className="text-sm text-muted">not currently active</span>
        ) : (
          <div className="min-w-0">
            <span className="text-sm">
              <span className="text-foreground font-medium">{data.title}</span>
              <span className="text-muted"> — {data.detail}</span>
            </span>
          </div>
        )}

        {data?.since && data.active && (
          <span className="ml-auto shrink-0 text-xs text-muted">{data.since}</span>
        )}
      </div>
    </Section>
  );
}
