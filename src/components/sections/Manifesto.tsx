"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import SectionHead from "./SectionHead";

// Palabras marcadas con * se muestran en serif itálica y color.
const TEXT =
  "No hacemos webs para rellenar un hueco. Trazamos *recorridos:* cada sección lleva a la siguiente, cada animación tiene un *motivo* y cada detalle está ahí porque ayuda a alguien a *decidir.* Menos ruido, más intención.";

const ACCENTS = ["var(--color-arcilla)", "var(--color-aciano)", "var(--color-acero)"];

const WORDS = (() => {
  let accent = 0;
  return TEXT.split(" ").map((w) => {
    const marked = w.startsWith("*");
    return {
      text: w.replaceAll("*", ""),
      marked,
      color: marked ? ACCENTS[accent++ % ACCENTS.length] : undefined,
    };
  });
})();

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  // Las palabras se van "entintando" al ritmo del scroll.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 45%", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section id="manifiesto" className="scroll-mt-24 pt-[clamp(110px,18vh,200px)]">
      <div className="shell">
        <SectionHead line={1} index="02" kicker="Manifiesto" title="Por qué existimos" />

        <p
          ref={ref}
          className="mt-12 max-w-[26ch] text-[clamp(30px,4.6vw,68px)] leading-[1.08] font-bold tracking-[-0.03em]"
        >
          {WORDS.map((w, i) => (
            <span
              key={i}
              data-word
              className={w.marked ? "font-serif font-normal italic" : undefined}
              style={{ color: w.color }}
            >
              {w.text}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
