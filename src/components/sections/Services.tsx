import { LINES } from "@/lib/site";
import SectionHead from "./SectionHead";

const SERVICES = [
  {
    title: "Sitios web",
    text: "Sitios rápidos, accesibles y con carácter. Del primer boceto al despliegue.",
    tags: ["Next.js", "CMS", "SEO"],
  },
  {
    title: "Producto digital",
    text: "Apps y herramientas que la gente entiende a la primera y quiere volver a usar.",
    tags: ["UX", "Prototipos", "Design systems"],
  },
  {
    title: "Identidad",
    text: "Marcas con un sistema visual claro que funciona igual en pantalla que en papel.",
    tags: ["Logo", "Tipografía", "Guías"],
  },
  {
    title: "Movimiento",
    text: "Animación e interacción que guían la atención en vez de distraerla.",
    tags: ["GSAP", "SVG", "Microinteracción"],
  },
];

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-24 pt-[clamp(80px,14vh,160px)]">
      <div className="shell">
        <SectionHead
          line={0}
          index="01"
          kicker="Servicios"
          rail="alt"
          title={
            <>
              Cuatro líneas, <span className="font-serif font-normal italic">un</span> destino.
            </>
          }
        />

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const l = LINES[i];
            return (
              <li
                key={s.title}
                data-reveal
                style={{ ["--d" as string]: `${i * 90}ms` }}
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-[22px] bg-paper-2 p-6"
              >
                {/* Barra de color que crece al pasar el ratón */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2 origin-bottom transition-[height] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:h-full"
                  style={{ background: l.color }}
                />
                <div
                  className="relative flex h-full flex-col transition-colors duration-500"
                  style={{ ["--hover-text" as string]: l.text }}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="group-hover:text-[var(--hover-text)]">{l.id}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45 group-hover:text-[var(--hover-text)]">
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-auto pt-16 text-3xl font-extrabold tracking-tight group-hover:text-[var(--hover-text)]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-snug text-ink/70 group-hover:text-[var(--hover-text)]">
                    {s.text}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[11px] group-hover:border-current group-hover:text-[var(--hover-text)]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
