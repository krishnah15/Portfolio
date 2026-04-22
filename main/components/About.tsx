import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="border-t border-[var(--color-rule)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-28">
        <p className="eyebrow">/ About</p>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-elevated)]">
              <Image
                src="/about/portrait.png"
                alt="Krishna Shewaramani"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[var(--color-rule)]" />
            </div>
            <p className="eyebrow mt-3">Ahmedabad · India</p>
          </div>

          <div className="md:col-span-8">
            <h2 className="display text-[clamp(1.8rem,3.6vw,2.75rem)]">
              Hi, I&rsquo;m Krishna — a software developer with a stubborn{" "}
              <span className="serif-italic text-[var(--color-accent)]">
                itch for debugging.
              </span>
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-[1.75] text-[var(--color-muted)]">
              <p>
                I love creating new things, and nothing beats the feeling of
                watching a tricky system finally click into place and solve a
                real problem for real people.
              </p>
              <p>
                Currently engineering at{" "}
                <span className="text-[var(--color-ink)]">Oizom</span>, where we
                build air-quality monitoring hardware and the software that
                makes sense of it — dashboards, admin consoles, APIs, and a
                fair bit of IoT plumbing in between.
              </p>
              <p>
                I care about fast interfaces, clean architecture, and shipping
                work I&rsquo;d be proud to point at years later.
              </p>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--color-rule)] pt-8 md:grid-cols-3">
              <li>
                <p className="eyebrow">Focus</p>
                <p className="mt-1.5 text-sm">Full-stack · Data products</p>
              </li>
              <li>
                <p className="eyebrow">Stack</p>
                <p className="mt-1.5 text-sm">Next.js · Node · Postgres</p>
              </li>
              <li>
                <p className="eyebrow">Outside work</p>
                <p className="mt-1.5 text-sm">Side projects · Reading</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
