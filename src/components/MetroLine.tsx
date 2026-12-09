"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LINES } from "@/lib/site";
import { BRAND } from "@/lib/palette";
import { cumulative, offset, route, toPath, type P } from "@/lib/metro";

const STROKE = 5;
const SPACING = 8;
const CORNER = 26;
const TIP = 0.62; // por defecto, una estación se alcanza al cruzar el 62% de la pantalla

/**
 * Línea de metro que recorre la página. Va dentro de un contenedor `relative`
 * y conecta todos los elementos [data-station] que hay en él, en orden.
 * Se dibuja con el scroll y "enciende" cada estación cuando la alcanza.
 */
export default function MetroLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const trainRef = useRef<SVGGElement>(null);

  useGSAP(() => {
    const svg = svgRef.current;
    const wrap = svg?.parentElement;
    if (!svg || !wrap) return;
    const reduce = prefersReducedMotion();

    let stationEls: HTMLElement[] = [];
    let reach: number[] = []; // scroll (px) al que se alcanza cada estación (+ la cola)
    let reachFrac: number[] = []; // fracción del recorrido en cada uno de esos puntos
    let lengths: number[] = [];
    let trainFrom = 2; // fracción a partir de la cual se ve el tren (2 = nunca)
    let target = 0;
    let drawn = 0;

    const build = () => {
      const r = wrap.getBoundingClientRect();
      const wrapTop = r.top + window.scrollY;
      const vh = window.innerHeight;
      const md = window.matchMedia("(min-width: 768px)").matches;
      stationEls = Array.from(wrap.querySelectorAll<HTMLElement>("[data-station]"));
      const stations: P[] = stationEls.map((el) => {
        const b = el.getBoundingClientRect();
        return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top };
      });
      if (stations.length < 2) return;

      // Tras la última estación, la línea sale por el borde (derecha en escritorio).
      const last = stations[stations.length - 1];
      const horizontalTail = last.x > r.width / 2;
      const tail: P = horizontalTail
        ? { x: r.width + 40, y: last.y }
        : { x: last.x, y: last.y + 160 };
      const { pts, stationIdx } = route([...stations, tail]);
      const cum = cumulative(pts);
      const total = cum[cum.length - 1];

      // Cada estación puede decir a qué altura de la pantalla se alcanza
      // (data-tip, o data-tip-md en escritorio). Por defecto, TIP.
      reach = stationEls.map((el, i) => {
        const tip = Number((md && el.dataset.tipMd) || el.dataset.tip) || TIP;
        return wrapTop + stations[i].y - vh * tip;
      });
      for (let i = 1; i < reach.length; i++) reach[i] = Math.max(reach[i], reach[i - 1] + 1);
      const lastReach = reach[reach.length - 1];
      reach.push(horizontalTail ? lastReach + vh * 0.18 : lastReach + 160);
      reachFrac = [...stationIdx.map((idx) => cum[idx] / total), 1];

      const trainIdx = stationEls.findIndex((el) => el.hasAttribute("data-train"));
      trainFrom = trainIdx >= 0 ? reachFrac[trainIdx] : 2;

      svg.setAttribute("width", String(r.width));
      svg.setAttribute("height", String(wrap.scrollHeight));
      lengths = LINES.map((_, k) => {
        const path = pathRefs.current[k];
        if (!path) return 0;
        const off = (k - (LINES.length - 1) / 2) * SPACING;
        path.setAttribute("d", toPath(offset(pts, off), CORNER));
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len} ${len}`;
        return len;
      });
      update();
      apply(true);
    };

    // Objetivo según el scroll: se interpola entre los puntos de alcance para
    // que la punta llegue a cada estación justo en su momento.
    const update = () => {
      if (reach.length < 2) return;
      const y = window.scrollY;
      let f = 0;
      if (y >= reach[reach.length - 1]) {
        f = 1;
      } else if (y > reach[0]) {
        for (let i = 0; i < reach.length - 1; i++) {
          if (y <= reach[i + 1]) {
            const t = (y - reach[i]) / (reach[i + 1] - reach[i]);
            f = reachFrac[i] + t * (reachFrac[i + 1] - reachFrac[i]);
            break;
          }
        }
      }
      target = reduce ? 1 : f;
    };

    const apply = (snap = false) => {
      drawn = snap || reduce ? target : drawn + (target - drawn) * 0.12;
      lengths.forEach((len, k) => {
        const path = pathRefs.current[k];
        if (path) path.style.strokeDashoffset = String(len * (1 - drawn));
      });
      stationEls.forEach((el, i) => {
        el.classList.toggle("is-on", drawn >= reachFrac[i] - 0.002);
      });
      moveTrain();
    };

    // El tren va en la punta de la línea (entre las dos líneas centrales).
    const moveTrain = () => {
      const train = trainRef.current;
      const a = pathRefs.current[1];
      const b = pathRefs.current[2];
      if (!train || !a || !b) return;
      const show = !reduce && drawn >= trainFrom - 0.001 && drawn < 0.999;
      train.style.opacity = show ? "1" : "0";
      if (!show) return;
      const at = (path: SVGPathElement, len: number, d: number) =>
        path.getPointAtLength(Math.max(0, len * drawn - d));
      const p = at(a, lengths[1], 0);
      const q = at(b, lengths[2], 0);
      const p0 = at(a, lengths[1], 6);
      const q0 = at(b, lengths[2], 6);
      const x = (p.x + q.x) / 2;
      const y = (p.y + q.y) / 2;
      const angle = (Math.atan2(p.y + q.y - p0.y - q0.y, p.x + q.x - p0.x - q0.x) * 180) / Math.PI;
      train.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    };

    const tick = () => {
      if (Math.abs(target - drawn) > 0.0005) apply();
    };

    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: update });
    ScrollTrigger.addEventListener("refresh", build);
    let lastSize = "";
    const ro = new ResizeObserver(() => {
      const size = `${wrap.offsetWidth}x${wrap.offsetHeight}`;
      if (size !== lastSize) {
        lastSize = size;
        ScrollTrigger.refresh();
      }
    });
    ro.observe(wrap);
    gsap.ticker.add(tick);
    build();

    return () => {
      st.kill();
      ScrollTrigger.removeEventListener("refresh", build);
      ro.disconnect();
      gsap.ticker.remove(tick);
    };
  });

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-[5] overflow-visible"
      fill="none"
    >
      {LINES.map((line, k) => (
        <path
          key={line.id}
          ref={(el) => {
            pathRefs.current[k] = el;
          }}
          stroke={line.color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ strokeDasharray: "1 99999", strokeDashoffset: 1 }}
        />
      ))}
      {/* Tren: cápsula que circula por la punta (solo desde la estación con data-train) */}
      <g ref={trainRef} style={{ opacity: 0, transition: "opacity .3s" }}>
        <rect x="-30" y="-17" width="60" height="34" rx="17" fill={BRAND.pizarra} />
        {LINES.map((l, k) => (
          <circle key={l.id} cx={-15 + k * 10} cy="0" r="3.6" fill={l.onDark} />
        ))}
      </g>
    </svg>
  );
}
