"use client";
import { useRef, useState, type CSSProperties } from "react";
import { useCena } from "@/lib/useCena";
import { Marcado } from "../Titulo";
import { Tinteiro } from "../Tinteiro";

const ETAPAS = [
  ["Púlpito", "Seu celular é o controle da aula."],
  ["Vitral", "Aponte a câmera. A aula está na mão do aluno."],
  ["Mão levantada", "Levante a mão sem levantar a mão."],
  ["Reações", "Saiba na hora se a turma entendeu."],
  ["Torneio", "A revisão virou jogo."],
] as const;

const SLIDES = [
  ["Fotossíntese", "Como a planta transforma luz em alimento"],
  ["O que entra", "Luz, água e gás carbônico"],
  ["O que sai", "Glicose e oxigênio"],
] as const;

const EMOJIS = ["😮", "💡", "🤔", "❤️", "👏"];

function Slide({ n, mini }: { n: number; mini?: boolean }) {
  return (
    <div key={n} className={`entra flex size-full flex-col justify-center bg-velino text-tinta ${mini ? "p-3" : "p-[8%]"}`}>
      <p className={`font-display leading-[1.05] ${mini ? "text-[17px]" : "text-[clamp(28px,3.6vw,52px)]"}`}>{SLIDES[n][0]}<span className="text-rubrika-700">.</span></p>
      <p className={`mt-[0.5em] text-sepia ${mini ? "text-[11px] leading-snug" : "max-w-[24ch] text-[clamp(15px,1.4vw,20px)]"}`}>{SLIDES[n][1]}</p>
    </div>
  );
}

function QR() {
  const c: string[] = [];
  const canto = (x: number, y: number) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    if (canto(x, y) || (x > 7 && x < 13 && y > 7 && y < 13)) continue;
    if ((x * 7 + y * 13 + x * y * 3) % 5 < 2) c.push(`M${x} ${y}h1v1h-1z`);
  }
  return (
    <svg viewBox="-1 -1 23 23" className="size-full bg-velino" shapeRendering="crispEdges" role="img" aria-label="QR Code ilustrativo da aula">
      <path d={c.join("")} fill="#1F1A17" />
      {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => <path key={`${x}-${y}`} fill="#1F1A17" fillRule="evenodd" d={`M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`} />)}
      <text x="10.5" y="12.7" fontSize="6" textAnchor="middle" fill="#8B1E32" fontWeight="700">¶</text>
    </svg>
  );
}

const PODIO = [["2º", "Caio", "740", "58%", "#8B1E32"], ["1º", "Lia", "820", "76%", "#8A6424"], ["3º", "Noa", "690", "44%", "#2B4C8C"]];
function Podio() {
  return (
    <div className="entra flex size-full flex-col bg-velino p-[5%] pb-0 text-tinta">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-display text-[clamp(22px,2.4vw,34px)] leading-none">Torneio<span className="text-rubrika-700">.</span></p>
        <p className="dado text-sepia">pergunta 5 de 8</p>
      </div>
      <div className="mt-3 h-3 shrink-0 overflow-hidden rounded-full border border-rubrika-300"><div className="tempo hachura h-full bg-rubrika-100 text-rubrika-700" /></div>
      <div className="mt-2 flex min-h-0 flex-1 items-end justify-center gap-3">
        {PODIO.map(([pos, nome, pts, h, cor], i) => (
          <div key={pos} className="flex h-full w-[24%] flex-col items-center justify-end">
            {i === 1 && <Tinteiro quem="ouri" className="w-11 shrink-0" />}
            <p className="text-[14px] font-medium">{nome}</p>
            <div className="coluna flex w-full flex-col items-center justify-between rounded-t-md py-2 text-white" style={{ height: `calc(${h} - 24px)`, background: cor }}>
              <span className="font-display text-2xl leading-none">{pos}</span><span className="dado">{pts}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AulaAoVivo() {
  const ref = useRef<HTMLElement>(null);
  const [etapa, setEtapa] = useState(0);
  const [slide, setSlide] = useState(0);
  const antes = useRef(0);

  useCena(ref, (p) => {
    const el = ref.current;
    if (!el || innerWidth < 1024) return; // no celular, quem manda são as abas
    const passo = Math.min(9, Math.floor(p * 10)); // meia etapa: o slide avança no meio da primeira
    if (passo === antes.current) return;
    antes.current = passo;
    setEtapa(Math.floor(passo / 2));
    setSlide(passo < 1 ? 0 : passo < 6 ? 1 : 2);
  });

  const escolher = (i: number) => {
    const el = ref.current;
    if (el && innerWidth >= 1024 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 0.6) / 5), behavior: "smooth" });
    else setEtapa(i);
  };

  const doProfessor = etapa === 0 || etapa === 2;

  return (
    <section ref={ref} className="cena border-t border-pergaminho-escuro bg-velino" style={{ "--h": "450vh" } as CSSProperties}>
      <div className="palco flex flex-col max-lg:py-24 lg:pt-28 lg:pb-8 baixa:pt-24 baixa:pb-4">
        <div className="folio"><h2 className="h2 baixa:text-[40px]">A aula <Marcado>conversa de volta.</Marcado></h2></div>

        <div className="folio compacta mt-10 flex min-h-0 flex-1 flex-col gap-8 baixa:mt-7 baixa:gap-6">
          <div className="relative grid min-h-0 flex-1 items-center gap-8 lg:grid-cols-[220px_minmax(0,1fr)_220px] lg:grid-rows-[minmax(0,1fr)] lg:gap-12">
            <div aria-hidden className="absolute inset-x-[100px] top-1/2 h-0.5 bg-rubrika-500 max-lg:hidden" />

            <div className={`relative mx-auto flex h-[430px] w-[220px] flex-col gap-4 rounded-xl border-[6px] border-[#2A2320] bg-tinta p-4 text-velino shadow-3 lg:h-full lg:max-h-[430px] ${doProfessor ? "" : "max-lg:hidden"}`}>
              <div className="h-[96px] shrink-0 overflow-hidden rounded-md"><Slide n={slide} mini /></div>
              <div className="flex items-center justify-between">
                <span className="dado">24:10</span>
                <span className={`rounded-full px-2.5 py-1 text-[13px] transition-colors ${etapa >= 2 ? "bg-rubrika-500" : "bg-white/10"}`}>✋ {etapa >= 2 ? 3 : 2}</span>
              </div>
              {etapa === 2 ? (
                <div className="viaja rounded-md bg-velino p-3 text-tinta">
                  <p className="text-[14px] leading-snug">A planta respira de noite também?</p>
                  <p className="mt-1.5 text-[12px] text-sepia">Dúvida anônima, agora</p>
                </div>
              ) : (
                <p className="text-[13px] leading-snug text-pergaminho-escuro">Slide {slide + 1} de 3</p>
              )}
              <div className="mt-auto flex justify-between">
                {([[-1, "M15 5l-7 7 7 7", "Slide anterior"], [1, "M9 5l7 7-7 7", "Próximo slide"]] as const).map(([d, s, rotulo]) => (
                  <button key={d} type="button" aria-label={rotulo} disabled={slide + d < 0 || slide + d > 2} onClick={() => setSlide(slide + d)}
                    className="grid size-[80px] place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-rubrika-700 active:scale-95 disabled:pointer-events-none disabled:opacity-40">
                    <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={s} /></svg>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mx-auto aspect-[16/10] max-h-full w-full max-w-[660px] max-lg:order-first">
              <div className="size-full overflow-hidden rounded-lg border-[6px] border-tinta bg-velino shadow-3">
                {etapa === 4 ? <Podio /> : <Slide n={slide} />}
              </div>
              {etapa !== 4 && (
                <div className={`absolute right-[6%] bottom-[9%] aspect-square w-[20%] border border-ouro bg-velino outline outline-offset-2 outline-ouro ${etapa === 1 ? "pulsa" : ""}`}><QR /></div>
              )}
              {etapa === 3 && (
                <div aria-hidden className="absolute right-0 bottom-[34%] lg:-right-6">
                  {[...EMOJIS, "💡"].map((e, i) => (
                    <span key={i} className="reacao vidro absolute right-0 bottom-0 grid size-12 place-items-center rounded-full text-2xl shadow-2" style={{ "--i": i, "--dx": `${((i * 29) % 48) - 24}px` } as CSSProperties}>{e}</span>
                  ))}
                </div>
              )}
            </div>

            <div className={`relative mx-auto flex h-[430px] w-[220px] flex-col gap-4 rounded-xl border-[6px] border-tinta bg-pergaminho p-4 shadow-3 lg:h-full lg:max-h-[430px] ${doProfessor ? "max-lg:hidden" : ""}`}>
              {etapa === 0 ? (
                <div className="grid flex-1 content-center justify-items-center gap-4 text-center">
                  <div className="size-24 border border-ouro p-1"><QR /></div>
                  <p className="text-[14px] leading-snug text-sepia">Aponte a câmera para entrar na aula</p>
                </div>
              ) : etapa === 4 ? (
                <div className="entra flex min-h-0 flex-1 flex-col gap-2">
                  <p className="mb-1 text-[15px] leading-snug font-medium">Onde acontece a fotossíntese?</p>
                  {["Raiz", "Cloroplasto", "Caule", "Flor"].map((o, i) => <p key={o} className={`rounded-sm border px-3 py-2 text-[14px] ${i === 1 ? "border-rubrika-700 bg-rubrika-700 text-white" : "border-pergaminho-escuro bg-white"}`}>{o}</p>)}
                  <p className="dado mt-auto text-sepia">+120 pontos</p>
                </div>
              ) : (
                <>
                  <div className="h-[96px] shrink-0 overflow-hidden rounded-md border border-pergaminho-escuro"><Slide n={slide} mini /></div>
                  <p className="text-[13px] leading-snug text-sepia">Ao vivo, 3º B</p>
                  <div className={`mt-auto flex justify-between rounded-full bg-white px-2.5 py-2 text-[20px] leading-none transition-shadow ${etapa === 3 ? "ring-2 ring-rubrika-500" : "shadow-1"}`} aria-hidden>{EMOJIS.map((e) => <span key={e}>{e}</span>)}</div>
                  <p className={`grid min-h-12 place-items-center rounded-full text-[14px] font-medium text-white transition-all ${etapa === 2 ? "scale-95 bg-rubrika-900 ring-3 ring-rubrika-300" : "bg-rubrika-700"}`}>✋ Tenho uma dúvida</p>
                </>
              )}
            </div>
          </div>

          <div className="grid shrink-0 border-pergaminho-escuro max-lg:order-first max-lg:border-l lg:grid-cols-5 lg:border-t">
            {ETAPAS.map(([nome, frase], i) => (
              <button key={nome} type="button" aria-pressed={i === etapa} onClick={() => escolher(i)}
                className={`relative flex flex-col px-4 py-3 text-left transition-colors lg:py-4 lg:not-last:border-r lg:not-last:border-pergaminho-escuro ${i === etapa ? "bg-rubrika-100" : "hover:bg-pergaminho"}`}>
                <span className={`absolute bg-rubrika-700 transition-transform duration-300 max-lg:inset-y-0 max-lg:-left-px max-lg:w-0.5 lg:inset-x-0 lg:-top-px lg:h-0.5 lg:origin-left ${i === etapa ? "" : "scale-0"}`} />
                <span className={`font-display text-lg ${i === etapa ? "text-rubrika-700" : ""}`}>{nome}</span>
                <span className={`text-[14px] leading-snug text-sepia ${i === etapa ? "" : "max-lg:hidden"}`}>{frase}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
