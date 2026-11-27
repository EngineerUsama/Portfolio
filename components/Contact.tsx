import { ArrowUpRight, Briefcase, Download, Link2, Mail, Phone } from "lucide-react";
import { profile } from "@/lib/data";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    Icon: Phone,
    external: false,
  },
  { label: "LinkedIn", value: "engr-usama-aijaz-", href: profile.linkedin, Icon: Link2, external: true },
  { label: "Fiverr", value: "usamaaijaz", href: profile.fiverr, Icon: Briefcase, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pt-32">
      <h2
        data-build="wipe"
        className="font-heading text-[length:clamp(3rem,8vw,6.5rem)] uppercase leading-[0.95] text-zinc-50"
      >
        {"Let's talk"}
      </h2>

      <div
        data-build="pop"
        className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900 p-8 sm:p-14"
      >
        <h3
          data-build="wipe"
          className="max-w-3xl font-heading text-[length:clamp(2.2rem,5.5vw,4.5rem)] uppercase leading-[1] text-zinc-50"
        >
          Need reporting you can trust?
        </h3>
        <p data-build="type" className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
          Tell me about the dataset, the dashboard or the reporting deadline, and I will explain
          how I would approach it.
        </p>
        <div data-build="pop" className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Mail size={16} aria-hidden />
            Email me
          </a>
          <a href={profile.resume} download className="btn btn-ghost">
            <Download size={16} aria-hidden />
            Download resume
          </a>
        </div>
      </div>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map(({ label, value, href, Icon, external }) => (
          <li key={label} data-build="pop">
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group flex h-full items-start justify-between gap-3 rounded-xl border border-zinc-800 p-5 transition-colors hover:border-accent active:bg-zinc-900"
            >
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                  <Icon size={14} aria-hidden />
                  {label}
                </span>
                <span className="mt-2 block break-words text-sm text-zinc-100">{value}</span>
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden
                className="mt-0.5 shrink-0 text-zinc-600 transition-colors group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ul>

      <footer
        data-build="pop"
        className="mt-20 flex flex-col gap-4 border-t border-zinc-800 pb-24 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© 2026 Engr. Usama. Built with Next.js, Tailwind CSS and a few helpful robots.</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <a
            href={profile.microsoft}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
          >
            Microsoft transcript
          </a>
          <a href="#top" className="transition-colors hover:text-white">
            Back to top
          </a>
        </p>
      </footer>
    </section>
  );
}
