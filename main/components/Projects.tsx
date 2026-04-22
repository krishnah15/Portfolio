import Image from "next/image";
import { projects } from "@/lib/projects";

export default function Projects() {
  return (
    <section id="work">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-6 md:mb-12">
          <div>
            <p className="eyebrow">/ Selected work</p>
            <h2 className="display mt-4 text-2xl md:text-3xl">
              Things I&rsquo;ve been{" "}
              <span className="serif-italic text-[var(--color-accent)]">
                building.
              </span>
            </h2>
          </div>
          <span className="number hidden text-xs text-[var(--color-muted)] md:block">
            {String(projects.length).padStart(2, "0")} / recent
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-y-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-elevated)]">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.04]" />
                  <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-rule-strong)] bg-[var(--color-paper)]/70 px-3 py-1 text-[11px] text-[var(--color-ink)] backdrop-blur transition-all group-hover:border-[var(--color-ink)] group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-paper)]">
                    Visit
                    <span aria-hidden>↗</span>
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4 sm:gap-6">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="number text-[11px] text-[var(--color-dim)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[15px] font-medium tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-1 max-w-sm text-[13px] text-[var(--color-muted)]">
                      {project.summary}
                    </p>
                    <p className="number mt-2 text-[10px] tracking-wider text-[var(--color-dim)] uppercase sm:hidden">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="number text-[11px] text-[var(--color-muted)]">
                      {project.year}
                    </p>
                    <p className="number mt-1 hidden text-[10px] tracking-wider text-[var(--color-dim)] uppercase sm:block">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
