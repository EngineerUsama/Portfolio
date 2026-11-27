import { record } from "@/lib/data";

export default function Record() {
  return (
    <section id="record" className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
      <h2
        data-build="wipe"
        className="font-heading text-[length:clamp(3rem,8vw,6.5rem)] uppercase leading-[0.95] text-zinc-50"
      >
        The record
      </h2>
      <p data-build="type" className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
        Roles, certifications, a hackathon and my degree, newest first.
      </p>

      <ol className="mt-14">
        {record.map((r) => (
          <li
            key={`${r.date}-${r.title}`}
            data-build="pop"
            className="relative grid gap-3 pb-10 pl-8 before:absolute before:left-[3px] before:top-2 before:h-full before:w-px before:bg-zinc-800 after:absolute after:left-0 after:top-[0.4rem] after:h-[7px] after:w-[7px] after:rounded-full after:bg-accent last:before:hidden sm:grid-cols-[13rem_1fr] sm:gap-8"
          >
            <div>
              <p data-build="type" className="font-mono text-xs text-zinc-400">
                {r.date}
              </p>
              <p data-build="type" className="mt-1 font-mono text-xs text-accent">
                {r.kind}
              </p>
            </div>
            <div>
              <h3 data-build="type" className="text-lg font-semibold leading-snug text-zinc-50">
                {r.title}
              </h3>
              <p data-build="type" className="mt-1 text-sm text-zinc-400">
                {r.org}
              </p>
              {r.note && (
                <p data-build="type" className="mt-2 text-sm text-zinc-500">
                  {r.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
