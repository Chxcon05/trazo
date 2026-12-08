import { LINES, SITE } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contacto" className="relative z-10 scroll-mt-24 px-2 pt-[clamp(80px,14vh,160px)]">
      <div className="relative overflow-hidden rounded-[22px] bg-tomate px-[clamp(20px,5vw,72px)] py-[clamp(56px,10vw,140px)] text-paper sm:rounded-[30px]">
        {/* Cuatro líneas que cruzan el bloque en diagonal */}
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {LINES.map((l, i) => (
            <path
              key={l.id}
              d={`M ${58 + i * 4} 0 L ${58 + i * 4} 30 L ${84 + i * 4} 60 L ${84 + i * 4} 100`}
              stroke={i === 0 ? "#16150F" : l.color}
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth="14"
            />
          ))}
        </svg>

        <div className="relative max-w-[20ch]">
          <p data-reveal className="font-mono text-xs tracking-[0.2em] uppercase opacity-80">
            Próxima parada
          </p>
          <h2
            data-reveal
            style={{ ["--d" as string]: "80ms" }}
            className="mt-4 text-[clamp(48px,9vw,150px)] leading-[0.88] font-extrabold tracking-[-0.045em]"
          >
            ¿Trazamos <span className="font-serif font-normal italic">algo</span> juntos?
          </h2>
          <a
            data-reveal
            style={{ ["--d" as string]: "160ms" }}
            href={`mailto:${SITE.email}`}
            className="group mt-10 inline-flex items-center gap-4 rounded-full bg-ink py-4 pr-4 pl-7 text-lg font-bold text-paper transition-transform hover:scale-[1.03] active:scale-95"
          >
            {SITE.email}
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mostaza text-ink transition-transform duration-500 group-hover:rotate-45">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
