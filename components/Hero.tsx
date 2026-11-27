import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { heroStats, profile, statText } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-svh overflow-hidden">
      {/* Giant metallic word behind the headshot */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[10svh] z-0 flex select-none justify-center"
      >
        <span
          data-build="wipe"
          className="metal block font-heading text-[length:clamp(5.5rem,24vw,26rem)] leading-[0.9] tracking-tight"
        >
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-20 sm:px-8 lg:min-h-svh lg:grid-cols-3 lg:items-center lg:pb-24">
        {/* Headshot on a red glow */}
        <div className="relative order-first mx-auto flex h-[56svh] w-full justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:order-none lg:mx-0 lg:h-[92svh]">
          <div
            aria-hidden
            data-build="pop"
            className="absolute inset-x-0 bottom-0 mx-auto h-[88%] w-[min(92vw,56rem)] rounded-full bg-[radial-gradient(closest-side,rgba(255,59,47,0.62),rgba(255,59,47,0.18)_58%,transparent_78%)]"
          />
          <div data-build="pop" className="relative h-full">
            <Image
              src="/headshot.webp"
              alt="Portrait of Engr. Usama in a black suit, smiling with arms crossed"
              width={1100}
              height={1473}
              priority
              sizes="(min-width: 1024px) 70vh, 60vw"
              className="fade-bottom h-full w-auto object-contain"
              style={{ filter: "grayscale(1) contrast(1.15)" }}
            />
          </div>
        </div>

        {/* Left: intro */}
        <div className="relative flex flex-col items-start gap-5 lg:max-w-sm">
          <p data-build="type" className="font-brush text-4xl text-zinc-200 sm:text-5xl">
            {"Hello, I'm"}
          </p>
          <h1 className="font-heading text-[length:clamp(4rem,9.5vw,8.5rem)] uppercase leading-[0.88] text-zinc-50">
            <span data-build="type" className="block">
              Engr.
            </span>
            <span data-build="type" className="block">
              Usama
            </span>
          </h1>
          <p data-build="type" className="font-mono text-sm text-accent sm:text-base">
            {profile.role}
          </p>
          <p data-build="type" className="max-w-sm text-base leading-relaxed text-zinc-400">
            {profile.bio}
          </p>
          <div data-build="pop">
            <a href="#work" className="btn btn-primary">
              View work
              <ArrowDown size={16} aria-hidden />
            </a>
          </div>
          <p data-build="pop" className="flex items-center gap-2 font-mono text-xs text-zinc-500">
            <MapPin size={14} aria-hidden />
            Based in {profile.city}
          </p>
        </div>

        {/* Right: three real stats from the resume */}
        <ul className="relative grid gap-6 sm:grid-cols-3 lg:col-start-3 lg:max-w-[17rem] lg:grid-cols-1 lg:justify-self-end">
          {heroStats.map((s) => (
            <li key={s.label} data-build="pop" className="border-t border-zinc-800 pt-4">
              <p
                data-build="count"
                data-count={s.count}
                data-prefix={s.prefix ?? ""}
                data-suffix={s.suffix ?? ""}
                className="font-heading text-6xl leading-none tabular-nums text-zinc-50"
              >
                {statText(s)}
              </p>
              <p className="mt-2 text-sm leading-snug text-zinc-400">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
