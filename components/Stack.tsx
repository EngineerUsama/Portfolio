import { stack } from "@/lib/data";

export default function Stack() {
  return (
    <section id="stack" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2
          data-build="wipe"
          className="font-heading text-[length:clamp(3rem,8vw,6.5rem)] uppercase leading-[0.95] text-zinc-50"
        >
          The toolbox
        </h2>
        <p data-build="type" className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
          The tools I am expert in, from Power BI and SQL to AWS Glue and SAP. Hover to pause.
        </p>
      </div>

      <div data-build="wipe" className="marquee mt-12">
        <ul className="marquee-track" aria-label="Tools and technologies">
          {[...stack, ...stack].map((tool, i) => (
            <li
              key={`${tool}-${i}`}
              aria-hidden={i >= stack.length}
              className="mr-3 shrink-0 rounded-full border border-zinc-800 bg-zinc-900 px-6 py-3 font-mono text-sm text-zinc-300 transition-colors hover:border-accent hover:text-white"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
