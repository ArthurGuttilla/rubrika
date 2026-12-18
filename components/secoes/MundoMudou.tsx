"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useCena } from "@/lib/useCena";
import { useIdioma } from "../Idioma";
import { Nota, Tinta } from "../Tinta";

const Objetos = dynamic(() => import("../tres/Palco3D").then((m) => m.ObjetosDoMundo), { ssr: false });

const ITENS = {
  pt: [["A carta", "chega em segundos"], ["O mapa", "ganhou voz"], ["A enciclopédia", "virou uma busca"], ["O disco", "virou playlist"], ["A aula", "continua igual"]],
  en: [["The letter", "arrives in seconds"], ["The map", "learned to talk"], ["The encyclopedia", "became a search"], ["The record", "became a playlist"], ["The lesson", "stayed the same"]],
} as const;

export function MundoMudou() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  const { l, t } = useIdioma();
  useCena(ref, useCallback((p: number) => setAtivo(Math.min(4, Math.floor(p * 5))), []));
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setAtivo(4); }, []);

  return (
    <section ref={ref} className="cena bg-pergaminho" style={{ "--h": "560vh" } as CSSProperties}>
      <div className="palco">
        <div className="absolute inset-x-0 top-[12%] h-[52%] lg:inset-y-0 lg:right-0 lg:left-[40%] lg:h-full"><Objetos ativo={ativo} /></div>
        <div className="folio relative flex h-full flex-col justify-between pt-24 pb-10 lg:pt-32 lg:pb-14">
          <h2 className="h3 max-w-[22ch]">{t("O mundo inteiro mudou de formato.", "The whole world changed format.")}</h2>
          <div className="grid">
            {ITENS[l].map(([de, para], i) => {
              const fim = i === 4, t = (f: number) => (i + f) / 5;
              return (
                <div key={l + i} aria-hidden={i !== ativo} className="col-start-1 row-start-1 self-end transition-[opacity,translate] duration-500" style={{ opacity: i === ativo ? 1 : 0, translate: i === ativo ? "0 0" : i < ativo ? "0 -40px" : "0 40px" }}>
                  <p className="gigante">
                    <Tinta tipo={fim ? "circulo" : "risco"} grosso={fim ? 10 : 14} de={t(0.26)} dur={0.07} seed={i + 3}>{de}</Tinta>
                  </p>
                  <Nota de={t(0.5)} dur={0.06} className="mt-5 !text-[clamp(40px,5.4vw,88px)] lg:ml-[0.6em]">{para}</Nota>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
