"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { CABECAS_2026, enquadra, EPOCAS, foto } from "@/lib/epocas";
import { useCena } from "@/lib/useCena";
import { useIdioma } from "../Idioma";
import { circula } from "./Hero";
import { Escrita, Tinta, Tracos } from "../Tinta";

const hoje = EPOCAS[4];
const MESTRE = circula(hoje.mestre, hoje.prop, 6, 6);
const CABECAS = CABECAS_2026.map((c, i) => circula(c, hoje.prop, 40 + i, 6));
const r = (de: number, dur: number) => ({ "--de": de, "--dur": dur }) as CSSProperties;

export function AteAgora() {
  const ref = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  useCena(ref);
  const { t } = useIdioma();

  useEffect(() => {
    const el = palco.current!;
    const ro = new ResizeObserver(() => {
      const q = enquadra(el.clientWidth, el.clientHeight, hoje.prop, [0.45, 0.6]);
      el.querySelectorAll<HTMLElement>("[data-cobre]").forEach((n) => { n.style.cssText = `position:absolute;left:0;top:0;width:${q.w}px;height:${q.h}px;max-width:none;transform:translate(${q.x}px,${q.y}px)`; });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={ref} className="cena noite" style={{ "--h": "380vh" } as CSSProperties}>
      <div className="palco grid place-items-center">
        <div ref={palco} className="absolute inset-0 overflow-hidden" style={{ transform: "scale(calc(1.14 - var(--p) * 0.14))" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-cobre src={foto(2026)} alt="" loading="lazy" className="size-full object-cover" />
          <div className="absolute inset-0 bg-noite/60" />
          <div className="ramp absolute inset-0 bg-noite" style={{ ...r(0.36, 0.12), opacity: "calc(var(--a) * 0.6)" }} />
          <div className="ramp absolute inset-0" style={{ ...r(0.36, 0.1), opacity: "calc(1 - var(--a))" }}>
          <svg data-cobre aria-hidden viewBox={`0 0 1000 ${1000 / hoje.prop}`} className="overflow-visible">
            <g className="ramp" style={r(0.04, 0.12)}><Tracos tracos={MESTRE} /></g>
            {CABECAS.map((t, i) => <g key={i} className="ramp" style={r(0.12 + i * 0.035, 0.07)}><Tracos tracos={t} /></g>)}
          </svg>
          </div>
        </div>
        <h2 className="gigante relative px-5 text-center baixa:!text-[13svh] baixa:pt-[7svh]">
          {t("A sala de aula", "The classroom")}<br />
          <del className="no-underline"><Tinta key={t("pt", "en")} tipo="risco" grosso={17} de={0.34} dur={0.14}>{t("nunca mudou", "never changed")}</Tinta></del>{" "}
          <ins className="mx-auto mt-[-0.06em] block w-[min(88vw,8.2em)] no-underline"><Escrita texto={t("até agora", "until now")} de={0.48} dur={0.24} grosso={11} className="w-full" /></ins>
        </h2>
        <div aria-hidden className="inunda ramp absolute inset-0 bg-viva" style={r(0.8, 0.14)} />
        <div aria-hidden className="inunda ramp absolute inset-0 bg-noite" style={r(0.88, 0.12)} />
      </div>
    </section>
  );
}
