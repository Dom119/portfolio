"use client";

import { useEffect, useState } from "react";

type Props = {
  email: string;
};

export function ContactForm({ email }: Props) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(t);
  }, [sent]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
          Contact
        </h2>
        <form
          onSubmit={handleSubmit}
          className="mt-10 max-w-lg space-y-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[var(--text)]">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] px-3 py-2 text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[var(--text)]">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] px-3 py-2 text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[var(--text)]">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-1.5 w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] px-3 py-2 text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-deep)] transition hover:brightness-110 sm:w-auto"
          >
            Send via email
          </button>
          {sent && (
            <p className="text-sm text-[var(--accent)]" role="status">
              Message sent! I&apos;ll get back to you soon.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
