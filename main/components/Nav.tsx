"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function useIndiaTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const t = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(now);
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function Nav() {
  const time = useIndiaTime();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-rule)] bg-[var(--color-paper)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3.5 sm:px-6 sm:py-4 md:grid md:grid-cols-3">
        <Link
          href="/"
          onClick={close}
          className="flex min-w-0 items-center gap-2.5 text-sm sm:gap-3"
        >
          <span className="pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
          <span className="truncate font-medium">Krishna Shewaramani</span>
          <span className="hidden text-[var(--color-dim)] sm:inline">—</span>
          <span className="hidden text-[var(--color-muted)] sm:inline">
            Developer
          </span>
        </Link>

        <nav className="hidden justify-center gap-7 text-sm md:flex">
          <Link
            href="#work"
            className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
          >
            Work
          </Link>
          <Link
            href="#about"
            className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
          >
            Contact
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 text-xs sm:gap-4 md:justify-end">
          <span className="number hidden text-[var(--color-muted)] md:inline">
            IN {time || "—"}
          </span>
          <a
            href="mailto:krishna@houseoflocus.com"
            className="hidden items-center gap-2 rounded-full border border-[var(--color-rule-strong)] px-3.5 py-1.5 text-xs transition-all hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] sm:inline-flex"
          >
            Email
            <span aria-hidden>↗</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-rule-strong)] transition-colors hover:border-[var(--color-ink)] md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-px w-4 bg-[var(--color-ink)] transition-transform duration-200 ${
                  open ? "top-1.5 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-4 bg-[var(--color-ink)] transition-transform duration-200 ${
                  open ? "top-1.5 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-[var(--color-rule)] bg-[var(--color-paper)]/95 backdrop-blur-md transition-[max-height,border-color] duration-300 ease-out md:hidden ${
          open ? "max-h-96 border-t" : "max-h-0 border-t-0"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2 text-base sm:px-6">
          <Link
            href="#work"
            onClick={close}
            className="border-b border-[var(--color-rule)] py-4 text-[var(--color-ink)] transition-colors"
          >
            Work
          </Link>
          <Link
            href="#about"
            onClick={close}
            className="border-b border-[var(--color-rule)] py-4 text-[var(--color-ink)] transition-colors"
          >
            About
          </Link>
          <Link
            href="#contact"
            onClick={close}
            className="border-b border-[var(--color-rule)] py-4 text-[var(--color-ink)] transition-colors"
          >
            Contact
          </Link>
          <div className="flex items-center justify-between py-4 text-xs text-[var(--color-muted)]">
            <span className="number">IN {time || "—"}</span>
            <a
              href="mailto:krishna@houseoflocus.com"
              onClick={close}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule-strong)] px-3.5 py-1.5 text-xs text-[var(--color-ink)]"
            >
              Email
              <span aria-hidden>↗</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
