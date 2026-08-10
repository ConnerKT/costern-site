import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/site";
import { generatePortraitPlaceholder } from "@/lib/asciiArt";

function hasPfpImage(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public/pfp.jpg"));
}

export default function Hero() {
  const showImage = hasPfpImage();

  return (
    <section className="rounded-md border border-border bg-background-raised/40 p-5 sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        {showImage ? (
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-md border border-accent-dim sm:h-40 sm:w-40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pfp.jpg"
              alt={profile.name}
              className="h-full w-full object-cover grayscale contrast-125 brightness-90"
            />
            <div className="pointer-events-none absolute inset-0 mix-blend-color bg-accent" />
            <div className="pointer-events-none absolute inset-0 bg-background/20" />
          </div>
        ) : (
          <pre
            className="select-none text-center leading-[1.05] text-accent/80"
            style={{ fontSize: "7.5px" }}
            aria-hidden="true"
          >
            {generatePortraitPlaceholder()}
          </pre>
        )}

        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-accent">
            {profile.name}
            <span className="caret text-accent">_</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-foreground/90">{profile.tagline}</p>
          <p className="mt-3 max-w-lg whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-muted">
            {profile.bio}
          </p>
        </div>
      </div>
    </section>
  );
}
