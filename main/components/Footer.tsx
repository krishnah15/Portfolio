export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--color-rule)]">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-2 text-xs text-[var(--color-dim)] md:flex-row md:items-center">
          <p className="number">© {year} — Krishna Shewaramani</p>
          <p className="flex items-center gap-2">
            <span>Built in Next.js</span>
            <span aria-hidden>·</span>
            <span className="serif-italic text-[var(--color-muted)]">
              with care
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
