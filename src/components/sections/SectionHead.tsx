import { LINES } from "@/lib/site";

type Props = {
  line: number;
  index: string;
  kicker: string;
  title: React.ReactNode;
  rail?: "rail" | "alt";
  dark?: boolean;
};

// Cabecera de sección con su estación de metro en el riel izquierdo.
// Importante: la estación se posiciona respecto al .shell más cercano, así que
// entre .shell y esta cabecera no debe haber ningún elemento `relative`.
export default function SectionHead({ line, index, kicker, title, rail = "rail", dark }: Props) {
  const l = LINES[line];
  return (
    <header>
      <span
        data-station
        className={`station ${rail === "alt" ? "at-rail-alt" : "at-rail"} -mt-[9px]`}
        style={{ ["--c" as string]: l.color }}
      />
      <p
        data-reveal
        className={`mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase ${dark ? "text-paper/60" : "text-ink/60"}`}
      >
        <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: l.color, color: l.text }}>
          {l.id}
        </span>
        {index} — {kicker}
      </p>
      <h2
        data-reveal
        style={{ ["--d" as string]: "80ms" }}
        className="max-w-[16ch] text-[clamp(40px,7vw,104px)] leading-[0.92] font-extrabold tracking-[-0.04em]"
      >
        {title}
      </h2>
    </header>
  );
}
