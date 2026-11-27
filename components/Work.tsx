import { ArrowUpRight } from "lucide-react";
import { projects, statText, workStats } from "@/lib/data";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2
          data-build="wipe"
          className="font-heading text-[length:clamp(3rem,8vw,6.5rem)] uppercase leading-[0.95] text-zinc-50"
        >
          Work that ships
        </h2>
        <div className="max-w-md">
          <p data-build="type" className="text-base leading-relaxed text-zinc-400">
            Reporting and dashboards that real clients rely on, from regulated banking data to
            daily retail numbers.
          </p>
          <ul className="mt-6 flex gap-8">
            {workStats.map((s) => (
              <li key={s.label} data-build="pop">
                <p
                  data-build="count"
                  data-count={s.count}
                  data-prefix={s.prefix ?? ""}
                  data-suffix={s.suffix ?? ""}
                  className="font-heading text-5xl leading-none tabular-nums text-zinc-50"
                >
                  {statText(s)}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            data-build="pop"
            className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-zinc-600 sm:p-8"
          >
            <p data-build="type" className="font-mono text-xs text-zinc-500">
              {p.period}
            </p>
            <h3
              data-build="type"
              className="mt-3 font-heading text-3xl uppercase leading-[1.05] text-zinc-50 sm:text-4xl"
            >
              {p.title}
            </h3>
            <p data-build="type" className="mt-2 text-sm text-accent">
              {p.org}
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {p.points.map((pt) => (
                <li
                  key={pt}
                  data-build="type"
                  className="relative pl-5 text-sm leading-relaxed text-zinc-300 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
                >
                  {pt}
                </li>
              ))}
            </ul>
            <ul data-build="pop" className="mt-6 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-zinc-700 px-3 py-1 font-mono text-xs text-zinc-300"
                >
                  {t}
                </li>
              ))}
            </ul>
            {p.links && (
              <div data-build="pop" className="mt-5 flex flex-wrap gap-5">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {l.label}
                    <ArrowUpRight size={14} aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
