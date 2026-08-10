import { projects, ProjectStatus } from "@/data/site";
import Section from "./Section";

const statusStyles: Record<ProjectStatus, string> = {
  ONLINE: "text-accent border-accent-dim bg-accent-dim/40",
  "IN DEV": "text-amber border-amber/30 bg-amber/10",
  ABANDONED: "text-red border-red/30 bg-red/10",
};

export default function Projects() {
  return (
    <Section title="projects">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded border border-border p-4 transition-colors hover:border-accent-dim hover:bg-accent-dim/10"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                {p.name}
              </h3>
              <span
                className={`shrink-0 rounded border px-2 py-0.5 text-[10px] font-medium tracking-wider ${statusStyles[p.status]}`}
              >
                {p.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted">{p.description}</p>
            <p className="mt-3 text-xs text-muted/70">{p.date}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
