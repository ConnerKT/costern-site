import { articles } from "@/data/site";
import AsciiCat from "./AsciiCat";
import NixieClock from "./NixieClock";
import Section from "./Section";

export default function Articles() {
  return (
    <Section title="articles">
      {articles.length === 0 ? (
        <div className="py-4 text-center">
          <AsciiCat />
          <div className="mt-6 flex justify-center">
            <NixieClock />
          </div>
          <p className="mt-5 text-sm text-muted">no articles yet...</p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {articles.map((a) => (
            <a
              key={a.title}
              href={a.url}
              className="block py-4 first:pt-0 last:pb-0 hover:text-accent transition-colors"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold">{a.title}</h3>
                <span className="shrink-0 text-xs text-muted">{a.date}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{a.summary}</p>
            </a>
          ))}
        </div>
      )}
    </Section>
  );
}
