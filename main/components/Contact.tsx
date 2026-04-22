export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--color-rule)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-32">
        <p className="eyebrow">/ Contact</p>

        <h2 className="display mt-6 text-[clamp(1.75rem,3.4vw,2.75rem)]">
          Got an idea worth{" "}
          <span className="serif-italic text-[var(--color-accent)]">
            building
          </span>
          ?
          <br />
          Let&rsquo;s talk.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[var(--color-rule)] pt-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Email</p>
            <a
              href="mailto:krishna@houseoflocus.com"
              className="mt-3 inline-block break-all text-lg tracking-tight underline decoration-[var(--color-rule-strong)] underline-offset-[6px] transition-colors hover:decoration-[var(--color-accent)] sm:text-2xl sm:break-normal md:text-3xl"
            >
              krishna@houseoflocus.com
            </a>
            <p className="mt-4 max-w-md text-sm text-[var(--color-muted)]">
              I reply within 24 hours. Say hi about a project, a problem you&rsquo;re
              chewing on, or just to chat.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-5 md:grid-cols-1 md:gap-3">
            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                <li>
                  <a
                    className="inline-flex items-center gap-1.5 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                    href="https://github.com/krishnah15"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <span aria-hidden>↗</span>
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-1.5 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                    href="https://www.linkedin.com/in/krishna-shewaramani-8b445b202/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <span aria-hidden>↗</span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Availability</p>
              <p className="mt-3 text-sm">
                <span className="pulse-dot mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-emerald-500" />
                Open for new work
              </p>
              <p className="mt-1.5 text-xs text-[var(--color-muted)]">
                Ahmedabad · IST (UTC +5:30)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
