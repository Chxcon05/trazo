"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // El logotipo gigante se "traza" (contorno) y luego se rellena.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap
        .timeline({ scrollTrigger: { trigger: "[data-word-mark]", start: "top 90%" } })
        .fromTo("[data-word-mark] text", { strokeDashoffset: 1400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
        .to("[data-word-mark] text", { fillOpacity: 1, duration: 0.8, ease: "power1.out" }, "-=0.5");
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="relative z-10 px-2 pt-2 pb-2">
      <div className="overflow-hidden rounded-[22px] bg-ink px-[clamp(20px,4vw,56px)] pt-14 pb-6 text-paper sm:rounded-[30px]">
        <div className="grid gap-10 sm:grid-cols-3">
          <p className="max-w-[28ch] text-paper/60">{SITE.description}</p>
          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-y-2 font-mono text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-paper/70 transition-colors hover:text-mostaza">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="font-mono text-sm sm:text-right">
            <a href={`mailto:${SITE.email}`} className="text-paper hover:text-mostaza">
              {SITE.email}
            </a>
          </div>
        </div>

        <svg data-word-mark viewBox="0 0 1000 260" className="mt-12 w-full" aria-label={SITE.name} role="img">
          <text
            x="500"
            y="215"
            textAnchor="middle"
            fontSize="290"
            fontWeight="800"
            letterSpacing="-14"
            fill="#F2EEE3"
            stroke="#F0B429"
            strokeWidth="2.5"
            strokeDasharray="1400"
            style={{ fontFamily: "var(--font-bricolage)" }}
          >
            {SITE.name.toLowerCase()}
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-paper/10 pt-5 font-mono text-xs text-paper/40">
          <span>© {SITE.year} {SITE.name}</span>
          <span>Hecho con Next.js, GSAP y muchas líneas.</span>
        </div>
      </div>
    </footer>
  );
}
