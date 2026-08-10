export type ProjectStatus = "ONLINE" | "IN DEV" | "ABANDONED";

export const profile = {
  name: "Costern",
  tagline: "software engineer who spends too many hours in-game",
  bio: `building things during the day, grinding ranked at night.
this site tracks both.`,
};

export const projects: {
  name: string;
  status: ProjectStatus;
  url: string;
  description: string;
  date: string;
}[] = [
  {
    name: "Onyx Studios",
    status: "ONLINE",
    url: "#",
    description: "freelancing business",
    date: "launched Jul 31 2026",
  },
  {
    name: "Project Dungeon",
    status: "IN DEV",
    url: "#",
    description: "3D dungeon diving game",
    date: "in progress since Apr 22 2026",
  },
  {
    name: "Oasis",
    status: "ABANDONED",
    url: "#",
    description:
      "manga, manhwa, and anime tracking site with easy-to-make template sites",
    date: "abandoned Jun 2 2025",
  },
];

export const articles: {
  title: string;
  date: string;
  summary: string;
  url: string;
}[] = [];
