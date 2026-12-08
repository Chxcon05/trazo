// Composición completa del hero. Se pinta una vez por cada lama y cada lama
// muestra solo su franja (ver Face en Hero.tsx). Es decorativa: el texto accesible está en Hero.tsx.

export function HeroFront() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-paper px-[clamp(20px,4vw,64px)] pt-28 pb-[clamp(28px,5vh,56px)] text-ink">
      <div className="flex justify-between font-mono text-[11px] tracking-[0.2em] uppercase sm:text-xs">
        <span>Estudio digital</span>
        <span className="hidden sm:inline">Web · Producto · Marca</span>
      </div>

      <div className="leading-[0.86] font-extrabold tracking-[-0.045em]">
        <div className="text-[clamp(64px,15vw,250px)]">Ideas que</div>
        <div className="text-[clamp(64px,15vw,250px)]">
          <span className="font-serif font-normal tracking-[-0.02em] italic">dejan</span> trazo.
        </div>
      </div>

      <div className="flex items-end justify-between gap-6">
        <p className="max-w-[34ch] text-[clamp(14px,1.3vw,19px)] leading-snug">
          Diseñamos y construimos sitios, productos e identidades que se mueven con intención.
        </p>
        <span className="hidden font-mono text-xs tracking-[0.2em] uppercase sm:block">
          ↓ Desliza
        </span>
      </div>
    </div>
  );
}

export function HeroBack({ text }: { text: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-center px-[clamp(20px,4vw,64px)]"
      style={{ color: text }}
    >
      <div className="leading-[0.86] font-extrabold tracking-[-0.045em]">
        <div className="text-[clamp(64px,15vw,250px)]">Hacemos</div>
        <div className="text-[clamp(64px,15vw,250px)]">
          que se <span className="font-serif font-normal tracking-[-0.02em] italic">note.</span>
        </div>
      </div>
    </div>
  );
}
