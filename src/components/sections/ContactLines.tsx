"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LINES } from "@/lib/site";
import { BRAND } from "@/lib/palette";

// Cuatro líneas que cruzan el bloque de contacto en diagonal y "bajan" con el scroll.
// Cada trazo siempre avanza hacia abajo, así que recortarlo de arriba a abajo
// equivale a dibujarlo. Cada línea va en su propio <svg> para poder recortarla
// por separado y escalonarlas.
// Sin JS o con movimiento reducido se ven completas desde el principio.
export default function ContactLines() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const lines = gsap.utils.toArray<SVGSVGElement>("[data-contact-line]");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          // clamp(): si la página no da para llegar ahí (pantallas bajas), termina al final del scroll
          end: "clamp(bottom 70%)",
          scrub: 0.6,
        },
      });
      lines.forEach((el, i) => {
        tl.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 },
          i * 0.18,
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {LINES.map((l, i) => (
        <svg
          key={l.id}
          data-contact-line
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <path
            d={`M ${58 + i * 4} 0 L ${58 + i * 4} 30 L ${84 + i * 4} 60 L ${84 + i * 4} 100`}
            // L1 es del mismo color que el bloque: se pinta en crema para que se vea
            stroke={i === 0 ? BRAND.crema : l.color}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth="14"
          />
        </svg>
      ))}
    </div>
  );
}
