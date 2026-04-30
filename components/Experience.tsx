type HighlightGroup = {
  title: string;
  items: readonly string[];
};

type Item = {
  company: string;
  role: string;
  period: string;
  /** Optional one-line context above the bullets */
  intro?: string;
  groups: readonly HighlightGroup[];
};

export function Experience({ items }: { items: readonly Item[] }) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[var(--border)] px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
          Professional Experience
        </h2>
        <ul className="mt-10 space-y-12">
          {items.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="relative border-l-2 border-[var(--border)] pl-6"
            >
              <span
                className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-deep)]"
                aria-hidden
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-[var(--text)]">{job.role}</h3>
                <span className="text-sm text-[var(--accent)]">{job.period}</span>
              </div>
              <p className="mt-1 font-medium text-[var(--text-muted)]">{job.company}</p>
              {job.intro ? (
                <p className="mt-4 text-pretty leading-relaxed text-[var(--text-muted)]">
                  {job.intro}
                </p>
              ) : null}
              <div className="mt-6 space-y-6">
                {job.groups.map((group) => (
                  <div key={group.title}>
                    <h4 className="text-sm font-semibold tracking-wide text-[var(--text)]">
                      {group.title}
                    </h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-[var(--accent)]">
                      {group.items.map((line, i) => (
                        <li
                          key={`${group.title}-${i}`}
                          className="text-pretty pl-1 leading-relaxed text-[var(--text-muted)]"
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
