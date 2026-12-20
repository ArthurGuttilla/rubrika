"use client";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { BALOES, CARTA, CARTEIRA, CLAQUETE, DESENHOS_BLOG, DISCO, DOCUMENTO, FLASHCARDS, FONE, LACRE, LIVROS, MAPA, QUIZ, TINTEIROS, type DesenhoBlog, type Figura } from "@/lib/desenhos";
import { traco } from "@/lib/tinta";
import { Tracos, useVista } from "./Tinta";

type Tema = "claro" | "escuro";
const CORES: Record<Tema, Record<string, string>> = {
  claro: { tinta: "#1F1A17", viva: "#c8152f", suave: "#8a7f75", papel: "#FBF8F3", fundo: "#F5EEE3", vinho: "#8B1E32", sepia: "#8a7f75", creme: "#F2E8D8" },
  escuro: { tinta: "#F5EEE3", viva: "#f02a49", suave: "rgba(245,238,227,.5)", papel: "#F5EEE3", fundo: "#120d0c", vinho: "#8B1E32", sepia: "#5C5048", creme: "#F2E8D8" },
};

/**
 * Uma figura a tinta que se desenha sozinha: os traços de pena seguem a ordem do gesto
 * e as manchas de cor entram depois, como aguada. `modo="pronto"` mostra a figura já terminada.
 */
export function Desenho({ fig, tema = "claro", modo = "desenha", ms = 1700, className = "" }: { fig: Figura; tema?: Tema; modo?: "desenha" | "espera" | "pronto"; ms?: number; className?: string }) {
  const cores = CORES[tema];
  const tracos = useMemo(() => fig.linhas.map((l, i) => { const g = l.g ?? 3.4; return traco(l.pts, { grosso: g, fino: g * 0.32, seed: i + 7, passos: 8 }); }), [fig]);
  const tintas = useMemo(() => fig.linhas.map((l) => cores[l.cor ?? "tinta"]), [fig, cores]);
  return (
    <svg viewBox="0 0 400 300" aria-hidden className={`overflow-visible ${modo === "pronto" ? "desenho-pronto" : modo === "espera" ? "desenho espera" : "desenho"} ${className}`} style={{ "--ms": `${ms}ms` } as CSSProperties}>
      {fig.manchas?.map((m, i) => (
        <path key={i} d={m.d} fill={cores[m.cor]} style={{ opacity: `clamp(0, calc((var(--a, 1) - ${m.de ?? 0.62}) * 6), ${m.o ?? 1})` }} />
      ))}
      <Tracos tracos={tracos} cores={tintas} />
    </svg>
  );
}

/** Mostra uma figura por vez: a anterior sobe e some, a nova se desenha no lugar. */
function Troca({ figs, ativo, tema }: { figs: Figura[]; ativo: number; tema: Tema }) {
  const [ref, visto] = useVista<HTMLDivElement>(true);
  const [saindo, setSaindo] = useState<number | null>(null);
  const ultimo = useRef(ativo);
  useEffect(() => {
    if (ultimo.current === ativo) return;
    setSaindo(ultimo.current);
    ultimo.current = ativo;
    const id = setTimeout(() => setSaindo(null), 600);
    return () => clearTimeout(id);
  }, [ativo]);
  return (
    <div ref={ref} aria-hidden className="relative size-full">
      <div className="flutua absolute inset-[6%]">
        {saindo !== null && saindo !== ativo && <Desenho key={"sai" + saindo} fig={figs[saindo]} tema={tema} modo="pronto" className="desenho-sai absolute inset-0 size-full" />}
        <Desenho key={ativo} fig={figs[ativo]} tema={tema} modo={visto ? "desenha" : "espera"} className="absolute inset-0 size-full" />
      </div>
    </div>
  );
}

const MUNDO = [CARTA, MAPA, LIVROS, DISCO, CARTEIRA];
const FORMAS = [DOCUMENTO, BALOES, FLASHCARDS, QUIZ, FONE, CLAQUETE];

export function ObjetosDoMundo({ ativo }: { ativo: number }) { return <Troca figs={MUNDO} ativo={ativo} tema="claro" />; }
export function ObjetosDeFormato({ ativo }: { ativo: number }) { return <Troca figs={FORMAS} ativo={ativo} tema="escuro" />; }

/** Figura única que se desenha quando entra na tela. */
function Cena({ fig, className = "", ms }: { fig: Figura; className?: string; ms?: number }) {
  const [ref, visto] = useVista<HTMLDivElement>(true);
  return <div ref={ref} aria-hidden className={`size-full ${className}`}><Desenho fig={fig} modo={visto ? "desenha" : "espera"} ms={ms} className="size-full" /></div>;
}
export function CenaLacre() { return <Cena fig={LACRE} className="flutua p-[6%]" ms={2000} />; }
export function CenaTinteiros({ pulo }: { pulo?: boolean }) { return <Cena fig={TINTEIROS} className={pulo ? "pula" : ""} ms={2200} />; }

const FUNDO_BLOG: Record<DesenhoBlog, [string, Tema]> = { engrenagens: ["bg-rubrika-100", "claro"], degraus: ["bg-white", "claro"], capelo: ["bg-rubrika-100", "claro"], farol: ["bg-white", "claro"], ava: ["bg-rubrika-100", "claro"], sala: ["bg-noite", "escuro"], presente: ["bg-white", "claro"], xadrez: ["bg-white", "claro"] };
/** Ilustração de um texto do blog, numa moldura com a cor da marca. */
export function CapaBlog({ nome, className = "" }: { nome: DesenhoBlog; className?: string }) {
  const [ref, visto] = useVista<HTMLDivElement>(true);
  const [cor, tema] = FUNDO_BLOG[nome];
  return (
    <div ref={ref} aria-hidden className={`grid grid-cols-[100%] grid-rows-[100%] place-items-center overflow-hidden rounded-lg p-[6%] ${cor} ${className}`}>
      <Desenho fig={DESENHOS_BLOG[nome]} tema={tema} modo={visto ? "desenha" : "espera"} ms={2000} className="size-full" />
    </div>
  );
}
