type Props = {
  paragraphs: readonly string[];
  skills: readonly string[];
};

export function About({ paragraphs, skills }: Props) {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[var(--border)] px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
          About
        </h2>
        <div className="mt-6 space-y-4 text-pretty leading-relaxed text-[var(--text-muted)]">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {skills.map((s) => (
            <li
              key={s}
              className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-sm text-[var(--text)]"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
