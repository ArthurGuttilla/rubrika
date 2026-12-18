"use client";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { escrever, gesto, traco, type Tipo, type Traco } from "@/lib/tinta";

/** Desenha traços em sequência conforme --a vai de 0 a 1. */
export function Tracos({ tracos, cor = "var(--tinta-viva)", cores }: { tracos: Traco[]; cor?: string; cores?: string[] }) {
  const id = useId().replace(/\W/g, "");
  const total = tracos.reduce((s, t) => s + t.comprimento, 0) || 1;
  let ja = 0;
  return (
    <>
      {tracos.map((t, i) => {
        const de = ja / total;
        ja += t.comprimento;
        const ate = ja / total;
        return (
          <g key={i}>
            <mask id={`${id}${i}`} maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="12000" height="12000">
              <path d={t.eixo} pathLength={1} className="pena-eixo" strokeWidth={t.mascara} style={{ "--s": de.toFixed(4), "--e": (ate - de).toFixed(4) } as CSSProperties} />
              {t.arranhos.map((a, k) => <path key={k} d={a.d} fill="none" stroke="#000" strokeOpacity={a.o} strokeWidth={a.w} strokeLinecap="round" />)}
            </mask>
            <path d={t.forma} fill={cores?.[i] ?? cor} mask={`url(#${id}${i})`} />
          </g>
        );
      })}
    </>
  );
}

/** Dispara --a:1 quando o elemento entra na tela. Com `de`/`dur`, quem manda é o --p da cena. */
export function useVista<T extends Element>(ligado: boolean) {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !ligado) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect(); } }, { rootMargin: "0px 0px -22% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ligado]);
  return [ref, visto] as const;
}

export type Tempo = { de?: number; dur?: number; atraso?: number; ms?: number };
const estiloTempo = ({ de, dur = 0.1, atraso = 0, ms = 900 }: Tempo) =>
  (de === undefined ? { transitionDelay: `${atraso}ms`, transitionDuration: `${ms}ms` } : { "--de": de, "--dur": dur }) as CSSProperties;

/** Marca um elemento da página medindo o tamanho real dele. Com `passar`, o traço só aparece sob o cursor ou foco. */
export function Tinta({ tipo, children, className = "", grosso = 7, fino, cor, seed = 1, passar, ...tempo }: { tipo: Tipo; passar?: boolean; children?: ReactNode; className?: string; grosso?: number; fino?: number; cor?: string; seed?: number } & Tempo) {
  const porCena = tempo.de !== undefined;
  const [ref, visto] = useVista<HTMLSpanElement>(!porCena && !passar);
  const [t, setT] = useState<[number, number]>([0, 0]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setT([el.offsetWidth, el.offsetHeight]));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  const tracos = useMemo(() => {
    if (!t[0]) return [];
    const g = Math.min(grosso, 2.4 + t[1] * 0.085); // a pena acompanha o tamanho do texto
    return gesto(tipo, t[0], t[1], seed).map((p, i) => traco(p, { grosso: g, fino: fino ?? g * 0.28, seed: seed + i }));
  }, [tipo, t, grosso, fino, seed]);
  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {children}
      <svg aria-hidden className={`pointer-events-none absolute inset-0 size-full overflow-visible ${passar ? "solta passa" : porCena ? "ramp" : `solta ${visto ? "on" : ""}`}`} style={estiloTempo(tempo)}>
        <Tracos tracos={tracos} cor={cor} />
      </svg>
    </span>
  );
}

/** Palavra escrita à mão, letra por letra, na ordem em que a pena passaria. */
export function Escrita({ texto, className = "", cor, grosso, ...tempo }: { texto: string; className?: string; cor?: string; grosso?: number } & Tempo) {
  const porCena = tempo.de !== undefined;
  const [ref, visto] = useVista<SVGSVGElement>(!porCena);
  // A letra cursiva fica lisa, sem arranhados, para ler bem.
  const { tracos, largura } = useMemo(() => {
    const e = escrever(texto, grosso ? { grosso } : {});
    return { ...e, tracos: e.tracos.map((t) => ({ ...t, arranhos: [] })) };
  }, [texto, grosso]);
  return (
    <svg ref={ref} role="img" aria-label={texto} viewBox={`-6 0 ${largura + 34} 152`} className={`overflow-visible ${className} ${porCena ? "ramp" : `solta ${visto ? "on" : ""}`}`} style={estiloTempo(tempo)}>
      <Tracos tracos={tracos} cor={cor} />
    </svg>
  );
}

/** Nota de margem em letra de mão, revelada da esquerda para a direita. */
export function Nota({ children, className = "", ...tempo }: { children: ReactNode; className?: string } & Tempo) {
  const porCena = tempo.de !== undefined;
  const [ref, visto] = useVista<HTMLSpanElement>(!porCena);
  return (
    <span ref={ref} className={`nota ${className} ${porCena ? "ramp" : `solta ${visto ? "on" : ""}`}`} style={estiloTempo(tempo)}>
      <span className="nota-corpo">{children}</span>
    </span>
  );
}
