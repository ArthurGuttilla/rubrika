/**
 * Tinta de pena: cada traço é uma linha central (eixo) engrossada como uma pena de ponta chata,
 * cuja espessura depende da direção do movimento. O eixo também serve de máscara para "escrever" o traço.
 */
export type P = [number, number];
/** `arranhos`: fios finos sem tinta ao longo do traço, como na barra de rolagem, onde a pena vai secando. */
export type Arranho = { d: string; w: number; o: number };
export type Traco = { forma: string; eixo: string; comprimento: number; mascara: number; arranhos: Arranho[] };

const f = (n: number) => Math.round(n * 10) / 10;

function rnd(seed: number) {
  let a = (seed * 2654435761) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Catmull-Rom: transforma poucos pontos numa curva contínua. */
export function curva(pts: P[], passos = 14): P[] {
  const s: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, d] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    for (let k = 0; k < passos; k++) {
      const t = k / passos, t2 = t * t, t3 = t2 * t;
      const g = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3);
      s.push([g(0), g(1)]);
    }
  }
  s.push(pts[pts.length - 1]);
  return s;
}

export function traco(pts: P[], { grosso = 7, fino = 1.6, pena = -0.7, seed = 1, passos = 14 } = {}): Traco {
  const c = curva(pts, passos);
  const r = rnd(seed);
  const esq: P[] = [], dir: P[] = [];
  const am: { x: number; y: number; nx: number; ny: number; e: number; d: number; t: number }[] = [];
  const fase = r() * 6.3;
  let comp = 0, larg = fino;
  for (let i = 0; i < c.length; i++) {
    const [x0, y0] = c[Math.max(0, i - 1)], [x1, y1] = c[Math.min(c.length - 1, i + 1)];
    const dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy) || 1;
    if (i) comp += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    const t = i / (c.length - 1);
    const ponta = Math.min(1, t / 0.05, (1 - t) / 0.12);
    // pressão que respira ao longo do gesto, como na barra lateral
    const pressao = 0.86 + 0.14 * Math.sin(t * 7.3 + fase);
    const alvo = (fino + (grosso - fino) * Math.abs(Math.sin(Math.atan2(dy, dx) - pena))) * (0.25 + 0.75 * ponta) * pressao * (0.93 + r() * 0.14);
    larg += (alvo - larg) * 0.45;
    // bordas ásperas: cada lado treme por conta própria, mais onde a pena seca
    const seca = Math.pow((t * 2.4 + fase * 0.1) % 1, 1.5);
    const e = larg * 0.5 * (1 + (r() - 0.5) * 0.16 - r() * seca * 0.14);
    const di = larg * 0.5 * (1 + (r() - 0.5) * 0.16 - r() * seca * 0.14);
    const nx = -dy / m, ny = dx / m;
    esq.push([c[i][0] + nx * e, c[i][1] + ny * e]);
    dir.push([c[i][0] - nx * di, c[i][1] - ny * di]);
    am.push({ x: c[i][0], y: c[i][1], nx, ny, e, d: di, t: seca });
  }
  // Arranhados: fios finos sem tinta, interrompidos, mais densos onde a pena vai secando.
  const arranhos: Arranho[] = [];
  const fios = Math.max(3, Math.min(8, Math.round(grosso * 0.7)));
  for (let k = 0; k < fios; k++) {
    const pos = -0.72 + (1.44 * (k + r() * 0.7)) / fios;
    let dd = "", i = 0;
    while (i < am.length - 1) {
      const fim = Math.min(am.length - 1, i + 3 + Math.floor(r() * 14));
      if (r() < 0.12 + 0.55 * am[i].t) {
        for (let j = i; j <= fim; j++) {
          const a = am[j], lado = pos < 0 ? a.e : a.d;
          dd += `${j === i ? "M" : "L"}${f(a.x + a.nx * lado * pos)} ${f(a.y + a.ny * lado * pos)}`;
        }
      }
      i = fim + 2 + Math.floor(r() * 7);
    }
    if (dd) arranhos.push({ d: dd, w: Math.max(0.35, grosso * (0.05 + r() * 0.07)), o: 0.55 + r() * 0.45 });
  }
  const d = (ps: P[]) => ps.map((p, i) => `${i ? "L" : "M"}${f(p[0])} ${f(p[1])}`).join("");
  return { forma: `${d([...esq, ...dir.reverse()])}Z`, eixo: d(c), comprimento: comp, mascara: grosso * 2.4, arranhos };
}

export type Tipo = "circulo" | "sublinhado" | "duplo" | "risco" | "rabisco" | "colchete" | "visto" | "seta";

/** Gera os pontos de cada gesto para um elemento de w x h pixels. */
export function gesto(tipo: Tipo, w: number, h: number, seed = 1): P[][] {
  const r = rnd(seed + 41);
  const j = (n: number) => (r() - 0.5) * n;
  switch (tipo) {
    case "circulo": {
      const rx = w / 2 + Math.min(26, 8 + w * 0.06), ry = h / 2 + Math.min(26, 8 + h * 0.16);
      const pts: P[] = [];
      for (let i = 0; i <= 17; i++) {
        const a = -2.3 + (i / 17) * Math.PI * 2.28, k = 0.95 + (i / 17) * 0.11;
        pts.push([w / 2 + Math.cos(a) * rx * k + j(rx * 0.035), h / 2 + Math.sin(a) * ry * k + j(ry * 0.05)]);
      }
      return [pts];
    }
    case "sublinhado":
      return [[[-w * 0.02, h + 3 + j(4)], [w * 0.28, h + j(5)], [w * 0.62, h + 5 + j(4)], [w * 1.03, h - 3 + j(4)]]];
    case "duplo":
      return [[[-w * 0.02, h * 1.05 + 1], [w * 0.4, h * 1.05 - 1 + j(3)], [w * 1.03, h * 1.05 - 4], [w * 1.035, h * 1.05 + 2], [w * 0.6, h * 1.05 + 8 + j(3)], [w * 0.2, h * 1.05 + 12]]];
    case "risco":
      return [
        [[-w * 0.03, h * 0.62], [w * 0.3, h * 0.5 + j(6)], [w * 0.7, h * 0.56 + j(6)], [w * 1.03, h * 0.42]],
        [[w * 1.01, h * 0.6], [w * 0.66, h * 0.66 + j(6)], [w * 0.3, h * 0.62 + j(6)], [w * 0.02, h * 0.74]],
      ];
    case "rabisco": {
      const n = Math.max(6, Math.round(w / (h * 0.28)));
      return [Array.from({ length: n + 1 }, (_, i): P => [(i / n) * w + j(6), i % 2 ? h * 0.82 + j(h * 0.12) : h * 0.24 + j(h * 0.12)])];
    }
    case "colchete":
      return [[[w * 0.9, 0], [w * 0.3, h * 0.03], [w * 0.36, h * 0.3], [w * 0.4, h * 0.45], [0, h * 0.5], [w * 0.4, h * 0.55], [w * 0.36, h * 0.72], [w * 0.3, h * 0.97], [w * 0.9, h]]];
    case "visto":
      return [[[0, h * 0.55], [w * 0.16, h * 0.68], [w * 0.34, h * 0.96], [w * 0.6, h * 0.46], [w, 0]]];
    case "seta":
      return [
        [[0, h * 0.06], [w * 0.4, 0], [w * 0.82, h * 0.3], [w * 0.9, h * 0.94]],
        [[w * 0.66, h * 0.72], [w * 0.8, h * 0.86], [w * 0.91, h], [w * 0.97, h * 0.84], [w * 1.08, h * 0.66]],
      ];
  }
}

/** Letra cursiva desenhada traço a traço: base em y=100, altura-x em y=50. */
const LETRAS: Record<string, { larg: number; liga: P[]; extra?: P[][] }> = {
  a: { larg: 50, liga: [[36, 57], [22, 50], [7, 64], [5, 86], [16, 99], [30, 88], [38, 58], [36, 86], [42, 99], [50, 92]] },
  t: { larg: 38, liga: [[4, 76], [16, 40], [22, 6], [17, 58], [17, 90], [26, 99], [38, 90]], extra: [[[-2, 43], [16, 39], [40, 36]]] },
  é: { larg: 42, liga: [[6, 82], [24, 74], [31, 59], [21, 49], [9, 62], [7, 84], [18, 99], [32, 95], [44, 84]], extra: [[[19, 33], [27, 22], [38, 8]]] },
  g: { larg: 50, liga: [[37, 57], [22, 50], [7, 65], [6, 86], [17, 97], [31, 86], [39, 56], [38, 98], [34, 132], [18, 146], [5, 134], [18, 114], [50, 90]] },
  o: { larg: 46, liga: [[27, 52], [10, 60], [6, 82], [18, 99], [34, 88], [36, 64], [26, 52], [34, 61], [47, 57]] },
  r: { larg: 36, liga: [[4, 55], [13, 46], [17, 57], [14, 97], [16, 72], [25, 54], [36, 53]] },
  u: { larg: 48, liga: [[4, 62], [11, 51], [9, 78], [13, 96], [24, 97], [33, 78], [36, 51], [35, 82], [39, 98], [48, 92]] },
  n: { larg: 48, liga: [[3, 64], [11, 51], [14, 64], [12, 99], [15, 72], [25, 53], [35, 55], [37, 76], [37, 92], [48, 98]] },
  i: { larg: 24, liga: [[2, 72], [11, 51], [10, 86], [15, 99], [24, 93]], extra: [[[11, 31], [13, 28], [14, 32]]] },
  l: { larg: 28, liga: [[2, 82], [16, 52], [23, 22], [18, 4], [10, 16], [9, 64], [10, 92], [18, 99], [28, 92]] },
  w: { larg: 62, liga: [[4, 56], [8, 82], [16, 99], [26, 86], [30, 58], [33, 86], [42, 99], [52, 84], [54, 54], [49, 60], [62, 54]] },
};

export function escrever(texto: string, opc: { grosso?: number; fino?: number } = {}) {
  const tracos: Traco[] = [];
  let x = 0, seed = 3;
  for (const palavra of texto.split(" ")) {
    const linha: P[] = [], depois: P[][] = [];
    for (const l of palavra) {
      const g = LETRAS[l];
      if (!g) continue;
      linha.push(...g.liga.map(([a, b]): P => [x + a + (100 - b) * 0.2, b]));
      g.extra?.forEach((e) => depois.push(e.map(([a, b]): P => [x + a + (100 - b) * 0.2, b])));
      x += g.larg;
    }
    for (const t of [linha, ...depois]) tracos.push(traco(t, { grosso: 8.5, fino: 2, seed: seed++, passos: 10, ...opc }));
    x += 30;
  }
  return { tracos, largura: x - 30 };
}
