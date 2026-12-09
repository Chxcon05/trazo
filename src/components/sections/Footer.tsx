import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 px-2 pt-2 pb-2">
      <div className="overflow-hidden rounded-[22px] bg-ink px-[clamp(20px,4vw,56px)] pt-14 pb-6 text-paper sm:rounded-[30px]">
        <div className="grid gap-10 sm:grid-cols-3">
          <p className="max-w-[28ch] text-paper/60">{SITE.description}</p>
          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-y-2 font-mono text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-paper/70 transition-colors hover:text-aciano">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="font-mono text-sm sm:text-right">
            <a href={`mailto:${SITE.email}`} className="text-paper hover:text-aciano">
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-2 border-t border-paper/10 pt-5 font-mono text-xs text-paper/40">
          <span>© {SITE.year} {SITE.name}</span>
          <span>Hecho con Next.js, GSAP y muchas líneas.</span>
        </div>
      </div>
    </footer>
  );
}
