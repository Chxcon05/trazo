import { LINES } from "@/lib/site";
import SectionHead from "./SectionHead";

const STEPS = [
  {
    title: "Escuchar",
    text: "Entendemos el negocio, a la gente y el problema real antes de abrir Figma.",
    weeks: "Semana 1",
    deliverables: ["Entrevistas", "Auditoría", "Objetivos"],
  },
  {
    title: "Trazar",
    text: "Definimos el recorrido: estructura, mensajes y un primer prototipo navegable.",
    weeks: "Semanas 2–3",
    deliverables: ["Arquitectura", "Wireframes", "Prototipo"],
  },
  {
    title: "Construir",
    text: "Diseño final y desarrollo en paralelo, con entregas cada semana.",
    weeks: "Semanas 4–8",
    deliverables: ["UI final", "Desarrollo", "QA"],
  },
  {
    title: "Lanzar",
    text: "Publicamos, medimos y ajustamos. La línea no termina el día del estreno.",
    weeks: "Semana 9 →",
    deliverables: ["Publicación", "Analítica", "Iteración"],
  },
];

// En escritorio, cada parada se alcanza a una altura distinta de la pantalla:
// así la línea (y el tren) recorren la fila al ritmo del scroll en vez de golpe.
const TIPS_MD = [0.84, 0.7, 0.56, 0.42];

/**
 * Las paradas reaccionan a la línea de metro sin JS propio:
 * - MetroLine añade .is-on a la estación cuando la alcanza → la tarjeta se "enciende".
 * - La última encendida es la "actual" (CSS :has) → se rellena con su color.
 * Estilos en globals.css (.step / .step-card).
 */
export default function Process() {
  return (
    <section id="proceso" className="scroll-mt-24 pt-[clamp(110px,18vh,200px)]">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            line={3}
            index="04"
            kicker="Proceso"
            title={
              <>
                Cuatro paradas <span className="font-serif font-normal italic">hasta</span> el lanzamiento
              </>
            }
          />
          <p className="hidden items-center gap-3 font-mono text-xs md:ml-auto tracking-[0.2em] text-ink/50 uppercase md:flex">
            <span className="inline-flex h-5 items-center gap-1 rounded-full bg-ink px-2">
              {LINES.map((l) => (
                <span key={l.id} className="h-1.5 w-1.5 rounded-full" style={{ background: l.onDark }} />
              ))}
            </span>
            Sigue el tren ↓
          </p>
        </div>

        <ol className="mt-16 grid gap-6 md:mt-24 md:grid-cols-4 md:gap-4">
          {STEPS.map((s, i) => {
            const l = LINES[i];
            return (
              // Sin `relative` en móvil: ahí la estación se coloca respecto al .shell
              <li
                key={s.title}
                className="step md:relative"
                style={{ ["--c" as string]: l.color, ["--t" as string]: l.text }}
              >
                <span
                  data-station
                  data-tip-md={TIPS_MD[i]}
                  {...(i === 0 ? { "data-train": "" } : {})}
                  className="station at-rail mt-6 md:relative md:left-auto md:mt-0"
                  style={{ ["--c" as string]: l.color }}
                />
                <article className="step-card mt-0 rounded-[22px] p-6 md:mt-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="step-num text-[clamp(64px,7vw,104px)] leading-[0.8] font-extrabold tracking-[-0.06em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="step-chip rounded-full border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap">
                      {s.weeks}
                    </span>
                  </div>
                  <h3 className="mt-6 text-3xl font-extrabold tracking-tight">{s.title}</h3>
                  <span className="step-bar mt-3 block h-[5px] rounded-full" />
                  <p className="mt-4 text-[15px] leading-snug opacity-75">{s.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`Entregables de ${s.title}`}>
                    {s.deliverables.map((d, j) => (
                      <li
                        key={d}
                        className="step-deliverable rounded-full px-2.5 py-1 font-mono text-[11px]"
                        style={{ ["--j" as string]: j }}
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
