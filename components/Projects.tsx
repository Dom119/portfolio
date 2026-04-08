type Project = {
  title: string;
  description: string;
  tech: string;
  href: string;
};

export function Projects({ items }: { items: readonly Project[] }) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-[var(--border)] px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
          Projects & demos
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-[var(--text-muted)]">
          Add links when your demos are ready—each card reads from{" "}
          <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-sm text-[var(--accent)]">
            lib/content.ts
          </code>
          .
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => {
            const ready = Boolean(p.href?.trim());
            return (
              <li
                key={p.title}
                className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 transition hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--border))]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-[var(--text)]">{p.title}</h3>
                  {!ready && (
                    <span className="shrink-0 rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-xs text-[var(--text-muted)]">
                      Soon
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {p.description}
                </p>
                <p className="mt-4 text-xs text-[var(--accent)]">{p.tech}</p>
                {ready ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    Open demo
                  </a>
                ) : (
                  <span className="mt-4 text-sm text-[var(--text-muted)]">
                    Demo link — add in content
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
