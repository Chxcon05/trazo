"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { LINES, SITE } from "@/lib/site";
import { HeroBack, HeroFront } from "./HeroArt";

// Número de lamas según el ancho de pantalla.
function slatCount(w: number) {
  if (w >= 1024) return 12;
  if (w >= 640) return 8;
  return 5;
}

const RADIUS = 1.7; // cuántas lamas alrededor del cursor reaccionan
const STAGGER_MS = 70; // retraso por lama en la onda
const RESPONSE = 9; // rapidez del muelle (más alto = más rápido)

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const slatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [count, setCount] = useState(12);

  useEffect(() => {
    const update = () => setCount(slatCount(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Motor de las persianas: un bucle por frame que lleva cada lama hacia su ángulo
  // objetivo. Nada de setState por frame: se escribe el transform directamente.
  useEffect(() => {
    const root = rootRef.current;
    const els = slatRefs.current.slice(0, count);
    if (!root || els.some((e) => !e)) return;

    const reduce = prefersReducedMotion();
    const n = els.length;
    const center = (n - 1) / 2;
    const start = performance.now() + 150;

    // Estado por lama: ángulo actual, base actual, base futura y cuándo cambia.
    const cur: number[] = els.map(() => (reduce ? 0 : -90));
    const base: number[] = els.map(() => (reduce ? 0 : -90));
    const nextBase: number[] = els.map(() => 0);
    const switchAt = els.map((_, i) => (reduce ? 0 : start + Math.abs(i - center) * STAGGER_MS));
    let mouse: number | null = null; // índice fraccional de lama bajo el cursor
    let side = 0; // 0 = frente, 180 = dorso
    let last = performance.now();
    let visible = true;

    const tick = () => {
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      const k = reduce ? 1 : 1 - Math.exp(-dt * RESPONSE);

      for (let i = 0; i < n; i++) {
        if (now >= switchAt[i]) base[i] = nextBase[i];
        let hover = 0;
        if (mouse !== null && !reduce) {
          const d = Math.abs(i - mouse) / RADIUS;
          const f = Math.max(0, 1 - d);
          hover = f * f * (3 - 2 * f); // smoothstep
        }
        const target = base[i] + 180 * hover;
        if (cur[i] === target) continue;
        // Cerca del objetivo se encaja exacto: en reposo frontal no queda ningún
        // transform 3D, así el navegador no rasteriza el texto borroso.
        cur[i] = Math.abs(target - cur[i]) < 0.1 ? target : cur[i] + (target - cur[i]) * k;
        els[i]!.style.transform =
          cur[i] === target && target % 360 === 0 ? "none" : `rotateY(${cur[i].toFixed(2)}deg)`;
      }
    };

    const indexAt = (clientX: number) => {
      const r = root.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * n - 0.5;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") mouse = indexAt(e.clientX);
    };
    const onLeave = () => {
      mouse = null;
    };
    // Clic / toque: la onda voltea todas las lamas desde el punto pulsado.
    const onClick = (e: MouseEvent) => {
      side = side === 0 ? 180 : 0;
      const origin = indexAt(e.clientX);
      const now = performance.now();
      for (let i = 0; i < n; i++) {
        nextBase[i] = side;
        switchAt[i] = reduce ? 0 : now + Math.abs(i - origin) * STAGGER_MS;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(root);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("click", onClick);
    gsap.ticker.add(tick);
    return () => {
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
    };
  }, [count]);

  return (
    <section id="inicio" className="relative isolate h-[100svh] min-h-[560px] p-2">
      {/* Texto real para lectores de pantalla y buscadores */}
      <h1 className="sr-only">
        {SITE.name}: {SITE.tagline} {SITE.description}
      </h1>

      <div
        ref={rootRef}
        aria-hidden="true"
        className="relative flex h-full cursor-pointer overflow-hidden rounded-[22px] bg-ink select-none sm:rounded-[30px]"
      >
        {Array.from({ length: count }, (_, i) => {
          const line = LINES[i % LINES.length];
          return (
            <div key={`${count}-${i}`} className="relative h-full flex-1 [perspective:1400px]">
              <div
                ref={(el) => {
                  slatRefs.current[i] = el;
                }}
                className="absolute inset-0 [transform-style:preserve-3d]"
                style={{ transform: "rotateY(-90deg)" }}
              >
                <Face index={i} count={count}>
                  <HeroFront />
                </Face>
                <Face index={i} count={count} back color={line.color}>
                  <HeroBack text={line.text} />
                </Face>
              </div>
            </div>
          );
        })}
      </div>

      {/* Primera estación de la línea de metro */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--station)/2+8px)] z-30">
        <div className="shell">
          <span data-station className="station at-rail is-on" style={{ ["--c" as string]: LINES[0].color }} />
        </div>
      </div>

      <p className="pointer-events-none absolute top-[112px] left-1/2 z-30 hidden -translate-x-1/2 rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-paper uppercase md:block">
        Pasa el ratón · Haz clic
      </p>
    </section>
  );
}

// Una cara de la lama: recorta la composición completa a su franja.
function Face({
  index,
  count,
  back = false,
  color,
  children,
}: {
  index: number;
  count: number;
  back?: boolean;
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="absolute overflow-hidden [backface-visibility:hidden]"
      style={{
        inset: "0 -0.5px",
        transform: back ? "rotateY(180deg)" : undefined,
        backgroundColor: color,
      }}
    >
      <div
        className="absolute inset-y-0"
        // La cara es 1px más ancha que la lama (evita rendijas); se compensa aquí.
        style={{
          width: `calc(${count} * (100% - 1px))`,
          left: `calc(${-index} * (100% - 1px) + 0.5px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
