"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * Sinais da marca: cada formato desenhado só com barras (o conteúdo) e um ponto vermelho (o que ganha vida).
 * Tudo numa caixa de 40 x 40. `p` é onde o ponto pousa: [x, y, raio].
 */
type Sinal = { barras: ReactNode; p: [number, number, number]; gesto: string };
const B = { rx: 1 };
export const SINAIS: Sinal[] = [
  { gesto: "salta", p: [27.5, 13, 6.8], barras: <rect {...B} x="10" y="6" width="8.800" height="28" /> },
  { gesto: "onda", p: [33, 20, 4.6], barras: <><circle className="sinal-onda" cx="7" cy="20" r="4.600" /><circle className="sinal-onda" style={{ animationDelay: ".15s" }} cx="20" cy="20" r="4.600" /></> },
  { gesto: "salta", p: [33.5, 9, 4.6], barras: <><rect {...B} x="3" y="7" width="15" height="23" opacity=".45" /><rect {...B} className="sinal-vira" x="11" y="12" width="15" height="23" /></> },
  { gesto: "desce", p: [6, 9.2, 4], barras: <><rect {...B} x="14" y="7" width="23" height="4.500" /><rect {...B} x="14" y="17.700" width="16" height="4.500" /><rect {...B} x="14" y="28.500" width="20" height="4.500" /></> },
  { gesto: "onda", p: [34.5, 20, 4.4], barras: <>{[16, 28, 20, 24].map((h, i) => <rect key={i} {...B} className="sinal-som" style={{ animationDelay: `${-i * 0.35}s` }} x={2 + i * 7} y={20 - h / 2} width="4" height={h} />)}</> },
  { gesto: "corre", p: [9, 20, 5.4], barras: <rect {...B} x="3" y="18" width="34" height="4" /> },
];

/** Um sinal. Com `ponto={false}` fica só a parte das barras, para o ponto viajante pousar em cima. */
export function Sinal({ n, vivo = false, ponto = true, className = "" }: { n: number; vivo?: boolean; ponto?: boolean; className?: string }) {
  const { barras, p: [cx, cy, r], gesto } = SINAIS[n];
  return (
    <svg viewBox="0 0 40 40" aria-hidden fill="currentColor" className={`overflow-visible ${vivo ? "sinal-vivo" : ""} ${className}`}>
      {barras}
      {ponto && <circle cx={cx} cy={cy} r={r} className={`text-viva ${vivo ? `ponto-${gesto}` : ""}`} />}
    </svg>
  );
}

/** Lista em que um único ponto vermelho pula de sinal em sinal. Os itens precisam conter um `[data-sinal]`. */
export function PontoViajante({ ativo }: { ativo: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; d: number } | null>(null);
  const { p, gesto } = SINAIS[ativo];
  useLayoutEffect(() => {
    const lista = ref.current!.parentElement!;
    const mede = () => {
      const s = lista.querySelector<HTMLElement>(`[data-sinal="${ativo}"]`);
      if (!s?.offsetWidth) return;
      const a = lista.getBoundingClientRect(), b = s.getBoundingClientRect(), k = b.width / 40;
      setPos({ x: b.left - a.left + (p[0] - p[2]) * k, y: b.top - a.top + (p[1] - p[2]) * k, d: p[2] * 2 * k });
    };
    mede();
    const ro = new ResizeObserver(mede);
    ro.observe(lista);
    return () => ro.disconnect();
  }, [ativo, p]);
  return (
    <li ref={ref} aria-hidden className="ponto-viaja pointer-events-none absolute top-0 left-0" style={pos ? { width: pos.d, height: pos.d, transform: `translate(${pos.x}px, ${pos.y}px)` } : { opacity: 0 }}>
      <i key={ativo} className={`ponto-pouso ponto-${gesto} block size-full rounded-full bg-viva`} />
    </li>
  );
}

/** Três pontos de conversa, para esperas curtas. */
export function Esperando() {
  return <span aria-hidden className="inline-flex items-center gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="sinal-onda size-2 rounded-full bg-current" style={{ animationDelay: `${i * 0.15}s` }} />)}</span>;
}
