/**
 * Desenhos a tinta, em coordenadas de uma folha de 400 x 300.
 * Cada figura é uma lista de gestos de pena (desenhados em ordem) e de manchas que aparecem depois, como aguada.
 */
import { curva, type P } from "./tinta";

export type CorTinta = "tinta" | "viva" | "suave" | "papel";
export type Linha = { pts: P[]; cor?: CorTinta; g?: number };
export type CorMancha = CorTinta | "fundo" | "vinho" | "sepia" | "creme";
export type Mancha = { d: string; cor: CorMancha; o?: number; de?: number };
export type Figura = { linhas: Linha[]; manchas?: Mancha[] };

/** Tremor de mão, sempre igual entre servidor e navegador. */
function rnd(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r = rnd(2026);
const j = (n = 1.6) => (r() - 0.5) * n;
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Polígono à mão: cantos firmes, lados com leve tremor; fechado, a pena passa um pouco do ponto de partida. */
function poli(v: P[], fechado = true, k = 0.05): P[] {
  const out: P[] = [];
  const n = v.length;
  for (let i = 0; i < n; i++) {
    const c = v[i], p = v[(i - 1 + n) % n], q = v[(i + 1) % n];
    const ini = !fechado && i === 0, fim = !fechado && i === n - 1;
    if (!ini) out.push(lerp(c, p, k));
    out.push(c);
    if (!fim) {
      out.push(lerp(c, q, k));
      const m = lerp(c, q, 0.5);
      out.push([m[0] + j(), m[1] + j()]);
    }
  }
  if (fechado) out.push(lerp(v[0], v[n - 1], k), v[0], lerp(v[0], v[1], k), lerp(v[0], v[1], 0.16));
  return out;
}
const reta = (a: P, b: P): P[] => poli([a, b], false);
const ret = (x: number, y: number, w: number, h: number) => poli([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);

/** Elipse traçada de uma vez, passando um pouco da volta, como faz a mão. */
function elip(cx: number, cy: number, rx: number, ry = rx, a0 = -2.2, volta = 1.07, n = 26): P[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2 * volta;
    return [cx + Math.cos(a) * rx + j(0.8), cy + Math.sin(a) * ry + j(0.8)] as P;
  });
}
const arco = (cx: number, cy: number, raio: number, a0: number, a1: number, n = 10): P[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + Math.cos(a) * raio, cy + Math.sin(a) * raio] as P; });

/** Hachura: n riscos curtos e paralelos de `a` até `b`, cada um com deslocamento `d`. */
function hach(a: P, b: P, n: number, d: P, cor: CorTinta = "suave", g = 1.5): Linha[] {
  return Array.from({ length: n }, (_, i) => {
    const p = lerp(a, b, n > 1 ? i / (n - 1) : 0);
    return { pts: [p, [p[0] + d[0] + j(2), p[1] + d[1] + j(2)]], cor, g };
  });
}
/** Gira pontos em torno de um centro. */
const gira = (pts: P[], [cx, cy]: P, ang: number): P[] => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(ang) - (y - cy) * Math.sin(ang), cy + (x - cx) * Math.sin(ang) + (y - cy) * Math.cos(ang)]);
/** Contorno suave em `d` de SVG, para as manchas de cor. */
const forma = (pts: P[], suave = true) => { const c = suave ? curva(pts, 6) : pts; return `M${c.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L")}Z`; };
const circ = (cx: number, cy: number, raio: number) => forma(Array.from({ length: 24 }, (_, i) => [cx + Math.cos((i / 24) * Math.PI * 2) * raio, cy + Math.sin((i / 24) * Math.PI * 2) * raio] as P), false);
/** Linha tracejada: só alguns trechos da curva. */
function tracejado(pts: P[], cor: CorTinta, g = 3): Linha[] {
  const c = curva(pts, 10), out: Linha[] = [];
  for (let i = 0; i + 5 < c.length; i += 11) out.push({ pts: c.slice(i, i + 6), cor, g });
  return out;
}
/** Retângulo de cantos redondos, com rabicho opcional saindo da base. */
function balao(x: number, y: number, w: number, h: number, raio: number, rabo?: [P, P, P]): P[] {
  const pts: P[] = [];
  const canto = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= 3; i++) { const a = a0 + (i / 3) * (Math.PI / 2); pts.push([cx + Math.cos(a) * raio, cy + Math.sin(a) * raio]); } };
  canto(x + raio, y + raio, Math.PI);
  canto(x + w - raio, y + raio, -Math.PI / 2);
  canto(x + w - raio, y + h - raio, 0);
  if (rabo && rabo[0][0] > x + w / 2) pts.push(...rabo);
  canto(x + raio, y + h - raio, Math.PI / 2);
  if (rabo && rabo[0][0] <= x + w / 2) pts.splice(pts.length - 4, 0, ...rabo);
  pts.push(pts[0], pts[1]);
  return pts;
}

/* ---------- O mundo mudou de formato ---------- */

export const CARTA: Figura = {
  linhas: [
    ...[110, 140, 170].map((y, i): Linha => ({ pts: reta([18 + i * 8, y], [48, y]), cor: "viva", g: 3 })),
    { pts: ret(62, 76, 278, 170), g: 4 },
    { pts: poli([[64, 79], [201, 170], [338, 79]], false), g: 3.6 },
    { pts: reta([64, 244], [168, 160]), g: 3 },
    { pts: reta([338, 244], [234, 160]), g: 3 },
    ...hach([84, 236], [150, 236], 7, [16, -20]),
    { pts: elip(201, 170, 19), cor: "viva", g: 3.4 },
  ],
  manchas: [{ d: circ(201, 170, 18), cor: "viva", o: 0.9 }],
};

export const MAPA: Figura = {
  linhas: [
    { pts: poli([[50, 86], [140, 62], [230, 88], [340, 64], [352, 236], [256, 260], [162, 236], [64, 258]]), g: 4 },
    { pts: reta([140, 62], [162, 236]), g: 2.6 },
    { pts: reta([230, 88], [256, 260]), g: 2.6 },
    ...hach([150, 104], [158, 214], 8, [64, 10]),
    ...tracejado([[82, 210], [108, 176], [150, 186], [190, 152], [232, 166], [262, 140]], "viva"),
    { pts: [[270, 152], [256, 126], [252, 106], [261, 90], [277, 88], [289, 100], [289, 120], [270, 152], [268, 140]], cor: "viva", g: 3.6 },
    { pts: elip(271, 107, 7), cor: "tinta", g: 2 },
  ],
  manchas: [
    { d: forma([[270, 152], [256, 126], [252, 106], [261, 90], [277, 88], [289, 100], [289, 120]]), cor: "viva", o: 0.85 },
    { d: circ(271, 107, 7), cor: "papel" },
  ],
};

export const LIVROS: Figura = {
  linhas: [
    { pts: poli([[70, 206], [318, 206], [318, 252], [70, 252]]), g: 4 },
    { pts: reta([94, 206], [94, 252]), g: 2.6 },
    { pts: reta([108, 229], [300, 229]), cor: "viva", g: 3.4 },
    { pts: poli([[96, 162], [330, 168], [328, 206], [94, 200]]), g: 4 },
    { pts: reta([120, 163], [118, 201]), g: 2.6 },
    ...hach([136, 176], [136, 192], 3, [176, 4]),
    { pts: poli([[80, 122], [296, 114], [298, 162], [82, 166]]), g: 4 },
    { pts: reta([104, 121], [106, 165]), g: 2.6 },
    { pts: reta([126, 140], [270, 136]), cor: "suave", g: 2 },
    { pts: elip(318, 72, 30), cor: "viva", g: 4 },
    { pts: reta([340, 94], [372, 128]), cor: "viva", g: 6 },
  ],
};

export const DISCO: Figura = {
  linhas: [
    { pts: elip(185, 158, 118), g: 4.2 },
    { pts: elip(185, 158, 98, 98, -1, 1.02), cor: "suave", g: 1.6 },
    { pts: elip(185, 158, 80, 80, 0.4, 1.02), cor: "suave", g: 1.6 },
    { pts: elip(185, 158, 62, 62, 2, 1.02), cor: "suave", g: 1.4 },
    { pts: arco(185, 158, 106, -2.6, -1.7), cor: "tinta", g: 2 },
    { pts: elip(185, 158, 36), cor: "viva", g: 3.4 },
    { pts: elip(185, 158, 4), g: 2 },
    { pts: reta([348, 58], [348, 116]), cor: "viva", g: 3.4 },
    { pts: [[348, 58], [362, 66], [370, 80], [366, 92]], cor: "viva", g: 3 },
    { pts: elip(338, 118, 11, 8), cor: "viva", g: 3 },
  ],
  manchas: [{ d: circ(185, 158, 35), cor: "viva", o: 0.9 }, { d: circ(185, 158, 4), cor: "fundo" }, { d: forma(elip(338, 118, 10, 7)), cor: "viva" }],
};

export const CARTEIRA: Figura = {
  linhas: [
    { pts: poli([[92, 122], [300, 104], [336, 132], [128, 152]]), g: 4 },
    { pts: poli([[128, 152], [128, 163], [336, 143], [336, 132]], false), g: 3 },
    { pts: reta([132, 163], [132, 266]), g: 3.6 },
    { pts: reta([331, 144], [331, 252]), g: 3.6 },
    { pts: reta([100, 132], [100, 236]), g: 3.2 },
    { pts: reta([298, 113], [298, 218]), g: 3.2 },
    ...hach([140, 172], [320, 156], 9, [0, 12]),
    { pts: poli([[150, 126], [212, 120], [224, 132], [162, 138]]), g: 2.6 },
    { pts: reta([182, 123], [192, 135]), cor: "suave", g: 1.6 },
    { pts: reta([242, 126], [292, 118]), cor: "viva", g: 4.4 },
  ],
};

/* ---------- Um material, cada aluno do seu jeito ---------- */

export const DOCUMENTO: Figura = {
  linhas: [
    { pts: poli([[134, 272], [304, 272], [304, 92]], false), cor: "suave", g: 2.4 },
    { pts: poli([[120, 40], [250, 40], [290, 80], [290, 262], [120, 262]]), g: 4 },
    { pts: poli([[250, 40], [250, 80], [290, 80]], false), g: 2.6 },
    { pts: reta([142, 86], [222, 86]), cor: "viva", g: 7 },
    ...[118, 140, 162, 184, 206, 228].map((y, i): Linha => ({ pts: reta([142, y], [[268, 248, 268, 236, 268, 206][i], y]), cor: "suave", g: 2.4 })),
  ],
};

export const BALOES: Figura = {
  linhas: [
    { pts: balao(46, 46, 224, 120, 32, [[128, 166], [84, 206], [104, 166]]), g: 4 },
    { pts: elip(116, 106, 8), g: 3 }, { pts: elip(158, 106, 8), g: 3 }, { pts: elip(200, 106, 8), g: 3 },
    { pts: balao(168, 168, 186, 92, 28, [[300, 260], [336, 292], [318, 260]]), cor: "viva", g: 4 },
    { pts: reta([196, 200], [320, 200]), cor: "viva", g: 2.6 },
    { pts: reta([196, 226], [282, 226]), cor: "viva", g: 2.6 },
  ],
  manchas: [{ d: circ(116, 106, 7), cor: "tinta" }, { d: circ(158, 106, 7), cor: "tinta" }, { d: circ(200, 106, 7), cor: "tinta" }],
};

const carta = (ang: number): P[] => gira([[140, 70], [260, 70], [260, 245], [140, 245]], [200, 260], ang);
const ce = carta(-0.34), cd = carta(0.3);
export const FLASHCARDS: Figura = {
  linhas: [
    { pts: poli([lerp(ce[3], ce[0], 0.05), ce[0], ce[1], lerp(ce[1], ce[2], 0.12)], false), g: 3.4 },
    { pts: reta(lerp(ce[3], ce[0], 0.02), lerp(ce[3], ce[0], 0.6)), g: 3 },
    { pts: poli([lerp(cd[0], cd[1], 0.85), cd[1], cd[2], lerp(cd[2], cd[3], 0.3)], false), g: 3.4 },
    { pts: ret(140, 62, 120, 180), g: 4.2 },
    { pts: [[180, 120], [186, 104], [202, 98], [218, 106], [220, 122], [208, 136], [200, 146], [200, 164]], cor: "viva", g: 5 },
    { pts: elip(200, 186, 3.5), cor: "viva", g: 3 },
  ],
  manchas: [{ d: forma([[140, 62], [260, 62], [260, 242], [140, 242]], false), cor: "fundo", de: 0 }],
};

export const QUIZ: Figura = {
  linhas: [
    { pts: ret(88, 38, 224, 228), g: 4 },
    { pts: reta([112, 72], [232, 72]), g: 6 },
    ...[118, 166, 214].flatMap((y, i): Linha[] => [
      { pts: ret(112, y - 11, 22, 22), g: 2.6 },
      { pts: reta([150, y], [[262, 284, 250][i], y]), cor: "suave", g: 2.6 },
    ]),
    { pts: reta([148, 120], [268, 116]), cor: "viva", g: 3 },
    { pts: [[108, 164], [119, 177], [142, 146]], cor: "viva", g: 5 },
    { pts: elip(216, 166, 82, 20), cor: "viva", g: 3 },
  ],
};

export const FONE: Figura = {
  linhas: [
    { pts: arco(200, 176, 122, Math.PI + 0.2, Math.PI * 2 - 0.2, 18), g: 4.4 },
    { pts: arco(200, 176, 106, Math.PI + 0.26, Math.PI * 2 - 0.26, 18), g: 2.4 },
    { pts: balao(64, 158, 52, 96, 20), g: 4 },
    { pts: balao(284, 158, 52, 96, 20), g: 4 },
    { pts: reta([104, 172], [104, 240]), cor: "suave", g: 2 },
    { pts: reta([296, 172], [296, 240]), cor: "suave", g: 2 },
    { pts: arco(346, 206, 22, -0.8, 0.8, 6), cor: "viva", g: 3.2 },
    { pts: arco(346, 206, 40, -0.7, 0.7, 8), cor: "viva", g: 3.2 },
    { pts: arco(54, 206, 22, Math.PI - 0.8, Math.PI + 0.8, 6), cor: "viva", g: 3.2 },
    { pts: arco(54, 206, 40, Math.PI - 0.7, Math.PI + 0.7, 8), cor: "viva", g: 3.2 },
  ],
  manchas: [{ d: forma(balao(64, 158, 52, 96, 20)), cor: "viva", o: 0.85 }, { d: forma(balao(284, 158, 52, 96, 20)), cor: "viva", o: 0.85 }],
};

const tampa = gira([[96, 86], [316, 86], [316, 110], [96, 110]], [96, 110], -0.24);
export const CLAQUETE: Figura = {
  linhas: [
    { pts: ret(96, 136, 220, 126), g: 4.2 },
    { pts: ret(96, 110, 220, 26), g: 3.4 },
    ...[0, 1, 2, 3, 4].map((i): Linha => ({ pts: reta([112 + i * 44, 136], [132 + i * 44, 110]), g: 3.6 })),
    { pts: poli(tampa), g: 3.4 },
    ...[0, 1, 2, 3, 4].map((i): Linha => ({ pts: reta(...(gira([[112 + i * 44, 110], [132 + i * 44, 86]], [96, 110], -0.24) as [P, P])), g: 3.6 })),
    { pts: poli([[184, 170], [238, 199], [184, 228]]), cor: "viva", g: 3.6 },
  ],
  manchas: [{ d: forma([[184, 170], [238, 199], [184, 228]], false), cor: "viva", o: 0.9 }],
};

/* ---------- Lacre e tinteiros ---------- */

const borda: P[] = Array.from({ length: 73 }, (_, i) => {
  const a = -2.2 + (i / 72) * Math.PI * 2 * 1.04, k = 112 + 6 * Math.sin(a * 7 + 1) + 4 * Math.sin(a * 11 + 2);
  return [200 + Math.cos(a) * k, 150 + Math.sin(a) * k];
});
export const LACRE: Figura = {
  linhas: [
    { pts: borda, g: 4 },
    { pts: elip(200, 150, 82, 82, -1.2, 1.03), cor: "papel", g: 2.4 },
    { pts: ret(166, 102, 28, 98), cor: "papel", g: 3.4 },
    { pts: elip(225, 124, 22, 22, -1.2, 1.06), cor: "papel", g: 3.4 },
  ],
  manchas: [{ d: forma(borda.slice(0, 70)), cor: "vinho", de: 0.18 }, { d: forma([[166, 102], [194, 102], [194, 200], [166, 200]], false), cor: "papel", de: 0.6 }, { d: forma(elip(225, 124, 22, 22, 0, 1)), cor: "papel", de: 0.82 }],
};

/** Tinteiro de pé em (cx, base), com rótulo de papel e o fio vermelho da rubrica. */
function tinteiro(cx: number, base: number, s: number, cor: CorMancha): Figura {
  const p = (x: number, y: number): P => [cx + x * s, base + y * s];
  const corpo = [[-50, 0], [-57, -12], [-59, -46], [-50, -70], [-30, -84], [-16, -88], [-16, -102], [-21, -106], [-21, -116], [21, -116], [21, -106], [16, -102], [16, -88], [30, -84], [50, -70], [59, -46], [57, -12], [50, 0]].map(([x, y]) => p(x, y));
  return {
    linhas: [
      { pts: [...corpo, corpo[0], corpo[1]], g: 3.6 },
      { pts: reta(p(-58, -22), p(58, -22)), g: 2.4 },
      { pts: reta(p(-59, -52), p(59, -52)), g: 2.4 },
      { pts: reta(p(-58, -37), p(58, -37)), cor: "viva", g: 3 },
    ],
    manchas: [
      { d: forma(corpo), cor, o: 0.92, de: 0.3 },
      { d: forma([p(-58, -22), p(58, -22), p(59, -52), p(-59, -52)], false), cor: "papel", de: 0.3 },
      { d: forma([p(-58, -35), p(58, -35), p(58, -39), p(-58, -39)], false), cor: "viva", de: 0.3 },
    ],
  };
}
const junta = (...fs: Figura[]): Figura => ({ linhas: fs.flatMap((f) => f.linhas), manchas: fs.flatMap((f) => f.manchas ?? []) });
const vane: P[] = [[218, 126], [236, 92], [262, 58], [292, 28], [304, 18], [300, 38], [282, 72], [256, 104], [226, 130]];
export const TINTEIROS: Figura = junta(
  tinteiro(88, 258, 0.84, "sepia"),
  tinteiro(312, 258, 0.78, "vinho"),
  tinteiro(200, 262, 1, "tinta"),
  {
    linhas: [
      { pts: [...vane, vane[0]], g: 2.8 },
      { pts: [[204, 156], [230, 116], [262, 70], [304, 18]], g: 2.6 },
      ...hach([236, 104], [286, 40], 6, [12, 8], "suave", 1.3),
    ],
    manchas: [{ d: forma(vane), cor: "creme", de: 0.55 }],
  },
);

/* ---------- Blog: um desenho por texto ---------- */

/** A faculdade dentro da tela, com o visto vermelho de quem conferiu a regra. */
const AVA: Figura = {
  linhas: [
    { pts: ret(76, 36, 248, 168), g: 4.2 },
    { pts: poli([[76, 208], [324, 208], [362, 248], [38, 248]]), g: 4 },
    { pts: poli([[38, 248], [44, 259], [356, 259], [362, 248]], false), g: 3 },
    { pts: reta([166, 232], [234, 232]), cor: "suave", g: 2.4 },
    { pts: poli([[118, 98], [200, 58], [282, 98]]), g: 3.6 },
    { pts: elip(200, 82, 7), cor: "viva", g: 2.6 },
    { pts: reta([126, 108], [274, 108]), g: 2.6 },
    ...[136, 168, 220, 252].flatMap((x): Linha[] => [{ pts: reta([x, 112], [x, 170]), g: 2.8 }, { pts: reta([x + 12, 112], [x + 12, 170]), g: 2 }]),
    { pts: poli([[190, 170], [190, 136], [210, 136], [210, 170]], false), g: 2.4 },
    { pts: reta([122, 172], [278, 172]), g: 3 },
    { pts: reta([112, 184], [288, 184]), g: 3 },
    ...hach([60, 238], [140, 238], 8, [6, -14]),
    { pts: elip(318, 196, 38), cor: "viva", g: 4 },
    { pts: [[299, 196], [313, 212], [341, 178]], cor: "papel", g: 7 },
  ],
  manchas: [{ d: circ(318, 196, 37), cor: "viva", de: 0.6 }, { d: circ(200, 82, 6), cor: "viva" }],
};

/** Um quadro na parede: quem ensina no alto, circulado em vermelho, e as fileiras que escutam. */
const cabeca = (x: number, y: number, s = 1): Linha[] => [
  { pts: elip(x, y, 11 * s), g: 2.6 },
  { pts: [[x - 19 * s, y + 33 * s], [x - 15 * s, y + 18 * s], [x, y + 13 * s], [x + 15 * s, y + 18 * s], [x + 19 * s, y + 33 * s]], g: 2.6 },
];
const SALA: Figura = {
  linhas: [
    { pts: reta([200, 8], [112, 42]), cor: "suave", g: 2 },
    { pts: reta([200, 8], [288, 42]), cor: "suave", g: 2 },
    { pts: elip(200, 8, 4), g: 2.4 },
    { pts: ret(36, 42, 328, 226), g: 4.6 },
    { pts: ret(54, 60, 292, 190), g: 2.4 },
    ...hach([40, 66], [40, 250], 14, [9, -8]),
    ...hach([350, 66], [350, 250], 14, [9, -8]),
    ...cabeca(112, 100, 1.15),
    { pts: poli([[82, 140], [148, 132], [152, 144], [86, 152]]), g: 3 },
    { pts: poli([[92, 152], [98, 232], [142, 232], [142, 146]], false), g: 3.2 },
    ...hach([100, 164], [104, 224], 5, [32, -5]),
    ...[[204, 128], [252, 128], [300, 128]].flatMap(([x, y]) => cabeca(x, y, 0.8)),
    { pts: reta([182, 160], [326, 160]), g: 2.6 },
    ...[[190, 192], [244, 192], [298, 192]].flatMap(([x, y]) => cabeca(x, y)),
    { pts: reta([164, 230], [332, 230]), g: 3 },
    { pts: elip(114, 112, 48, 44), cor: "viva", g: 4.6 },
  ],
};

/** O presente com fita vermelha e o capelo de formatura no lugar do laço. */
const PRESENTE: Figura = {
  linhas: [
    { pts: poli([[104, 168], [296, 168], [288, 274], [112, 274]]), g: 4.2 },
    { pts: ret(92, 134, 216, 34), g: 4 },
    { pts: poli([[184, 168], [186, 274]], false), cor: "viva", g: 3 },
    { pts: poli([[216, 168], [214, 274]], false), cor: "viva", g: 3 },
    ...hach([118, 258], [172, 258], 6, [10, -20]),
    ...hach([228, 258], [276, 258], 5, [10, -20]),
    { pts: poli([[160, 94], [160, 126], [200, 138], [240, 126], [240, 94]], false), g: 3.4 },
    { pts: poli([[200, 40], [298, 74], [200, 110], [102, 74]]), g: 4 },
    { pts: [[200, 75], [244, 80], [276, 90], [280, 116]], cor: "viva", g: 3.2 },
    { pts: poli([[274, 116], [288, 116], [292, 142], [270, 142]]), cor: "viva", g: 2.6 },
    ...([[62, 92, 13], [340, 178, 12], [48, 208, 9], [338, 46, 9]] as const).flatMap(([x, y, s]): Linha[] => [{ pts: reta([x, y - s], [x, y + s]), cor: "viva", g: 3 }, { pts: reta([x - s, y], [x + s, y]), cor: "viva", g: 3 }]),
  ],
  manchas: [
    { d: forma([[184, 134], [216, 134], [216, 168], [214, 274], [186, 274], [184, 168]], false), cor: "viva", o: 0.9 },
    { d: forma([[160, 92], [200, 108], [240, 92], [240, 126], [200, 138], [160, 126]], false), cor: "vinho", de: 0.5 },
    { d: forma([[200, 40], [298, 74], [200, 110], [102, 74]], false), cor: "vinho", de: 0.5 },
    { d: forma([[274, 116], [288, 116], [292, 142], [270, 142]], false), cor: "viva" },
  ],
};

/** O rei no tabuleiro: o caminho tracejado é a jogada imaginada antes de tocar na peça. */
const casa = (u: number, v: number): P => { const k = 0.62 + 0.38 * v; return [200 + (u - 2.5) * 68 * k, 172 + v * 98]; };
const rei: P[] = [[98, 226], [98, 212], [108, 204], [118, 186], [124, 152], [124, 128], [114, 124], [114, 116], [124, 112], [112, 80], [128, 70], [156, 70], [172, 80], [160, 112], [170, 116], [170, 124], [160, 128], [160, 152], [166, 186], [176, 204], [186, 212], [186, 226]];
const peao: P[] = [[274, 206], [274, 198], [284, 192], [288, 172], [284, 168], [280, 156], [285, 145], [296, 141], [307, 145], [312, 156], [308, 168], [304, 172], [308, 192], [318, 198], [318, 206]];
const XADREZ: Figura = {
  linhas: [
    { pts: poli([casa(0, 0), casa(5, 0), casa(5, 1), casa(0, 1)]), g: 4 },
    ...[1, 2, 3, 4].map((u): Linha => ({ pts: reta(casa(u, 0), casa(u, 1)), g: 2 })),
    ...[0.28, 0.6].map((v): Linha => ({ pts: reta(casa(0, v), casa(5, v)), g: 2 })),
    { pts: [...rei, rei[0], rei[1]], g: 4 },
    { pts: reta([124, 112], [160, 112]), cor: "papel", g: 2.6 },
    { pts: reta([106, 208], [178, 208]), cor: "papel", g: 2.6 },
    { pts: reta([142, 70], [142, 34]), cor: "viva", g: 6 },
    { pts: reta([128, 48], [156, 48]), cor: "viva", g: 6 },
    { pts: [...peao, peao[0], peao[1]], g: 3.4 },
    ...tracejado([[180, 92], [214, 58], [258, 60], [288, 92], [296, 122]], "viva", 3.4),
    { pts: poli([[284, 112], [297, 130], [308, 110]], false), cor: "viva", g: 3.6 },
    { pts: elip(296, 200, 42, 17), cor: "viva", g: 3.6 },
  ],
  manchas: [
    ...[0, 1, 2].flatMap((f) => [0, 1, 2, 3, 4].filter((u) => (u + f) % 2 === 0).map((u): Mancha => { const v = [0, 0.28, 0.6, 1]; return { d: forma([casa(u, v[f]), casa(u + 1, v[f]), casa(u + 1, v[f + 1]), casa(u, v[f + 1])], false), cor: "vinho", o: 0.9, de: 0.3 }; })),
    { d: forma(rei, false), cor: "tinta", de: 0.5 },
    { d: forma(peao, false), cor: "creme", de: 0.6 },
  ],
};

/** Um farol na beira do porto: a luz vermelha sai do Recife e chega a outros pontos, ligados em rede. */
const torre: P[] = [[92, 246], [108, 106], [152, 106], [168, 246]];
const faixa = (a: number, b: number): P[] => { const x = (t: number, l: 1 | -1) => 130 + l * (22 + 16 * t); return [[x(a, -1), 106 + 140 * a], [x(a, 1), 106 + 140 * a], [x(b, 1), 106 + 140 * b], [x(b, -1), 106 + 140 * b]]; };
const NOS: P[] = [[262, 54], [330, 84], [286, 130], [358, 146]];
const FAROL: Figura = {
  linhas: [
    { pts: poli(torre), g: 4 },
    { pts: reta([98, 104], [162, 104]), g: 4.4 },
    { pts: poli([[112, 102], [112, 68], [148, 68], [148, 102]], false), g: 3.4 },
    { pts: poli([[104, 68], [130, 42], [156, 68]]), g: 3.6 },
    { pts: reta([130, 42], [130, 26]), g: 3 },
    { pts: poli([[122, 246], [122, 222], [138, 222], [138, 246]], false), g: 2.6 },
    { pts: [[40, 250], [100, 246], [170, 248], [230, 252]], g: 4 },
    ...[[214, 264, 160], [60, 276, 190], [250, 282, 110]].map(([x, y, w]): Linha => ({ pts: Array.from({ length: 9 }, (_, i) => [x + (w * i) / 8, y + (i % 2 ? -5 : 3)] as P), cor: "suave", g: 2.4 })),
    { pts: elip(130, 86, 9), cor: "viva", g: 3.4 },
    ...tracejado([[158, 82], [204, 66], [250, 55]], "viva", 3.2),
    ...tracejado([[158, 92], [216, 110], [274, 128]], "viva", 3.2),
    ...([[0, 1], [0, 2], [1, 2], [1, 3], [2, 3]] as const).map(([a, b]): Linha => ({ pts: reta(lerp(NOS[a], NOS[b], 0.18), lerp(NOS[a], NOS[b], 0.82)), g: 2.2 })),
    ...NOS.map(([x, y]): Linha => ({ pts: elip(x, y, 10), g: 3 })),
  ],
  manchas: [
    ...[[0.2, 0.4], [0.6, 0.8]].map(([a, b]): Mancha => ({ d: forma(faixa(a, b), false), cor: "vinho", o: 0.9, de: 0.5 })),
    { d: circ(130, 86, 8), cor: "viva", de: 0.6 },
    ...NOS.map(([x, y], i): Mancha => ({ d: circ(x, y, 9), cor: i === 1 ? "viva" : "creme", de: 0.7 })),
  ],
};

/** O capelo da formatura e, embaixo, a conversa com a IA: três pontos de quem ainda está escrevendo a regra. */
const tampo: P[] = [[176, 34], [316, 88], [176, 142], [36, 88]];
const copa: P[] = [[96, 114], [98, 160], [134, 178], [176, 184], [218, 178], [254, 160], [256, 114], [176, 142]];
const fala: P[] = [[222, 196], [352, 196], [352, 256], [262, 256], [240, 276], [242, 256], [222, 256]];
const CAPELO: Figura = {
  linhas: [
    { pts: poli(tampo), g: 4.2 },
    { pts: [[96, 114], [98, 160], [134, 178], [176, 184], [218, 178], [254, 160], [256, 114]], g: 3.8 },
    { pts: [[176, 88], [232, 92], [290, 104], [296, 128], [295, 152]], cor: "viva", g: 4 },
    { pts: poli([[288, 152], [302, 152], [307, 182], [283, 182]]), cor: "viva", g: 3.4 },
    { pts: reta([295, 156], [295, 180]), cor: "viva", g: 2 },
    { pts: poli(fala), g: 3.8 },
    ...[260, 287, 314].map((x): Linha => ({ pts: elip(x, 227, 6), cor: "viva", g: 2.6 })),
    { pts: reta([48, 214], [186, 212]), g: 3 },
    { pts: reta([48, 236], [170, 235]), cor: "suave", g: 2.4 },
    { pts: reta([48, 258], [142, 257]), cor: "suave", g: 2.4 },
  ],
  manchas: [
    { d: forma(copa, false), cor: "vinho", o: 0.9, de: 0.4 },
    { d: forma(tampo, false), cor: "creme", de: 0.45 },
    ...[260, 287, 314].map((x): Mancha => ({ d: circ(x, 227, 5.5), cor: "viva", de: 0.7 })),
  ],
};

/** Uma escada: a IA mostra o próximo degrau, e quem sobe é o aluno. No alto, a ideia acende. */
const ALTURAS = [216, 180, 144, 108];
const escada: P[] = [[52, 254], ...ALTURAS.flatMap((y, i): P[] => [[52 + 64 * i, y], [116 + 64 * i, y]]), [308, 254]];
const bulbo: P[] = [[266, 78], [262, 66], [248, 54], [246, 36], [258, 20], [276, 14], [294, 20], [306, 36], [304, 54], [290, 66], [286, 78]];
const DEGRAUS: Figura = {
  linhas: [
    { pts: poli(escada, true, 0.08), g: 4 },
    ...hach([62, 246], [102, 246], 5, [8, -16]),
    ...tracejado([[72, 196], [104, 158], [138, 160], [166, 122], [202, 124], [234, 84]], "viva", 3.6),
    { pts: poli([[220, 84], [236, 80], [238, 97]], false), cor: "viva", g: 3.6 },
    { pts: bulbo, g: 3.8 },
    { pts: reta([265, 84], [287, 84]), g: 3 },
    { pts: reta([268, 92], [284, 92]), g: 3 },
    { pts: [[268, 72], [266, 46], [272, 52], [276, 44], [280, 52], [286, 46], [284, 72]], cor: "viva", g: 2.6 },
    ...([[[322, 38], [338, 36]], [[316, 14], [330, 4]], [[316, 62], [330, 70]], [[230, 38], [216, 36]]] as [P, P][]).map(([a, b]): Linha => ({ pts: reta(a, b), cor: "viva", g: 3 })),
  ],
  manchas: [
    ...ALTURAS.map((y, i): Mancha => ({ d: forma([[52 + 64 * i, y], [116 + 64 * i, y], [116 + 64 * i, 254], [52 + 64 * i, 254]], false), cor: i % 2 ? "vinho" : "creme", o: 0.9, de: 0.4 + i * 0.08 })),
    { d: forma(bulbo, false), cor: "creme", de: 0.75 },
  ],
};

/** Da prova de marcar às engrenagens em movimento: do que se sabe ao que se faz com isso. */
const dentes = (cx: number, cy: number, fora: number, dentro: number, n: number, giro = 0): P[] =>
  Array.from({ length: n }, (_, i) => [[-0.3, dentro], [-0.17, fora], [0.17, fora], [0.3, dentro]].map(([a, r]): P => {
    const t = ((i + a) / n) * Math.PI * 2 + giro;
    return [cx + Math.cos(t) * r, cy + Math.sin(t) * r];
  })).flat();
const gabarito: P[] = [[44, 62], [164, 56], [170, 238], [50, 244]];
const grande = dentes(284, 172, 62, 48, 10);
const pequena = dentes(336, 80, 42, 30, 7, 0.5);
const ENGRENAGENS: Figura = {
  linhas: [
    { pts: poli(gabarito), g: 4 },
    ...[94, 130, 166, 202].flatMap((y, i): Linha[] => [
      { pts: elip(70, y, 9), g: 2.8 },
      { pts: reta([90, y], [i % 2 ? 134 : 148, y - 2]), cor: "suave", g: 2.6 },
    ]),
    { pts: poli([[62, 128], [69, 136], [84, 114]], false), cor: "viva", g: 4 },
    ...tracejado([[178, 172], [196, 172], [212, 172]], "viva", 3.6),
    { pts: poli([[202, 162], [214, 172], [202, 182]], false), cor: "viva", g: 3.6 },
    { pts: poli(grande), g: 3.8 },
    { pts: elip(284, 172, 18), g: 3.4 },
    { pts: poli(pequena), g: 3.6 },
    { pts: elip(336, 80, 11), g: 3 },
  ],
  manchas: [
    { d: forma(gabarito, false), cor: "creme", de: 0.4 },
    { d: forma(grande, false), cor: "vinho", o: 0.9, de: 0.55 },
    { d: circ(284, 172, 17), cor: "creme", de: 0.65 },
    { d: forma(pequena, false), cor: "viva", de: 0.65 },
    { d: circ(336, 80, 10), cor: "creme", de: 0.75 },
  ],
};

export const DESENHOS_BLOG = { engrenagens: ENGRENAGENS, degraus: DEGRAUS, capelo: CAPELO, farol: FAROL, xadrez: XADREZ, ava: AVA, sala: SALA, presente: PRESENTE };
export type DesenhoBlog = keyof typeof DESENHOS_BLOG;
