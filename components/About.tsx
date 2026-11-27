import { aboutParagraphs, principles, skillGroups } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <h2
        data-build="wipe"
        className="font-heading text-[length:clamp(3rem,8vw,6.5rem)] uppercase leading-[0.95] text-zinc-50"
      >
        About me
      </h2>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {aboutParagraphs.map((p) => (
            <p key={p} data-build="type" className="max-w-prose text-lg leading-relaxed text-zinc-300">
              {p}
            </p>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <div
              key={g.title}
              data-build="pop"
              className={`rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 ${
                i === skillGroups.length - 1 && skillGroups.length % 2 === 1 ? "sm:col-span-2" : ""
              }`}
            >
              <h3 className="font-mono text-xs text-zinc-400">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <h3
        data-build="wipe"
        className="mt-24 font-heading text-[length:clamp(2rem,4.5vw,3.5rem)] uppercase leading-none text-zinc-50"
      >
        Four things I work by
      </h3>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p) => (
          <div
            key={p.title}
            data-build="pop"
            className="rounded-xl border border-zinc-800 border-t-2 border-t-accent bg-zinc-900/60 p-6"
          >
            <h4 className="text-lg font-semibold leading-snug text-zinc-50">{p.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
