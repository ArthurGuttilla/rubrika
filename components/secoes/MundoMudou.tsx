"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useCena } from "@/lib/useCena";
import { caixa, elipse, hachura, linha } from "@/lib/pena";
import { SalaDeAula } from "../SalaDeAula";

const Pena = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 200 150" className="h-full w-auto max-w-full" fill="none" stroke="#5C5048" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
);
const App = ({ children, cor }: { children: ReactNode; cor: string }) => (
  <div className="vidro grid size-[clamp(104px,17vh,148px)] place-items-center rounded-xl !bg-white shadow-2" style={{ color: cor }}>
    <svg viewBox="0 0 48 48" className="size-3/5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
  </div>
);

const PARES = [
  {
    de: "A carta", para: "chega em segundos", cor: "#8B1E32",
    antes: <><path d={caixa(25, 30, 150, 92, 1)} /><path d={linha([[25, 30], [100, 84], [175, 30]], 2)} /><path d={linha([[25, 122], [80, 70]], 3) + linha([[175, 122], [120, 70]], 4)} /><path fill="#5C5048" d={elipse(100, 84, 13, 12, 5, 0.2)} /><path opacity=".6" d={hachura(140, 96, 32, 24, 6, 6)} /></>,
    depois: <><path d="M6 9h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H20l-9 8v-8H6a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4z" /><path d="M10 17h20M10 23h12" /></>,
  },
  {
    de: "O mapa", para: "ganhou voz", cor: "#4F6F52",
    antes: <><path d={linha([[20, 36], [74, 22], [128, 38], [182, 24], [182, 118], [128, 132], [74, 116], [20, 130], [20, 36]], 7)} /><path d={linha([[74, 22], [74, 116]], 8) + linha([[128, 38], [128, 132]], 9)} /><path d="M34 60q20-12 34 6t30 8 26-18 44 2M36 100q22-10 46 2t48 2 40-8" opacity=".7" /><path d="M148 52l8 8m0-8l-8 8" stroke="#1F1A17" strokeWidth="2.5" /></>,
    depois: <><path d="M24 44S9 30 9 19a15 15 0 0 1 30 0c0 11-15 25-15 25z" /><circle cx="24" cy="19" r="5" /></>,
  },
  {
    de: "A enciclopédia", para: "virou uma busca", cor: "#2B4C8C",
    antes: <>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={caixa(26 + i * 30, 24 + (i % 2) * 5, 28, 102 - (i % 2) * 5, 10 + i) + linha([[28 + i * 30, 46], [52 + i * 30, 46]], 20 + i) + linha([[28 + i * 30, 54], [52 + i * 30, 54]], 30 + i)} />)}<path opacity=".6" d={hachura(58, 64, 24, 58, 5, 14) + hachura(118, 64, 24, 58, 5, 15)} /><path d={linha([[12, 128], [190, 128]], 16)} /></>,
    depois: <><circle cx="21" cy="21" r="14" /><path d="M31 31l12 12" /></>,
  },
  {
    de: "O disco", para: "virou playlist", cor: "#C2412D",
    antes: <><path d={elipse(100, 76, 60, 58, 17, 0.02)} /><path d={elipse(100, 76, 47, 45, 18, 0.02)} opacity=".6" /><path d={elipse(100, 76, 36, 34, 19, 0.02)} opacity=".6" /><path fill="#5C5048" d={elipse(100, 76, 19, 18, 20, 0.03)} /><path fill="#F5EEE3" d={elipse(100, 76, 3, 3, 21)} /><path d="M172 20l6 46-26 34" stroke="#1F1A17" strokeWidth="2.5" /></>,
    depois: <><path d="M4 12h24M4 21h24M4 30h14" /><path d="M39 10v23c0 8-12 8-12 1s12-6 12-1M39 10c0 5 5 5 6 9" /></>,
  },
];

export function MundoMudou() {
  const ref = useRef<HTMLElement>(null);
  useCena(ref);
  return (
    <section ref={ref} className="cena pergaminho border-t border-pergaminho-escuro" style={{ "--h": "300vh" } as CSSProperties}>
      <div className="palco">
        <div className="tira">
          <div className="flex flex-col justify-center px-5 py-24 lg:w-[calc(580px+max(0px,(100vw-1328px)/2))] lg:py-0 lg:pr-12 lg:pl-[calc(20px+max(0px,(100vw-1328px)/2))]">
            <h2 className="h2">O mundo mudou de formato. <em className="text-rubrika-700">A aula, não.</em></h2>
            <p className="corpo-l mt-6 max-w-[40ch]">
              A música virou playlist. O mapa ganhou voz. A carta chega em segundos. E o aluno ainda recebe o mesmo PDF que todo mundo.
            </p>
          </div>
          {PARES.map((p) => (
            <figure key={p.de} className="grid grid-cols-2 border-t border-pergaminho-escuro lg:w-[340px] lg:grid-cols-1 lg:grid-rows-2 lg:border-t-0 lg:border-l">
              <div className="flex flex-col justify-end gap-5 p-5 lg:p-8">
                <div className="h-[clamp(90px,18vh,150px)]"><Pena>{p.antes}</Pena></div>
                <span className="font-display text-[22px] leading-tight text-sepia lg:text-[28px]">{p.de}</span>
              </div>
              <div className="flex flex-col justify-end gap-5 border-l border-pergaminho-escuro bg-velino p-5 lg:justify-start lg:border-t lg:border-l-0 lg:p-8">
                <App cor={p.cor}>{p.depois}</App>
                <span className="font-display text-[22px] leading-tight text-rubrika-700 italic lg:order-first lg:text-[28px]">{p.para}</span>
              </div>
            </figure>
          ))}
          <figure className="relative flex flex-col justify-center border-t border-pergaminho-escuro px-5 py-16 lg:w-[min(1080px,86vw)] lg:border-t-0 lg:border-l lg:px-14 lg:pt-28 lg:pb-8">
            <figcaption className="flex items-end gap-2 self-end font-mao text-[28px] leading-tight text-minio lg:mr-10 lg:text-[34px]">
              e a sala de aula?
              <svg viewBox="0 0 60 60" className="size-12 translate-y-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 10c22-4 40 8 34 40M30 41l10 11 9-13" /></svg>
            </figcaption>
            <SalaDeAula epoca={4} className="min-h-0 w-full" />
          </figure>
        </div>
      </div>
    </section>
  );
}
