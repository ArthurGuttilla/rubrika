/** Traços de bico de pena: geometria com tremor leve e determinístico (igual no servidor e no cliente). */
function sorteio(seed: number) {
  let a = seed * 7919 + 13;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v: number) => Math.round(v * 10) / 10;

export type Ponto = [number, number];

export function linha(pts: Ponto[], seed = 1, tremor = 1.6) {
  const r = sorteio(seed);
  const j = () => (r() - 0.5) * tremor;
  let d = `M${n(pts[0][0] + j())} ${n(pts[0][1] + j())}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += ` Q${n((x0 + x1) / 2 + j() * 1.6)} ${n((y0 + y1) / 2 + j() * 1.6)} ${n(x1 + j())} ${n(y1 + j())}`;
  }
  return d;
}

export const caixa = (x: number, y: number, w: number, h: number, seed = 1) =>
  linha([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], seed) + "Z";

export function elipse(cx: number, cy: number, rx: number, ry: number, seed = 1, tremor = 0.05) {
  const r = sorteio(seed);
  const pts: Ponto[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * tremor;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  const meio = (a: Ponto, b: Ponto): Ponto => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const ini = meio(pts[9], pts[0]);
  let d = `M${n(ini[0])} ${n(ini[1])}`;
  pts.forEach((p, i) => {
    const m = meio(p, pts[(i + 1) % 10]);
    d += ` Q${n(p[0])} ${n(p[1])} ${n(m[0])} ${n(m[1])}`;
  });
  return d + "Z";
}

/** Hachura inclinada dentro de um retângulo, num único path. */
export function hachura(x: number, y: number, w: number, h: number, passo = 7, seed = 1) {
  const r = sorteio(seed);
  let d = "";
  for (let i = 0; i <= w; i += passo) {
    const topo = y + r() * h * 0.15;
    const base = y + h - r() * h * 0.25;
    d += `M${n(x + i)} ${n(topo)}L${n(x + i - h * 0.12)} ${n(base)}`;
  }
  return d;
}
