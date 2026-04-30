"use client";

import { useState } from "react";

type Project = {
  title: string;
  description: string;
  tech: string;
  href: string;
  highlights?: readonly string[];
  images?: readonly string[];
};

function labelFromPath(path: string): { role: "Customer" | "Admin"; caption: string } {
  const stem = path.split("/").pop()?.replace(/\.png$/, "") ?? "";
  const parts = stem.split("-");
  const role = parts[0] === "admin" ? "Admin" : "Customer";
  const caption = parts
    .slice(1)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return { role, caption };
}

// Each slide occupies 84% of the container width with 1% margin on each side.
// Total slot per slide = 86%. The offset to centre slide 0 = (100% - 84%) / 2 - 1% = 7%.
// Formula to centre slide i: translateX(calc(7% - i * 86%))
const SLIDE_WIDTH = 84;   // % of container
const SLIDE_MARGIN = 1;   // % each side
const SLOT = SLIDE_WIDTH + SLIDE_MARGIN * 2; // 86%
const CENTER_OFFSET = (100 - SLIDE_WIDTH) / 2 - SLIDE_MARGIN; // 7%

function Carousel({ images }: { images: readonly string[] }) {
  const n = images.length;
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + n) % n);
  const next = () => setIdx((i) => (i + 1) % n);

  const { role, caption } = labelFromPath(images[idx]);
  const translateX = `calc(${CENTER_OFFSET}% - ${idx} * ${SLOT}%)`;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)]">

      {/* Sliding track */}
      <div className="relative overflow-hidden bg-[var(--bg-elevated)]">
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(${translateX})` }}
        >
          {images.map((src, i) => {
            const isActive = i === idx;
            const isPrev = i === (idx - 1 + n) % n;
            const isNext = i === (idx + 1) % n;
            return (
              <div
                key={src}
                onClick={isPrev ? prev : isNext ? next : undefined}
                className={`shrink-0 transition-all duration-300 ${
                  isActive ? "opacity-100" : "cursor-pointer opacity-30"
                }`}
                style={{ width: `${SLIDE_WIDTH}%`, margin: `0 ${SLIDE_MARGIN}%` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={labelFromPath(src).caption}
                  className={`h-[26rem] w-full sm:h-[36rem] ${
                    src.includes("landing")
                      ? "object-cover object-top"
                      : "object-contain object-center"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Nav buttons */}
        <button
          onClick={prev}
          aria-label="Previous screenshot"
          className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={next}
          aria-label="Next screenshot"
          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide ${
                role === "Admin"
                  ? "bg-violet-500/15 text-violet-400 ring-1 ring-violet-500/30"
                  : "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30"
              }`}
            >
              {role}
            </span>
            <span className="text-sm font-medium text-[var(--text)]">{caption}</span>
          </div>
          <span className="shrink-0 text-xs tabular-nums text-[var(--text-muted)]">
            {idx + 1} / {n}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Go to screenshot ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx
                  ? "w-5 bg-[var(--accent)]"
                  : "w-1.5 bg-[var(--border)] hover:bg-[var(--text-muted)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects({ items }: { items: readonly Project[] }) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-[var(--border)] px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
          Personal Projects & demos
        </h2>
        <div className="mt-10 space-y-16">
          {items.map((p) => (
            <div key={p.title} className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-semibold text-[var(--text)]">
                  {p.title}
                </h3>
                <p className="max-w-2xl leading-relaxed text-[var(--text-muted)]">
                  {p.description}
                </p>
                <p className="text-sm text-[var(--accent)]">{p.tech}</p>
                {p.href?.trim() && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex w-fit items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-deep)] transition hover:brightness-110"
                  >
                    Open demo →
                  </a>
                )}
              </div>
              {p.images && p.images.length > 0 && (
                <Carousel images={p.images} />
              )}
              {p.highlights && p.highlights.length > 0 && (
                <ul className="space-y-2.5 border-t border-[var(--border)] pt-6">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
