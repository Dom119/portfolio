import Link from "next/link";

type Props = {
  name: string;
  role: string;
  tagline: string;
  location: string;
};

export function Hero({ name, role, tagline, location }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, var(--accent-glow), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-4xl">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
          {location}
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
          {name}
        </h1>
        <p className="mt-2 text-xl text-[var(--text-muted)] sm:text-2xl">{role}</p>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[var(--text-muted)]">
          {tagline}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="#projects"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-deep)] transition hover:brightness-110"
          >
            View projects
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
