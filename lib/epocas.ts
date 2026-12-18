/** Posições medidas em cada imagem, de 0 a 1. `foco` é o ponto que nunca pode sair do enquadramento. */
export type Elipse = [cx: number, cy: number, rx: number, ry: number];
export type Epoca = {
  ano: number; legenda: string; legendaEn: string; prop: number; foco: [number, number]; focoMovel: [number, number];
  mestre: Elipse; alunos: Elipse; /** Quanto a foto desce, em fração da altura da tela, para o rosto do mestre não ficar sob o menu. */
  desce?: number;
};
export const EPOCAS: Epoca[] = [
  { ano: 1350, legenda: "Aula em Bolonha. Iluminura de Laurentius de Voltolina", legendaEn: "A lecture in Bologna. Illumination by Laurentius de Voltolina", prop: 2008 / 1621, foco: [0.5, 0.24], focoMovel: [0.4, 0.3], mestre: [0.26, 0.2, 0.12, 0.16], alunos: [0.71, 0.48, 0.25, 0.36] },
  { ano: 1665, legenda: "A escola da aldeia. Pintura de Jan Steen", legendaEn: "The village school. Painting by Jan Steen", prop: 2000 / 1706, foco: [0.5, 0.2], focoMovel: [0.45, 0.4], mestre: [0.27, 0.33, 0.17, 0.2], alunos: [0.62, 0.42, 0.2, 0.2] },
  { ano: 1899, legenda: "Hampton Institute, EUA. Foto de Frances B. Johnston", legendaEn: "Hampton Institute, USA. Photo by Frances B. Johnston", prop: 2200 / 1750, foco: [0.5, 0.6], focoMovel: [0.3, 0.6], mestre: [0.115, 0.56, 0.085, 0.29], alunos: [0.7, 0.65, 0.29, 0.24] },
  { ano: 1974, legenda: "New Ulm, EUA. Arquivo Nacional dos EUA", legendaEn: "New Ulm, USA. U.S. National Archives", prop: 2200 / 1458, foco: [0.5, 0.18], focoMovel: [0.46, 0.4], mestre: [0.49, 0.13, 0.065, 0.12], alunos: [0.42, 0.52, 0.42, 0.36], desce: 0.1 },
  { ano: 2026, legenda: "Hoje. Foto de David Jun, Unsplash", legendaEn: "Today. Photo by David Jun, Unsplash", prop: 2200 / 1467, foco: [0.6, 0.45], focoMovel: [0.68, 0.45], mestre: [0.707, 0.555, 0.055, 0.175], alunos: [0.56, 0.665, 0.21, 0.16] },
];

/** Segunda foto de hoje, um auditório, para a cena "A sala de aula nunca mudou": o professor e algumas cabeças da plateia. */
export const AUDITORIO = {
  src: "/epocas/2026-auditorio.webp",
  prop: 2200 / 1650,
  foco: [0.42, 0.6] as [number, number],
  mestre: [0.302, 0.58, 0.036, 0.075] as Elipse,
  cabecas: [[0.286, 0.667, 0.03, 0.045], [0.425, 0.64, 0.032, 0.05], [0.57, 0.622, 0.028, 0.045], [0.802, 0.52, 0.034, 0.055], [0.916, 0.48, 0.028, 0.045]] as Elipse[],
};

export const foto = (ano: number) => `/epocas/${ano}.webp`;

/** Mesmo cálculo no shader e no DOM: "cover" com ponto focal e zoom. Devolve o retângulo da imagem em px. */
export function enquadra(W: number, H: number, prop: number, [fx, fy]: [number, number], zoom = 1, desce = 0) {
  const w = (W / H > prop ? W : H * prop) * zoom, h = w / prop;
  const x = Math.min(0, Math.max(W - w, W / 2 - fx * w)), y = Math.min(0, Math.max(H - h, H / 2 - fy * h)) + desce * H;
  return { x, y, w, h };
}
export const zoomDa = (f: number) => 1 + Math.max(0, f) * 0.12;
