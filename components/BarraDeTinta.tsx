"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { curva, type P } from "@/lib/tinta";

const LARG = 24; // faixa de toque e de desenho, em px
const MEIO = LARG / 2;
const MARGEM = 12;

function rnd(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Amostra = { x: number; y: number; nx: number; ny: number; e: number; d: number; s: number };

/** Linha de rubrica feita à mão: balanço irregular, pressão que varia e bordas ásperas. */
function rubrica(alt: number) {
  const r = rnd(1771);
  const fase = [r() * 6.3, r() * 6.3, r() * 6.3];
  const total = alt - MARGEM * 2;
  // poucos pontos de controle com balanço de mão; a curva faz o resto
  const ctrl: P[] = [];
  const n = Math.max(8, Math.round(total / 60));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const onda = Math.sin(t * 5.1 + fase[0]) * 4.2 + Math.sin(t * 13.7 + fase[1]) * 2 + Math.sin(t * 2.2 + fase[2]) * 2.6;
    const solta = i === 0 ? -2.5 : i === n ? 2 : (r() - 0.5) * 2.4;
    ctrl.push([MEIO + onda * Math.min(1, t * 6, (1 - t) * 8 + 0.4) + solta, MARGEM + total * t + (r() - 0.5) * 6 * (i && i < n ? 1 : 0)]);
  }
  const c = curva(ctrl, 8);
  const seca = (u: number) => Math.pow((u * 3.2) % 1, 1.4);
  const am: Amostra[] = [];
  let s = 0, larg = 2;
  for (let i = 0; i < c.length; i++) {
    const [x0, y0] = c[Math.max(0, i - 1)], [x1, y1] = c[Math.min(c.length - 1, i + 1)];
    const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy) || 1;
    if (i) s += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    const t = i / (c.length - 1);
    // pena de ponta chata (mais grossa na diagonal) + pressão que respira ao longo da descida
    const angulo = 0.55 + 0.45 * Math.abs(Math.sin(Math.atan2(dy, dx) - -0.7));
    const pressao = 0.78 + 0.22 * Math.sin(t * 9.3 + fase[1]) + 0.12 * Math.sin(t * 23 + fase[0]);
    const alvo = 6.4 * angulo * pressao * Math.min(1, 0.35 + t * 30);
    larg += (alvo - larg) * 0.35;
    // bordas ásperas: cada lado treme por conta própria
    const falha = seca(t) * 0.6; // onde a pena seca, a borda se desfaz
    am.push({ x: c[i][0], y: c[i][1], nx: -dy / m, ny: dx / m, e: larg / 2 + (r() - 0.5) * 0.9 - r() * falha, d: larg / 2 + (r() - 0.5) * 0.9 - r() * falha, s });
  }
  return { am, comp: s };
}

/** Arranhados: fios finos sem tinta, mais densos onde a pena vai secando antes de "molhar" de novo. */
function arranhados({ am, comp }: { am: Amostra[]; comp: number }) {
  const r = rnd(42);
  const seca = (s: number) => Math.pow(((s / comp) * 3.2) % 1, 1.5);
  const fios: { d: string; o: number; w: number }[] = [];
  for (let k = 0; k < 8; k++) {
    const pos = -0.7 + (1.4 * (k + r() * 0.7)) / 8;
    let d = "", i = 0;
    while (i < am.length - 1) {
      const passo = 3 + Math.floor(r() * 18);
      const fim = Math.min(am.length - 1, i + passo);
      if (r() < 0.1 + 0.55 * seca(am[i].s)) {
        for (let j = i; j <= fim; j++) {
          const a = am[j], lado = pos < 0 ? a.e : a.d;
          d += `${j === i ? "M" : "L"}${(a.x + a.nx * lado * pos).toFixed(1)} ${(a.y + a.ny * lado * pos).toFixed(1)}`;
        }
      }
      i = fim + 2 + Math.floor(r() * 8);
    }
    fios.push({ d, o: 0.6 + r() * 0.4, w: 0.35 + r() * 0.55 });
  }
  return fios;
}

/** Contorno da tinta só até o ponto `ate` do comprimento, com a ponta exata onde a gota fica. */
function contorno(am: Amostra[], ate: number) {
  let k = 1;
  while (k < am.length && am[k].s < ate) k++;
  const pts = am.slice(0, k);
  if (k < am.length) {
    const a = am[k - 1], b = am[k], f = (ate - a.s) / (b.s - a.s || 1);
    const mix = (u: number, v: number) => u + (v - u) * f;
    pts.push({ x: mix(a.x, b.x), y: mix(a.y, b.y), nx: mix(a.nx, b.nx), ny: mix(a.ny, b.ny), e: mix(a.e, b.e), d: mix(a.d, b.d), s: ate });
  }
  const ponta = pts[pts.length - 1];
  const esq = pts.map((a) => `${(a.x + a.nx * a.e).toFixed(1)} ${(a.y + a.ny * a.e).toFixed(1)}`);
  const dir = pts.map((a) => `${(a.x - a.nx * a.d).toFixed(1)} ${(a.y - a.ny * a.d).toFixed(1)}`).reverse();
  return { d: `M${esq.join("L")}L${dir.join("L")}Z`, ponta };
}

/**
 * Substitui a barra de rolagem: uma rubrica de pena que desce do topo e chega ao fim junto com a página.
 * Clicar ou arrastar na faixa leva ao ponto correspondente, como numa barra comum.
 */
export function BarraDeTinta() {
  const tinta = useRef<SVGPathElement>(null);
  const gota = useRef<SVGEllipseElement>(null);
  const [alt, setAlt] = useState(0);

  useEffect(() => {
    const medir = () => setAlt(innerHeight);
    medir();
    addEventListener("resize", medir);
    return () => removeEventListener("resize", medir);
  }, []);

  const linha = useMemo(() => (alt ? rubrica(alt) : null), [alt]);
  const fios = useMemo(() => (linha ? arranhados(linha) : []), [linha]);

  useEffect(() => {
    if (!linha) return;
    let pedido = 0, ultimo = -1;
    const pinta = () => {
      pedido = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (Math.abs(p - ultimo) < 0.0005) return;
      ultimo = p;
      const { d, ponta } = contorno(linha.am, Math.max(0.5, p * linha.comp));
      tinta.current?.setAttribute("d", d);
      const g = gota.current;
      if (g) {
        // a gota é a tinta acumulada na ponta da pena, alongada no sentido do traço
        const raio = Math.max(ponta.e, ponta.d);
        g.setAttribute("cx", ponta.x.toFixed(1));
        g.setAttribute("cy", ponta.y.toFixed(1));
        g.setAttribute("rx", (raio * 1.15).toFixed(2));
        g.setAttribute("ry", (raio * 1.45).toFixed(2));
        g.style.opacity = p > 0.004 ? "1" : "0";
      }
    };
    const agenda = () => { if (!pedido) pedido = requestAnimationFrame(pinta); };
    pinta();
    addEventListener("scroll", agenda, { passive: true });
    const ro = new ResizeObserver(() => { ultimo = -1; agenda(); }); // a página cresce, por exemplo, quando a lista de benefícios abre
    ro.observe(document.body);
    return () => { removeEventListener("scroll", agenda); ro.disconnect(); cancelAnimationFrame(pedido); };
  }, [linha]);

  const arrasta = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const p = Math.min(1, Math.max(0, (e.clientY - MARGEM) / (innerHeight - MARGEM * 2)));
    scrollTo({ top: p * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" });
  };

  const trilho = linha && contorno(linha.am, linha.comp).d;

  return (
    <div aria-hidden onPointerDown={arrasta} onPointerMove={arrasta} className="barra-tinta fixed inset-y-0 right-0 z-[70] cursor-pointer touch-none [@media(pointer:coarse)]:pointer-events-none" style={{ width: LARG }}>
      {linha && (
        <svg width={LARG} height={alt} className="pointer-events-none block overflow-visible">
          <defs>
            <mask id="barra-arranhada" maskUnits="userSpaceOnUse" x="-20" y="-20" width={LARG + 40} height={alt + 40}>
              <rect x="-20" y="-20" width={LARG + 40} height={alt + 40} fill="#fff" />
              {fios.map((f, i) => <path key={i} d={f.d} fill="none" stroke="#000" strokeOpacity={f.o} strokeWidth={f.w} strokeLinecap="round" />)}
            </mask>
          </defs>
          {/* o caminho que a tinta ainda vai percorrer, quase invisível */}
          <path d={trilho!} className="fill-pena/12" />
          <g mask="url(#barra-arranhada)" fill="var(--tinta-viva)">
            <path ref={tinta} />
            <ellipse ref={gota} style={{ opacity: 0 }} />
          </g>
        </svg>
      )}
    </div>
  );
}
