"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useCena } from "@/lib/useCena";
import { useIdioma } from "../Idioma";
import { ObjetosDoMundo as Objetos } from "../Desenhos";
import { Nota, Tinta } from "../Tinta";

const ITENS = {
  pt: [["A carta", "chega em segundos"], ["O mapa", "ganhou voz"], ["A aula", "continua igual"]],
  en: [["The letter", "arrives in seconds"], ["The map", "learned to talk"], ["The lesson", "stayed the same"]],
} as const;
const DESENHOS = [0, 1, 4]; // a carta, o mapa e a aula, na ordem de ObjetosDoMundo
const N = DESENHOS.length;

export function MundoMudou() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  const { l, t } = useIdioma();
  useCena(ref, useCallback((p: number) => setAtivo(Math.min(N - 1, Math.floor(p * N))), []));
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setAtivo(N - 1); }, []);

  return (
    <section ref={ref} className="cena bg-pergaminho" style={{ "--h": "376vh" } as CSSProperties}>
      <div className="palco">
        <div className="absolute inset-x-0 top-[12%] h-[52%] lg:inset-y-0 lg:right-0 lg:left-[40%] lg:h-full"><Objetos ativo={DESENHOS[ativo]} /></div>
        <div className="folio relative flex h-full flex-col justify-between pt-24 pb-10 lg:pt-32 lg:pb-14">
          <h2 className="h3 max-w-[22ch]">{t("O mundo inteiro mudou de formato.", "The whole world changed format.")}</h2>
          <div className="grid">
            {ITENS[l].map(([de, para], i) => {
              const fim = i === N - 1, t = (f: number) => (i + f) / N;
              return (
                <div key={l + i} aria-hidden={i !== ativo} className="col-start-1 row-start-1 self-end transition-[opacity,translate] duration-500" style={{ opacity: i === ativo ? 1 : 0, translate: i === ativo ? "0 0" : i < ativo ? "0 -40px" : "0 40px" }}>
                  <p className="gigante">
                    <Tinta tipo={fim ? "circulo" : "risco"} grosso={fim ? 10 : 14} de={t(0.26)} dur={0.35 / N} seed={DESENHOS[i] + 3}>{de}</Tinta>
                  </p>
                  <Nota de={t(0.5)} dur={0.3 / N} className="mt-5 !text-[clamp(40px,5.4vw,88px)] lg:ml-[0.6em]">{para}</Nota>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
