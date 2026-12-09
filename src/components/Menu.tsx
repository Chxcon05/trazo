"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { LINES, NAV, SITE } from "@/lib/site";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const pillRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const firstRun = useRef(true);

  // Morph: el panel nace con el tamaño y la posición de la píldora y crece.
  useEffect(() => {
    const pill = pillRef.current;
    const panel = panelRef.current;
    const content = contentRef.current;
    const bars = barsRef.current;
    if (!pill || !panel || !content || !bars) return;
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    const reduce = prefersReducedMotion();
    const p = pill.getBoundingClientRect();
    const m = window.innerWidth < 640 ? 8 : 12;
    const full = {
      top: m,
      right: m,
      width: window.innerWidth - m * 2,
      height: Math.min(window.innerHeight - m * 2, 680),
    };
    const small = {
      top: p.top,
      right: window.innerWidth - p.right,
      width: p.width,
      height: p.height,
    };
    const items = content.querySelectorAll("[data-item]");

    tlRef.current?.kill();
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tlRef.current = tl;
    const k = reduce ? 0.01 : 1;

    if (open) {
      tl.set(panel, { display: "block", ...small, borderRadius: 999 })
        .to(panel, { ...full, borderRadius: 28, duration: 0.7 * k })
        .fromTo(
          bars.children,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8 * k, stagger: 0.06 * k, ease: "expo.out" },
          0.2 * k,
        )
        .fromTo(
          items,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 * k, stagger: 0.045 * k },
          0.25 * k,
        );
      // Mueve el foco al primer enlace
      (content.querySelector("a") as HTMLElement | null)?.focus({ preventScroll: true });
    } else {
      tl.to(items, { opacity: 0, y: -10, duration: 0.18 * k, ease: "power2.in" })
        .to(panel, { ...small, borderRadius: 999, duration: 0.5 * k, ease: "power3.inOut" }, 0.08 * k)
        .set(panel, { display: "none" });
      pill.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = useCallback((href: string) => {
    setOpen(false);
    // Espera a que el panel se cierre antes de desplazarse
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    }, 380);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex items-start justify-between p-3 sm:p-5">
        <a
          href="#inicio"
          className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper/90 py-2 pr-4 pl-3 text-ink backdrop-blur"
        >
          <Mark />
          <span className="text-lg leading-none font-extrabold tracking-tight">
            {SITE.name.toLowerCase()}
          </span>
        </a>

        <button
          ref={pillRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-panel"
          className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink py-3 pr-5 pl-4 text-paper transition-transform hover:scale-[1.04] active:scale-95"
        >
          <span className="flex gap-1">
            {LINES.map((l) => (
              <span key={l.id} className="h-2 w-2 rounded-full" style={{ background: l.onDark }} />
            ))}
          </span>
          <span className="font-mono text-xs tracking-[0.2em] uppercase">
            {open ? "Cerrar" : "Menú"}
          </span>
        </button>
      </header>

      <div
        ref={panelRef}
        id="menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        className="fixed z-[55] hidden overflow-hidden bg-ink text-paper"
      >
        <div ref={barsRef} className="absolute inset-x-0 top-0 flex flex-col">
          {LINES.map((l) => (
            <span key={l.id} className="h-1.5 origin-left" style={{ background: l.onDark }} />
          ))}
        </div>

        <div
          ref={contentRef}
          className="flex h-full flex-col justify-between px-[clamp(20px,4vw,56px)] pt-24 pb-8"
        >
          <nav>
            <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2">
              {NAV.map((item, i) => {
                const line = LINES[item.line];
                return (
                  <li key={item.href} data-item>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.href);
                      }}
                      className="group flex items-baseline gap-4 py-1 outline-none"
                    >
                      <span className="font-mono text-xs" style={{ color: line.onDark }}>
                        {line.id} · {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="relative text-[clamp(34px,6vw,76px)] leading-[1.02] font-extrabold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2">
                        {item.label}
                        <span
                          className="absolute -bottom-0.5 left-0 h-[5px] w-full origin-left scale-x-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                          style={{ background: line.onDark }}
                        />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            data-item
            className="flex flex-wrap items-end justify-between gap-4 border-t border-paper/15 pt-5 font-mono text-xs tracking-[0.15em] text-paper/60 uppercase"
          >
            <a href={`mailto:${SITE.email}`} className="hover:text-paper">
              {SITE.email}
            </a>
            <span className="font-serif text-2xl tracking-normal normal-case italic text-paper">
              {SITE.tagline}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      {LINES.map((l, i) => (
        <path
          key={l.id}
          d={`M ${3 + i * 4} 2 V ${10 - i} Q ${3 + i * 4} ${14 - i} ${7 + i * 4} ${14 - i} H 21`}
          stroke={l.color}
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
