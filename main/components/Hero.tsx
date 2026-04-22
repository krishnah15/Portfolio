import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 md:pt-24 md:pb-28">

        <h1 className="display mt-6 text-[clamp(1.75rem,6vw,3.75rem)] md:mt-10">
          Hi, I&rsquo;m Krishna —
          <br className="hidden md:inline" />{" "}
          I design and build{" "}
          <span className="serif-italic text-[var(--color-accent)]">
            software
          </span>{" "}
          that people
          <br className="hidden md:inline" />{" "}
          actually want to use.
        </h1>

        <div className="mt-10 grid grid-cols-12 items-end gap-y-8 md:mt-12 md:gap-x-10">
          <p className="col-span-12 max-w-xl text-[15px] leading-[1.75] text-[var(--color-muted)] md:col-span-7">
            Full-stack engineer based in Ahmedabad. I work on web products,
            data dashboards, and I love creating new things and feel happy when it solves problems or important use cases.
          </p>

          <div className="col-span-12 flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm text-[var(--color-paper)] transition-transform hover:-translate-y-0.5"
            >
              View selected work
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule-strong)] px-5 py-2.5 text-sm transition-colors hover:border-[var(--color-ink)]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      <NowStrip />
    </section>
  );
}

function NowStrip() {
  const items: Array<{ label: string; value: string }> = [
    { label: "Now", value: "Engineering at Oizom" },
    { label: "Based in", value: "Ahmedabad, IN" },
    { label: "Timezone", value: "IST (UTC+5:30)" },
    { label: "Open to", value: "New collaborations" },
  ];

  return (
    <div className="border-y border-[var(--color-rule)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4">
        {items.map((it, i) => {
          const mobileBorderR = i % 2 === 0 ? "border-r border-[var(--color-rule)] pr-4 md:border-r-0 md:pr-0" : "pl-4 md:pl-0";
          const mobileBorderB = i < 2 ? "border-b border-[var(--color-rule)] md:border-b-0" : "";
          const desktopBorderL = i > 0 ? "md:border-l md:border-[var(--color-rule)] md:pl-6" : "";
          return (
            <div
              key={it.label}
              className={`py-5 ${mobileBorderR} ${mobileBorderB} ${desktopBorderL}`}
            >
              <p className="eyebrow">{it.label}</p>
              <p className="mt-1.5 text-sm">{it.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
