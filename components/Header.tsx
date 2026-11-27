import { nav } from "@/lib/data";

export default function Header() {
  return (
    <header
      data-build="wipe"
      className="fixed inset-x-0 top-0 z-40 border-b border-zinc-900 bg-[#09090b]"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-heading text-xl uppercase tracking-wide text-zinc-50 transition-colors hover:text-accent"
        >
          Engr. Usama
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href} className={n.label === "Contact" ? "" : "hidden md:block"}>
                <a
                  href={n.href}
                  className="rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white active:bg-zinc-800"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
