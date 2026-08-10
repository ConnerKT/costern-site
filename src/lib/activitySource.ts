// Both /api/now-playing and /api/activity go through here. Once
// costerns-systems-api exists, set COSTERN_API_URL (and COSTERN_API_KEY) and
// these start proxying real data instead of returning an empty/disconnected
// state — nothing downstream (route handlers, client components) has to
// change. Until then everything reports connected: false and empty data —
// no fabricated numbers, so the site never pretends to have data it doesn't.

export type ActivityMetric =
  | "leftClicks"
  | "rightClicks"
  | "middleClicks"
  | "keypresses"
  | "mouseFeet";

export interface ActivityCategory {
  category: string;
  percent: number;
  hours: number;
  // image URL supplied by costerns-systems-api (e.g. game cover art,
  // fetched from whatever image source it's tied to) — falls back to a
  // generic icon if absent.
  image?: string;
  breakdown?: { label: string; hours: number }[];
}

export interface ActivitySnapshot {
  connected: boolean;
  totals: Record<ActivityMetric, number>;
  hourly: Record<ActivityMetric, { hour: number; value: number }[]>;
  weekly: Record<ActivityMetric, { day: string; value: number }[]>;
  categories: ActivityCategory[];
}

export interface NowPlaying {
  connected: boolean;
  active: boolean;
  kind?: "game" | "music" | "coding";
  title?: string;
  detail?: string;
  since?: string;
}

const API_BASE = process.env.COSTERN_API_URL;

async function proxyOrNull<T>(endpoint: string): Promise<T | null> {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { Authorization: `Bearer ${process.env.COSTERN_API_KEY ?? ""}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

const METRICS: ActivityMetric[] = [
  "leftClicks",
  "rightClicks",
  "middleClicks",
  "keypresses",
  "mouseFeet",
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function emptyActivitySnapshot(): ActivitySnapshot {
  const zeroTotals = Object.fromEntries(METRICS.map((m) => [m, 0])) as Record<
    ActivityMetric,
    number
  >;
  const zeroHourly = Object.fromEntries(
    METRICS.map((m) => [m, Array.from({ length: 24 }, (_, hour) => ({ hour, value: 0 }))])
  ) as ActivitySnapshot["hourly"];
  const zeroWeekly = Object.fromEntries(
    METRICS.map((m) => [m, DAYS.map((day) => ({ day, value: 0 }))])
  ) as ActivitySnapshot["weekly"];

  return {
    connected: false,
    totals: zeroTotals,
    hourly: zeroHourly,
    weekly: zeroWeekly,
    categories: [],
  };
}

function emptyNowPlaying(): NowPlaying {
  return { connected: false, active: false };
}

export async function getActivitySnapshot(): Promise<ActivitySnapshot> {
  const proxied = await proxyOrNull<Omit<ActivitySnapshot, "connected">>("/activity");
  if (proxied) return { connected: true, ...proxied };
  return emptyActivitySnapshot();
}

export async function getNowPlaying(): Promise<NowPlaying> {
  const proxied = await proxyOrNull<Omit<NowPlaying, "connected">>("/now-playing");
  if (proxied) return { connected: true, ...proxied };
  return emptyNowPlaying();
}
