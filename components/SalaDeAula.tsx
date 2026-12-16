import type { ReactNode } from "react";
import { caixa, elipse, hachura, linha } from "@/lib/pena";

export const EPOCAS = [
  { ano: 1350, romano: "MCCCL", objeto: "Manuscrito" },
  { ano: 1650, romano: "MDCL", objeto: "Livro impresso" },
  { ano: 1890, romano: "MDCCCXC", objeto: "Quadro-negro" },
  { ano: 1970, romano: "MCMLXX", objeto: "Retroprojetor" },
  { ano: 2026, romano: "2026", objeto: "Projetor e notebook" },
] as const;

const PAPEL = "#F5EEE3";
const SEPIA = "#5C5048";
const TINTA = "#1F1A17";

/** 3 fileiras de 4: posições idênticas em todas as épocas. Esta é a tese da página. */
export const LUGARES = [
  ...[420, 540, 660, 780].map((x) => ({ x, y: 415, s: 0.62 })),
  ...[365, 522, 678, 835].map((x) => ({ x, y: 492, s: 0.82 })),
  ...[290, 497, 703, 910].map((x) => ({ x, y: 592, s: 1.08 })),
];

function T({ d, f = "none", c = TINTA, w }: { d: string; f?: string; c?: string; w?: number }) {
  return <path d={d} pathLength={1} className="pena" fill={f} stroke={c} strokeWidth={w} />;
}

const CORPO = "M-54 44 C-56 -18 -42 -36 -12 -42 L12 -42 C42 -36 56 -18 54 44Z";

function Aluno({ e, i }: { e: number; i: number }) {
  const s = i + 1 + e * 20;
  const v = (i * 5 + e) % 4;
  const cabeca = <T d={elipse(0, -68, 21, 25, s)} f={PAPEL} />;
  let traje: ReactNode;

  if (e === 0) {
    traje = v < 2 ? (
      <>
        <T d="M-30 -42 C-34 -82 -14 -102 5 -112 C13 -97 33 -82 30 -42 C16 -32 -16 -32 -30 -42Z" f={PAPEL} />
        <T d="M-8 -98 C-16 -78 -14 -56 -8 -38 M7 -96 C14 -76 14 -56 9 -38" c={SEPIA} />
      </>
    ) : (
      <>
        {cabeca}
        <T d={elipse(0, -82, 11, 7, s)} f={PAPEL} c={SEPIA} />
        <T d={hachura(-17, -72, 34, 18, 4, s)} c={SEPIA} />
        <T d="M-30 -38 C-12 -26 12 -26 30 -38" />
      </>
    );
  } else if (e === 1) {
    traje = (
      <>
        {cabeca}
        <T d="M-22 -80 C-34 -58 -32 -44 -28 -34 C-12 -26 12 -26 28 -34 C32 -44 34 -58 22 -80Z" f={v % 2 ? SEPIA : PAPEL} />
        <T d={hachura(-22, -74, 46, 40, 5, s)} c={v % 2 ? PAPEL : SEPIA} />
        {v < 2 && (
          <>
            <T d="M-18 -84 C-18 -112 18 -112 18 -84Z" f={TINTA} />
            <T d={elipse(0, -84, 40, 8, s)} f={TINTA} />
          </>
        )}
        <T d="M-34 -32 q5 10 11 2 q6 10 12 2 q6 10 11 2 q6 10 12 1 q6 9 11 1 q6 8 11 -8" f={PAPEL} />
      </>
    );
  } else if (e === 2) {
    traje = (
      <>
        {cabeca}
        <T d="M-21 -62 C-26 -100 26 -100 21 -62 C12 -54 -12 -54 -21 -62Z" f={v % 2 ? TINTA : SEPIA} />
        {v === 1 && <T d="M-3 -56 C-8 -42 7 -32 -1 -14 M3 -56 C9 -40 -5 -30 2 -14" w={3} />}
        <T d="M-27 -40 L27 -40 L25 -12 L-25 -12Z" f={PAPEL} />
        <T d="M-22 -17 L22 -17 M-22 -21 L22 -21" c={SEPIA} />
      </>
    );
  } else if (e === 3) {
    traje = v % 2 ? (
      <>
        {cabeca}
        <T d="M-23 -50 C-32 -104 32 -104 23 -50 C14 -44 -14 -44 -23 -50Z" f={v === 1 ? SEPIA : TINTA} />
        <T d="M-25 -56 C-40 -44 -36 -26 -42 -14 M25 -56 C40 -44 36 -26 42 -14" w={6} c={v === 1 ? SEPIA : TINTA} />
        <T d="M0 -92 L0 -50" c={PAPEL} />
      </>
    ) : (
      <>
        {cabeca}
        <T d="M-23 -58 C-28 -102 28 -102 23 -58 C20 -46 -20 -46 -23 -58Z" f={v ? PAPEL : TINTA} />
        {v > 0 && <T d={hachura(-18, -88, 40, 34, 4, s)} />}
        <T d="M-18 -42 L0 -32 L18 -42" />
      </>
    );
  } else {
    const k = i % 5;
    traje = (
      <>
        <T d="M-28 -38 C-30 -14 30 -14 28 -38 C14 -46 -14 -46 -28 -38Z" f={PAPEL} />
        <T d="M-18 -32 C-12 -22 12 -22 18 -32" c={SEPIA} />
        {cabeca}
        {k === 0 && <T d={elipse(0, -76, 34, 31, s, 0.16)} f={TINTA} />}
        {k === 1 && (
          <>
            <T d={elipse(0, -103, 11, 10, s)} f={SEPIA} />
            <T d="M-21 -60 C-26 -100 26 -100 21 -60 C10 -52 -10 -52 -21 -60Z" f={SEPIA} />
          </>
        )}
        {k === 2 && (
          <>
            <T d="M-22 -70 C-24 -104 24 -104 22 -70Z" f={PAPEL} />
            <T d="M-10 -72 C-8 -80 8 -80 10 -72 M0 -96 L0 -80" c={SEPIA} />
          </>
        )}
        {k === 3 && (
          <>
            <T d="M-23 -66 C-28 -104 28 -104 23 -66 L27 -12 C12 -6 -12 -6 -27 -12Z" f={TINTA} />
            <T d="M-12 -84 L-14 -14 M0 -90 L0 -12 M12 -84 L14 -14" c="#8A7F75" />
          </>
        )}
        {k === 4 && <T d="M-22 -62 C-27 -98 27 -100 22 -62 C12 -58 -12 -58 -22 -62Z" f={TINTA} />}
      </>
    );
  }

  return (
    <>
      <T d="M-62 -48 L62 -48 L74 -28 L-74 -28Z" f={PAPEL} />
      {e === 4 ? (
        <T d={caixa(52, -44, 11, 14, s)} f={TINTA} />
      ) : (
        <T d="M46 -44 L64 -44 L68 -33 L48 -33Z" f={PAPEL} c={SEPIA} />
      )}
      <T d={CORPO} f={PAPEL} />
      <T d={hachura(26, -18, 24, 52, 6, s)} c={SEPIA} />
      {traje}
      {e < 2 && <T d={caixa(-88, 8, 176, 10, s)} f={PAPEL} />}
      {e === 2 && (
        <>
          <T d={caixa(-44, -4, 88, 9, s)} f={PAPEL} />
          <T d={caixa(-44, 12, 88, 9, s + 1)} f={PAPEL} />
        </>
      )}
      {e >= 3 && <T d={caixa(-38, -4, 76, 30, s)} f={PAPEL} />}
      {e === 4 && <T d={caixa(-14, 3, 28, 6, s)} c={SEPIA} />}
    </>
  );
}

function Mestre({ e }: { e: number }) {
  const s = 300 + e;
  return (
    <g transform="translate(385 372)">
      {e === 0 && (
        <>
          <T d="M-18 -120 C-34 -80 -36 -30 -40 0 L34 0 C30 -40 28 -80 16 -120Z" f={PAPEL} />
          <T d={hachura(-28, -92, 54, 88, 8, s)} c={SEPIA} />
          <T d="M10 -114 L50 -106 L48 -88 L14 -90Z" f={PAPEL} />
          <T d="M-19 -122 C-26 -164 22 -168 20 -122 C8 -110 -8 -110 -19 -122Z" f={TINTA} />
        </>
      )}
      {e === 1 && (
        <>
          <T d="M-14 -50 L-16 0 M-3 -50 L-5 0 M6 -50 L8 0 M16 -50 L18 0" />
          <T d="M-20 -118 C-38 -80 -34 -60 -30 -46 L30 -46 C32 -70 26 -100 18 -118Z" f={TINTA} />
          <T d="M12 -112 L50 -104 L48 -92 L14 -92Z" f={PAPEL} />
          <T d={elipse(0, -121, 23, 8, s)} f={PAPEL} />
        </>
      )}
      {e === 2 && (
        <>
          <T d="M-14 -60 L-15 0 L-3 0 L0 -56 L4 0 L16 0 L15 -60Z" f={SEPIA} />
          <T d="M-18 -120 C-28 -104 -24 -70 -24 -50 L24 -50 C24 -74 24 -104 16 -120Z" f={TINTA} />
          <T d="M12 -114 L50 -106 L49 -95 L14 -95Z" f={TINTA} />
          <T d="M-5 -121 L0 -98 L5 -121" f={PAPEL} />
        </>
      )}
      {e === 3 && (
        <>
          <T d="M-15 -62 L-18 0 L-4 0 L0 -54 L4 0 L18 0 L15 -62Z" f={SEPIA} />
          <T d="M-18 -120 C-30 -104 -24 -80 -20 -60 L20 -60 C22 -80 24 -104 16 -120Z" f={PAPEL} />
          <T d="M14 -114 L30 -110 L28 -97 L14 -98Z M30 -108 L50 -105 M28 -99 L49 -97" f={PAPEL} />
          <T d="M0 -120 L-3 -88 L0 -82 L3 -88Z" f={TINTA} />
        </>
      )}
      {e === 4 && (
        <>
          <T d="M-15 -62 L-16 0 L-4 0 L0 -54 L4 0 L16 0 L15 -62Z" f={TINTA} />
          <T d="M-18 -120 C-30 -104 -25 -80 -22 -56 L22 -56 C24 -80 24 -104 16 -120Z" f={PAPEL} />
          <T d="M12 -114 L50 -106 L49 -96 L14 -96Z" f={PAPEL} />
          <T d="M-8 -120 L0 -88 L8 -120" c={SEPIA} />
          <T d={caixa(-6, -88, 12, 15, s)} f={PAPEL} />
        </>
      )}
      <T d={elipse(0, -138, 13, 16, s)} f={PAPEL} />
      <T d="M-5 -140 L-5 -138 M5 -140 L5 -138 M-3 -130 L3 -130" />
      {e === 0 && <T d="M-15 -134 C-17 -160 17 -160 15 -134" w={4} />}
      {e === 1 && <T d="M-13 -136 C-24 -120 -20 -114 -17 -112 M13 -136 C24 -120 20 -114 17 -112 M-14 -142 C-12 -162 12 -162 14 -142Z M-3 -126 L0 -118 L3 -126Z" f={SEPIA} />}
      {e === 2 && <T d="M-13 -142 C-12 -160 12 -160 13 -142Z M-8 -132 C-4 -136 4 -136 8 -132 Z" f={TINTA} />}
      {e === 3 && <T d="M-13 -142 C-14 -160 16 -160 13 -142Z M-9 -142 h7 v5 h-7Z M2 -142 h7 v5 h-7Z" />}
      {e === 4 && <T d="M-14 -138 C-22 -166 22 -166 14 -138 C10 -152 -10 -152 -14 -138Z" f={TINTA} />}
    </g>
  );
}

/** Conteúdo do quadro, objeto da mesa e detalhe da parede: só isto muda com o tempo. */
function Objetos({ e }: { e: number }) {
  const s = 400 + e * 10;
  const linhas = (x: number, y: number, w: number, q: number) =>
    Array.from({ length: q }, (_, i) => linha([[x, y + i * 13], [x + w - (i % 3) * 8, y + i * 13]], s + i, 1));
  return (
    <>
      {e === 0 && (
        <>
          <T d={caixa(470, 150, 38, 38, s)} f={SEPIA} />
          <T d="M481 180 L481 158 C500 154 500 168 484 169 L498 180" c={PAPEL} w={3} />
          {linhas(518, 156, 62, 3).map((d) => <T key={d} d={d} c={SEPIA} />)}
          {linhas(470, 202, 110, 5).map((d) => <T key={d} d={d} c={SEPIA} />)}
          {linhas(618, 156, 110, 9).map((d) => <T key={d} d={d} c={SEPIA} />)}
          <T d="M790 190 L790 140 C790 108 840 108 840 140 L840 190Z M815 116 L815 190 M790 150 L840 150" />
          <T d="M788 318 L815 310 L842 318 L842 330 L815 324 L788 330Z M815 310 L815 324" f={PAPEL} />
        </>
      )}
      {e === 1 && (
        <>
          <T d={elipse(545, 203, 56, 52, s)} />
          <T d={elipse(658, 203, 56, 52, s + 1)} />
          <T d="M545 151 L545 255 M489 203 L601 203 M658 151 L658 255 M602 203 L714 203 M518 180 C530 168 540 186 560 178 C566 196 548 214 540 232 M640 176 C660 166 676 182 668 196 C650 200 646 214 660 230" c={SEPIA} />
          <T d="M790 190 L790 128 L840 128 L840 190Z M815 128 L815 190 M790 159 L840 159 M790 143 L840 175 M840 143 L790 175" />
          <T d="M795 330 L795 322 L826 322 L826 330Z M836 330 L836 300 L843 300 L843 330 M839 299 C833 290 839 286 840 280 C846 288 845 294 839 299" f={PAPEL} />
        </>
      )}
      {e === 2 && (
        <>
          <T d={caixa(448, 138, 304, 134, s)} f="#2E2723" />
          <T d="M480 178 L494 178 M487 171 L487 185 M506 168 q12 -4 9 8 l-11 12 h14 M470 178 q4 -14 -6 -10 M534 174 h14 M534 181 h14 M562 166 l-8 14 h18 M568 172 v16 M630 235 L690 235 L690 175Z M480 218 h96 M480 234 h74 M480 250 h86" c={PAPEL} w={2} />
          <T d="M786 128 h58 v10 h-58Z M790 138 L790 192 L840 192 L840 138 M802 150 C816 146 828 156 826 170 C816 182 806 172 802 150" f={PAPEL} />
          <T d={elipse(815, 306, 17, 17, s)} f={PAPEL} />
          <T d="M815 323 L815 330 M803 330 h24 M799 300 C810 306 822 306 831 300 M815 289 C806 300 808 314 815 323" c={SEPIA} />
        </>
      )}
      {e === 3 && (
        <>
          <T d="M800 300 L480 150 L720 150Z" c="#B9AB97" />
          <T d="M490 150 L716 150 L706 258 L500 258Z" f={PAPEL} />
          <T d="M530 236 L530 176 M530 236 L680 236 M530 226 C570 220 600 190 672 178 M560 168 h70" c={SEPIA} w={2} />
          <T d={elipse(815, 155, 25, 25, s)} f={PAPEL} />
          <T d="M815 155 L815 138 M815 155 L827 160 M815 133 v3 M815 174 v3 M793 155 h3 M834 155 h3" />
          <T d="M796 330 L796 314 L836 314 L836 330Z M832 314 L832 284 L806 284 M800 278 L816 278 L812 290 L798 290Z" f={PAPEL} />
        </>
      )}
      {e === 4 && (
        <>
          <T d="M476 166 h150 M476 180 h96" w={4} />
          <T d="M480 256 v-28 h24 v28Z M514 256 v-46 h24 v46Z M548 256 v-36 h24 v36Z" f="#B9AB97" />
          {linhas(620, 208, 100, 4).map((d) => <T key={d} d={d} c={SEPIA} />)}
          <T d="M580 60 h40 v18 h-40Z M600 60 v-30 M592 78 L592 84 L608 84 L608 78" f={PAPEL} />
          <T d="M782 124 h66 v24 h-66Z M788 142 h54 M792 154 q4 6 0 12 M812 154 q4 6 0 12 M832 154 q4 6 0 12" f={PAPEL} />
          <T d="M794 328 L798 302 L834 302 L838 328Z M788 331 h56" f={PAPEL} />
        </>
      )}
    </>
  );
}

function Planta() {
  return (
    <g stroke={SEPIA} fill="none" strokeWidth={1.5}>
      <path d={caixa(330, 90, 540, 282, 1)} />
      <path d={linha([[214, 40], [330, 90]], 2) + linha([[986, 40], [870, 90]], 3) + linha([[330, 372], [-10, 612]], 4) + linha([[870, 372], [1210, 612]], 5)} />
      {[440, 520, 600, 680, 760].map((x, i) => (
        <path key={x} opacity={0.35} d={linha([[x, 372], [600 + (x - 600) * 2.9, 640]], 10 + i)} />
      ))}
      <path opacity={0.35} d={hachura(338, 98, 60, 60, 6, 6) + hachura(812, 336, 52, 34, 6, 7) + hachura(842, 98, 26, 180, 6, 8)} />
      <path opacity={0.5} d={linha([[180, 130], [290, 160], [290, 290], [180, 340], [180, 130]], 21) + linha([[235, 145], [235, 315]], 22) + linha([[1020, 130], [910, 160], [910, 290], [1020, 340], [1020, 130]], 23) + linha([[965, 145], [965, 315]], 24)} />
      <path stroke={TINTA} strokeWidth={2} fill={PAPEL} d={caixa(440, 130, 320, 150, 11)} />
      <path d={caixa(446, 136, 308, 138, 12)} />
      <path stroke={TINTA} fill={PAPEL} d={caixa(782, 331, 68, 9, 13)} />
      <path stroke={TINTA} d={linha([[790, 340], [788, 378]], 14) + linha([[842, 340], [844, 378]], 15)} />
    </g>
  );
}

export function SalaDeAula({ epoca, todas = false, children, className }: { epoca: number; todas?: boolean; children?: ReactNode; className?: string }) {
  const camadas = todas ? EPOCAS.map((_, i) => i) : [epoca];
  return (
    <svg
      viewBox="0 0 1200 636"
      className={className}
      role="img"
      aria-label={`Sala de aula em ${EPOCAS[epoca].ano}, desenhada à pena: alguém ensina de pé na frente e três fileiras de quatro alunos escutam de costas para nós. A disposição é a mesma em todas as épocas.`}
    >
      <Planta />
      {camadas.map((e) => (
        <g key={e} className={`epoca ${e === epoca ? "on" : ""}`} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
          <Objetos e={e} />
          <Mestre e={e} />
          {LUGARES.map((l, i) => (
            <g key={i} transform={`translate(${l.x} ${l.y}) scale(${l.s})`} strokeWidth={1.7 / l.s}>
              <Aluno e={e} i={i} />
            </g>
          ))}
        </g>
      ))}
      {children}
    </svg>
  );
}
