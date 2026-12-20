/*
 * A marca é feita de duas peças: a barra (o texto, quem ensina) e o ponto vermelho (a rubrica, quem responde).
 * Juntas formam o "r"; no nome por extenso, o ponto volta no pingo do "i".
 */
const BARRA = { width: 20, height: 64, rx: 1.5 };
const PONTO = { cx: 40.5, cy: 15.5, r: 15.5 };

/** Símbolo: barra na cor do texto, ponto em vermelho. Cada novo `pulso` faz o ponto saltar uma vez. */
export function Simbolo({ className = "", pulso = 0 }: { className?: string; pulso?: number }) {
  return (
    <svg viewBox="0 0 56 64" className={`overflow-visible ${className}`} aria-hidden fill="currentColor">
      <rect {...BARRA} />
      <circle key={pulso} {...PONTO} className={`text-viva ${pulso ? "ponto-salta-uma" : ""}`} />
    </svg>
  );
}

/** O nome em minúsculas, com o pingo do "i" trocado pelo ponto da marca. */
export function Letreiro({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans leading-none font-semibold tracking-[-0.045em] ${className}`}>
      <span className="sr-only">Rubrika</span>
      <span aria-hidden className="whitespace-nowrap">rubr<span className="relative inline-block">ı<span className="marca-pingo absolute size-[0.18em] rounded-full bg-viva" /></span>ka</span>
    </span>
  );
}

/** Símbolo e nome na mesma régua: o símbolo tem a altura do "b" e do "k" da Geist (0.719em) e pisa na mesma linha. */
export function Logotipo() {
  return (
    <span className="flex items-center gap-[0.36em] text-[25px] leading-none">
      <Simbolo className="h-[0.719em] w-auto shrink-0" />
      <Letreiro />
    </span>
  );
}

export function Lacre({ className = "", tamanho = 120 }: { className?: string; tamanho?: number }) {
  return (
    <svg viewBox="0 0 120 120" width={tamanho} height={tamanho} className={className} aria-hidden>
      <defs>
        <radialGradient id="cera" cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor="#C2475B" />
          <stop offset=".5" stopColor="#8B1E32" />
          <stop offset="1" stopColor="#5A0F1C" />
        </radialGradient>
      </defs>
      <path fill="url(#cera)" d="M60 4c12-2 17 7 28 10s19 9 21 20 9 15 7 27-9 15-12 26-12 17-23 18-15 10-27 9-17-8-27-13S12 91 11 79 2 64 5 52s9-14 13-25S34 13 43 11 51 5 60 4z" />
      <circle cx="60" cy="60" r="37" fill="none" stroke="#5A0F1C" strokeWidth="2.5" />
      <circle cx="60" cy="61.5" r="37" fill="none" stroke="#D9778A" opacity=".6" />
      {[["41.800 40.200", "#D9778A", 0.6], ["41 39", "#5A0F1C", 1]].map(([pos, cor, o]) => (
        <g key={pos} transform={`translate(${pos}) scale(.66)`} fill={cor as string} opacity={o}><rect {...BARRA} /><circle {...PONTO} /></g>
      ))}
    </svg>
  );
}
