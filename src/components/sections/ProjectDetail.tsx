"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { AnimatePresence, MotionConfig, animate, motion, useReducedMotion } from "motion/react";
import { gsap } from "@/lib/gsap";
import { PROJECTS } from "@/lib/projects";
import { BRAND } from "@/lib/palette";

const RADIUS = 18; // radio de la ilustración en la tarjeta y en el detalle

type Props = {
  index: number;
  /** Devuelve la caja de la ilustración de la tarjeta i (origen/destino del vuelo). */
  getOrigin: (i: number) => HTMLElement | null;
  onChange: (i: number) => void;
  onClosed: () => void;
};

/**
 * Detalle de un proyecto en un <dialog> nativo (foco, Escape y fondo inerte gratis).
 * La ilustración "vuela" desde la tarjeta hasta su sitio en el panel y vuelve al cerrar.
 *
 * Por qué no usamos layoutId: las tarjetas viven en un carril que GSAP desplaza y
 * fija (pin). Medimos la tarjeta con getBoundingClientRect, que siempre devuelve
 * coordenadas de pantalla, y animamos con animate() de Motion solo transformaciones.
 */
export default function ProjectDetail({ index, getOrigin, onChange, onClosed }: Props) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  // Transformación que lleva la ilustración del panel a encajar sobre la tarjeta.
  const deltaTo = useCallback(
    (i: number) => {
      const origin = getOrigin(i);
      const art = artRef.current;
      if (!origin || !art) return null;
      const o = origin.getBoundingClientRect();
      const inView = o.bottom > 0 && o.top < window.innerHeight && o.right > 0 && o.left < window.innerWidth;
      if (!inView) return null;
      const f = art.getBoundingClientRect();
      // offsetWidth es el ancho sin la rotación que GSAP aplica a la tarjeta
      const scale = origin.offsetWidth / art.offsetWidth;
      const card = origin.closest("[data-card]");
      return {
        x: o.left + o.width / 2 - (f.left + f.width / 2),
        y: o.top + o.height / 2 - (f.top + f.height / 2),
        scale,
        rotate: card ? Number(gsap.getProperty(card, "rotate")) || 0 : 0,
        borderRadius: RADIUS / scale,
      };
    },
    [getOrigin],
  );

  // Apertura: se ejecuta antes de pintar para que no se vea la ilustración en su sitio final.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const art = artRef.current;
    if (!dialog || !art) return;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });

    const from = reduce ? null : deltaTo(index);
    if (from) {
      art.style.transform = `translate(${from.x}px, ${from.y}px) rotate(${from.rotate}deg) scale(${from.scale})`;
      art.style.borderRadius = `${from.borderRadius}px`;
      animate(
        art,
        {
          x: [from.x, 0],
          y: [from.y, 0],
          rotate: [from.rotate, 0],
          scale: [from.scale, 1],
          borderRadius: [from.borderRadius, RADIUS],
        },
        { type: "spring", bounce: 0.12, visualDuration: 0.5 },
      );
    }
    // Solo al abrir; los cambios de proyecto se animan aparte
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(async () => {
    if (closing.current) return;
    closing.current = true;
    const art = artRef.current;
    const fade = { duration: 0.25, ease: "easeOut" } as const;
    if (contentRef.current) animate(contentRef.current, { opacity: 0 }, { duration: 0.15 });
    if (surfaceRef.current) animate(surfaceRef.current, { opacity: 0 }, { ...fade, delay: 0.08 });
    if (backdropRef.current) animate(backdropRef.current, { opacity: 0 }, { ...fade, delay: 0.08 });

    // Para medir el destino, primero el panel debe estar en su posición natural
    if (art) {
      const to = reduce ? null : deltaTo(index);
      if (to) {
        await animate(art, to, { type: "spring", bounce: 0, visualDuration: 0.42 });
      } else {
        await animate(art, { opacity: 0, scale: 0.96 }, fade);
      }
    }
    dialogRef.current?.close();
    onClosed();
  }, [deltaTo, index, onClosed, reduce]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollRef.current;
    if (!dialog || !scroller) return;
    // Escape: el <dialog> lanza "cancel"; lo interceptamos para animar el cierre.
    const onCancel = (e: Event) => {
      e.preventDefault();
      close();
    };
    // La página de fondo no debe moverse. En vez de overflow:hidden en <html>
    // (cambia el ancho al quitar la barra y descoloca el pin de GSAP), se bloquea
    // el desplazamiento que no nace dentro del panel.
    const outside = (e: Event) => !scroller.contains(e.target as Node);
    const onWheel = (e: Event) => {
      if (outside(e)) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
      const isButtonSpace = e.key === " " && (e.target as HTMLElement).tagName === "BUTTON";
      if (keys.includes(e.key) && outside(e) && !isButtonSpace) e.preventDefault();
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("wheel", onWheel, { passive: false });
    dialog.addEventListener("touchmove", onWheel, { passive: false });
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("wheel", onWheel);
      dialog.removeEventListener("touchmove", onWheel);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [close]);

  const goNext = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    onChange((index + 1) % PROJECTS.length);
  };

  const goContact = async () => {
    await close();
    // Espera a que se desmonte el diálogo
    setTimeout(() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  return (
    <MotionConfig reducedMotion="user">
      <dialog
        ref={dialogRef}
        aria-labelledby="project-title"
        className="fixed inset-0 m-0 h-auto max-h-none w-auto max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-transparent"
      >
        {/* Fondo: clic fuera = cerrar */}
        <motion.div
          ref={backdropRef}
          aria-hidden="true"
          onClick={close}
          className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Superficie del panel, separada del contenido para que la ilustración se vea desde el primer frame */}
        <motion.div
          ref={surfaceRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[22px] bg-paper sm:inset-3 sm:rounded-[30px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        />

        <div
          ref={scrollRef}
          className="absolute inset-2 overflow-y-auto overscroll-contain rounded-[22px] sm:inset-3 sm:rounded-[30px]"
        >
          <div className="grid gap-8 p-3 sm:p-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14">
            {/* Ilustración (vuela desde la tarjeta) */}
            <div className="lg:sticky lg:top-4 lg:self-start">
              <div
                ref={artRef}
                className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden lg:h-[calc(100dvh-56px)] lg:w-auto lg:max-w-none"
                style={{ borderRadius: RADIUS }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={project.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <project.Art />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Contenido del caso */}
            <div ref={contentRef} className="pb-8 lg:pt-16 lg:pr-10">
              <AnimatePresence mode="wait" initial>
                <motion.article
                  key={project.slug}
                  initial="hidden"
                  animate="shown"
                  exit="gone"
                  variants={{
                    hidden: {},
                    shown: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } },
                    gone: { opacity: 0, transition: { duration: 0.15 } },
                  }}
                >
                  <Item className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.15em] text-ink/60 uppercase">
                    <span
                      className="rounded-full px-2.5 py-1"
                      style={{ background: project.accent, color: project.accentText }}
                    >
                      {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                    </span>
                    <span>{project.kind}</span>
                    <span>· {project.year}</span>
                  </Item>

                  <Item>
                    <h2
                      id="project-title"
                      className="mt-5 text-[clamp(52px,8vw,124px)] leading-[0.88] font-extrabold tracking-[-0.045em]"
                    >
                      {project.name}
                    </h2>
                  </Item>

                  <Item>
                    <p className="mt-6 max-w-[34ch] text-[clamp(20px,2vw,28px)] leading-snug font-medium">
                      {project.summary}
                    </p>
                  </Item>

                  <Item className="mt-10 grid grid-cols-3 gap-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="rounded-[18px] bg-paper-2 p-4">
                        <div
                          className="text-[clamp(26px,3vw,44px)] leading-none font-extrabold tracking-tight"
                          style={{ color: project.accent === BRAND.pizarra ? BRAND.arcilla : project.accent }}
                        >
                          {m.value}
                        </div>
                        <div className="mt-2 text-sm leading-tight text-ink/60">{m.label}</div>
                      </div>
                    ))}
                  </Item>

                  <Item className="mt-12 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono text-xs tracking-[0.2em] text-ink/50 uppercase">El reto</h3>
                      <p className="mt-3 leading-relaxed text-ink/80">{project.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-mono text-xs tracking-[0.2em] text-ink/50 uppercase">La solución</h3>
                      <p className="mt-3 leading-relaxed text-ink/80">{project.solution}</p>
                    </div>
                  </Item>

                  <Item className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6">
                    <ul className="flex flex-wrap gap-1.5" aria-label="Servicios">
                      {project.services.map((s) => (
                        <li key={s} className="rounded-full border border-ink/15 px-3 py-1 font-mono text-xs">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <ul className="flex gap-1.5" aria-label="Paleta">
                      {project.palette.map((c) => (
                        <li key={c} className="h-7 w-7 rounded-full ring-1 ring-ink/10" style={{ background: c }} title={c} />
                      ))}
                    </ul>
                  </Item>

                  <Item className="mt-12 flex flex-wrap gap-3">
                    <motion.button
                      type="button"
                      onClick={goNext}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", bounce: 0.4, visualDuration: 0.25 }}
                      className="group flex items-center gap-4 rounded-full bg-ink py-3 pr-3 pl-6 text-left text-paper"
                    >
                      <span>
                        <span className="block font-mono text-[11px] tracking-[0.15em] text-paper/60 uppercase">
                          Siguiente
                        </span>
                        <span className="text-lg font-bold">{next.name}</span>
                      </span>
                      <span
                        className="grid h-10 w-10 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1"
                        style={{ background: next.accent, color: next.accentText }}
                      >
                        →
                      </span>
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={goContact}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", bounce: 0.4, visualDuration: 0.25 }}
                      className="rounded-full border border-ink/20 px-6 py-3 font-bold"
                    >
                      Quiero algo así
                    </motion.button>
                  </Item>

                  <Item>
                    <p className="mt-8 font-mono text-[11px] text-ink/40">Proyecto de ejemplo.</p>
                  </Item>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Cerrar: fuera del scroll para que esté siempre visible */}
        <motion.button
          ref={closeRef}
          type="button"
          onClick={close}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", bounce: 0.35, visualDuration: 0.3 }}
          className="absolute top-5 right-5 z-10 flex items-center gap-2 rounded-full bg-ink py-3 pr-4 pl-5 font-mono text-xs tracking-[0.2em] text-paper uppercase sm:top-7 sm:right-7"
        >
          Cerrar <span aria-hidden="true">✕</span>
        </motion.button>
      </dialog>
    </MotionConfig>
  );
}

function Item({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        shown: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0, visualDuration: 0.45 } },
      }}
    >
      {children}
    </motion.div>
  );
}
