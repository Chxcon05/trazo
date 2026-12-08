import {
  siBlender,
  siFigma,
  siFramer,
  siGsap,
  siNextdotjs,
  siNotion,
  siReact,
  siSanity,
  siShopify,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siWebflow,
} from "simple-icons";

const TOOLS = [
  siFigma, siNextdotjs, siReact, siTypescript, siTailwindcss, siGsap, siThreedotjs,
  siBlender, siFramer, siWebflow, siSanity, siShopify, siVercel, siNotion,
];

// Cinta infinita: la lista se duplica y se desplaza -50% en bucle (solo CSS).
export default function Tools() {
  return (
    <section aria-label="Herramientas con las que trabajamos" className="relative z-10 mt-[clamp(110px,18vh,200px)]">
      <p className="shell mb-6 font-mono text-xs tracking-[0.2em] text-ink/50 uppercase">
        Herramientas del oficio
      </p>
      <div className="marquee overflow-hidden border-y border-ink/10 bg-paper py-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee-track flex w-max items-center">
          {[...TOOLS, ...TOOLS].map((icon, i) => (
            <li
              key={`${icon.slug}-${i}`}
              aria-hidden={i >= TOOLS.length}
              className="flex shrink-0 items-center gap-3 px-8 text-ink/70"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" role="img" aria-label={icon.title}>
                <path d={icon.path} />
              </svg>
              <span className="text-xl font-bold tracking-tight">{icon.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
