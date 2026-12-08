"use client";

import { useCallback, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PROJECTS } from "@/lib/projects";
import SectionHead from "./SectionHead";
import ProjectDetail from "./ProjectDetail";

export default function Projects() {
  const tunnelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const artRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const getOrigin = useCallback((i: number) => artRefs.current[i], []);
  const closeDetail = useCallback(() => setActive(null), []);

  // "Túnel": la sección se fija y el carril de tarjetas avanza en horizontal.
  // En móvil o con movimiento reducido queda un carrusel nativo con scroll-snap.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current!;
        const distance = () => track.scrollWidth - window.innerWidth + 32;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: tunnelRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        // Cada tarjeta se inclina levemente mientras pasa
        gsap.utils.toArray<HTMLElement>("[data-card]", track).forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 3, y: 30 },
            {
              rotate: -2,
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: tunnelRef },
  );

  return (
    <section id="proyectos" className="scroll-mt-24 pt-[clamp(110px,18vh,200px)]">
      <div className="shell pb-12">
        <SectionHead
          line={2}
          index="03"
          kicker="Proyectos"
          rail="alt"
          title={
            <>
              Trabajo <span className="font-serif font-normal italic">reciente</span>
            </>
          }
        />
      </div>

      {/* El túnel tapa la línea de metro: "va bajo tierra" durante esta sección */}
      <div ref={tunnelRef} className="relative z-10 px-2">
        <div className="flex flex-col justify-center overflow-hidden py-10 md:h-[100svh] md:min-h-[560px] md:py-0 rounded-[22px] bg-ink text-paper sm:rounded-[30px]">
          <div className="flex items-center justify-between px-[clamp(20px,4vw,56px)] pb-8 font-mono text-xs tracking-[0.2em] text-paper/50 uppercase">
            <span>Túnel · {PROJECTS.length} paradas</span>
            <span className="hidden md:block">Sigue bajando →</span>
          </div>

          <ul
            ref={trackRef}
            className="flex snap-x snap-mandatory scroll-px-[clamp(20px,4vw,56px)] gap-4 overflow-x-auto px-[clamp(20px,4vw,56px)] pb-4 md:snap-none md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {PROJECTS.map(({ slug, name, kind, year, Art }, i) => (
              <li key={slug} data-card className="w-[78vw] shrink-0 snap-start sm:w-[min(38vw,460px)]">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setActive(i)}
                  className="group block w-full cursor-pointer text-left outline-none"
                >
                  {/* Mientras su detalle está abierto, la ilustración "vive" en el panel */}
                  <div
                    ref={(el) => {
                      artRefs.current[i] = el;
                    }}
                    className="relative aspect-[4/5] overflow-hidden rounded-[18px] group-focus-visible:ring-4 group-focus-visible:ring-mostaza"
                    style={{ opacity: active === i ? 0 : 1 }}
                  >
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105">
                      <Art />
                    </div>
                    <span className="absolute top-4 left-4 rounded-full bg-paper px-3 py-1 font-mono text-[11px] text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute right-4 bottom-4 translate-y-2 rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] tracking-[0.15em] text-paper uppercase opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      Ver caso ↗
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{name}</h3>
                    <span className="font-mono text-xs text-paper/50">{year}</span>
                  </div>
                  <p className="mt-1 text-sm text-paper/60">{kind}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {active !== null && (
        <ProjectDetail index={active} getOrigin={getOrigin} onChange={setActive} onClosed={closeDetail} />
      )}
    </section>
  );
}
