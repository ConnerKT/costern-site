import { ReactNode } from "react";

export default function Section({
  title,
  right,
  children,
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between border-b border-border pb-2">
        <h2 className="text-xs font-medium uppercase tracking-widest text-accent">{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}
