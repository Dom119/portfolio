type Props = {
  name: string;
  github: string;
  linkedin: string;
};

export function Footer({ name, github, linkedin }: Props) {
  return (
    <footer className="border-t border-[var(--border)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-[var(--text-muted)]">
          © {new Date().getFullYear()} {name}
        </p>
        <div className="flex gap-6 text-sm">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] transition hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
