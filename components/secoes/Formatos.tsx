"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useCena } from "@/lib/useCena";
import { Marcado } from "../Titulo";
import { Tinteiro } from "../Tinteiro";

const r = (de: number, dur: number) => ({ "--de": de, "--dur": dur }) as CSSProperties;
const inicio = (i: number) => 0.34 + i * 0.11;
const CABELOS = ["M12 13c0-8 12-8 12 0-3-3-9-3-12 0z", "M11 18c-1-13 15-13 14 0l-2-6h-9z", "M13 10a5 5 0 1 1 10 0z", "M12 12c2-7 10-7 12 0l-5-2z", "M11 14C9 3 27 3 25 14l-3-5h-8z"];

function Cartao({ i, nome, className = "", mascote, children }: { i: number; nome: string; className?: string; mascote?: ReactNode; children: ReactNode }) {
  return (
    <div data-alvo className={`relative ${className}`}>
      {mascote && (
        <div className="absolute -top-[46px] right-7 size-[64px] overflow-hidden">
          <div className="ramp espia" style={r(0.9 + i * 0.012, 0.05)}>{mascote}</div>
        </div>
      )}
      <article className="ramp acende vidro relative z-10 flex h-full flex-col rounded-lg p-5 shadow-2" style={r(inicio(i) + 0.05, 0.06)}>
        <header className="mb-3 flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="size-8 shrink-0 rounded-full bg-rubrika-100" fill="none" stroke="#8B1E32" strokeWidth="1.5" aria-hidden>
            <circle cx="18" cy="14" r="5.5" /><path d="M7 33c0-8 5-11 11-11s11 3 11 11" /><path fill="#8B1E32" d={CABELOS[i]} />
          </svg>
          <h3 className="!font-sans text-[15px] !font-medium">{nome}</h3>
        </header>
        <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
      </article>
    </div>
  );
}

function Flashcard() {
  const [v, setV] = useState(false);
  const face = "col-start-1 row-start-1 flex flex-col justify-between rounded-md p-4 text-left";
  return (
    <button type="button" onClick={() => setV(!v)} aria-label={v ? "Verso: absorve a luz que move a fotossíntese. Virar carta" : "Frente: o que faz a clorofila? Virar carta"} className="min-h-[130px] flex-1 [perspective:900px]">
      <span className={`carta grid size-full ${v ? "virada" : ""}`}>
        <span className={`${face} bg-rubrika-700 text-white`}>
          <span className="font-display text-[22px] leading-tight">O que faz a clorofila?</span>
          <span className="text-[13px]">Toque para virar</span>
        </span>
        <span className={`${face} bg-white [transform:rotateY(180deg)]`}>
          <span className="font-display text-[20px] leading-tight">Absorve a luz que move a fotossíntese.</span>
          <span className="dado text-rubrika-700">pág. 12</span>
        </span>
      </span>
    </button>
  );
}

const OPCOES = ["Nitrogênio", "Oxigênio", "Hidrogênio", "Metano"];
function Quiz() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div>
      <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-rubrika-100"><div className="h-full w-3/5 rounded-full bg-rubrika-700" /></div>
      <p className="mb-3 text-[15px] leading-snug font-medium">Que gás a planta libera na fotossíntese?</p>
      <div className="grid grid-cols-2 gap-2">
        {OPCOES.map((o, i) => {
          const certa = sel !== null && i === 1;
          const errada = sel === i && i !== 1;
          return (
            <button key={o} type="button" onClick={() => setSel(i)}
              className={`min-h-11 rounded-sm border px-2.5 text-left text-[13px] transition-colors ${certa ? "border-malaquita bg-malaquita text-white" : errada ? "border-rubrika-700 bg-rubrika-100 text-rubrika-700" : "border-pergaminho-escuro bg-white/80 hover:border-rubrika-500"}`}>
              {certa ? "✓ " : errada ? "✕ " : ""}{o}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">{sel === null ? "" : sel === 1 ? "Resposta certa" : "Resposta incorreta. A certa é oxigênio"}</p>
    </div>
  );
}

export function Formatos() {
  const ref = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const [fios, setFios] = useState<string[]>([]);
  useCena(ref);

  // Os fios partem do Códice e chegam a cada cartão: medidos no layout real.
  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    const medir = () => {
      const orig = el.querySelector<HTMLElement>("[data-codice]")!;
      const x0 = orig.offsetLeft + orig.offsetWidth;
      setFios([...el.querySelectorAll<HTMLElement>("[data-alvo]")].map((a, i) => {
        const y0 = orig.offsetTop + orig.offsetHeight * (0.22 + i * 0.14);
        const x1 = a.offsetLeft + 2;
        const y1 = a.offsetTop + a.offsetHeight / 2;
        const m = Math.min((x1 - x0) * 0.5, 90);
        return `M${x0} ${y0} C${x0 + m} ${y0} ${x1 - m} ${y1} ${x1} ${y1}`;
      }));
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="formas" ref={ref} className="cena bg-velino" style={{ "--h": "500vh" } as CSSProperties}>
      <div className="palco flex flex-col max-lg:py-24 lg:pt-28 lg:pb-8 baixa:pt-24 baixa:pb-4">
        <div aria-hidden className="pergaminho absolute inset-0" />
        <div aria-hidden className="absolute inset-0" style={{ background: "var(--aura-rubrika)", opacity: "calc(var(--p) * 0.8)" }} />

        <div className="folio relative flex flex-col gap-x-14 gap-y-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="h2 lg:shrink-0 baixa:text-[40px]">Um material.<br className="baixa:hidden" />{" "}<Marcado>Cada aluno, do seu jeito.</Marcado></h2>
          <p className="corpo-l max-w-[52ch] lg:!text-[18px] baixa:!text-[15px]">
            O professor sobe o conteúdo uma vez. A Rubrika transforma em conversa, flashcards, quiz, áudio ou vídeo, e cada aluno escolhe como aprende melhor.
          </p>
        </div>

        <div className="folio relative compacta mt-12 min-h-0 flex-1 lg:mt-16">
          <div ref={palco} className="relative grid h-full gap-x-6 gap-y-12 sm:grid-cols-2 lg:max-h-[600px] lg:grid-cols-[290px_40px_1.15fr_1fr_0.72fr] lg:grid-rows-2 lg:gap-y-8">
            <svg className="pointer-events-none absolute inset-0 size-full overflow-visible max-lg:hidden" aria-hidden>
              {fios.map((d, i) => <path key={i} className="ramp fio" style={r(inicio(i), 0.08)} pathLength={1} d={d} />)}
            </svg>

            <div data-codice className="relative min-h-0 sm:col-span-2 lg:col-span-1 lg:row-span-2">
              <div className="ramp absolute inset-x-5 top-[18%] z-10 rounded-lg border-[1.5px] border-dashed border-rubrika-500 bg-velino p-5 shadow-3 max-lg:hidden"
                style={{ ...r(0.17, 0.15), opacity: "calc(1 - var(--a))", filter: "blur(calc(var(--a) * 14px))", transform: "translateY(calc((0.12 - min(var(--p), 0.12)) * -700px)) scale(calc(1 + var(--a) * 0.12))" }}>
                <div className="mb-10 grid h-14 w-11 place-items-end rounded-[4px_14px_4px_4px] bg-rubrika-700 p-1.5 font-mono text-[11px] text-white">PDF</div>
                <p className="font-medium">fotossintese-aula-3.pdf</p>
                <p className="text-sm text-sepia">Solto no Scriptorium</p>
              </div>
              <div className="ramp flex h-full flex-col border border-pergaminho-escuro bg-pergaminho shadow-1"
                style={{ ...r(0.2, 0.13), opacity: "calc(var(--a) * var(--a))", filter: "blur(calc((1 - var(--a)) * 10px))" }}>
                <div className="flex items-center justify-between border-b border-pergaminho-escuro px-5 py-3">
                  <span className="font-display text-lg">Códice<span className="text-rubrika-700">.</span></span>
                  <span className="dado text-sepia">aula-3.md</span>
                </div>
                <pre className="min-h-0 flex-1 overflow-hidden p-5 baixa:py-3 baixa:leading-[1.5] font-mono text-[14px] leading-[1.7] whitespace-pre-wrap">
                  <b className="text-rubrika-700"># </b>Fotossíntese{"\n\n"}
                  <b className="text-rubrika-700">## </b>O que entra{"\n"}
                  <b className="text-rubrika-500">- </b>luz{"\n"}
                  <b className="text-rubrika-500">- </b>água{"\n"}
                  <b className="text-rubrika-500">- </b>gás carbônico{"\n\n"}
                  <b className="text-rubrika-700">## </b>O que sai{"\n"}
                  <b className="text-rubrika-500">- </b>glicose{"\n"}
                  <b className="text-rubrika-500">- </b>oxigênio{"\n\n"}
                  A <b className="text-lazuli">**clorofila**</b> absorve a luz e inicia a reação.
                </pre>
                <p className="border-t border-pergaminho-escuro px-5 py-3 text-sm text-sepia">Um material. Todas as formas.</p>
              </div>
            </div>

            <Cartao i={0} nome="Conversa" className="lg:col-start-3 lg:row-start-1" mascote={<Tinteiro quem="lazuli" />}>
              <p className="ml-auto max-w-[90%] rounded-[16px_16px_4px_16px] bg-tinta px-3.5 py-2.5 text-[14px] leading-snug text-velino">Por que a fotossíntese precisa de luz?</p>
              <p className="mt-2.5 max-w-[94%] rounded-[16px_16px_16px_4px] bg-white px-3.5 py-2.5 text-[14px] leading-snug">
                É a luz que dá energia para quebrar a água e formar glicose. <span className="whitespace-nowrap text-lazuli underline">pág. 12</span>
              </p>
            </Cartao>
            <Cartao i={1} nome="Flashcards" className="lg:col-start-4 lg:row-start-1" mascote={<Tinteiro quem="rubi" />}><Flashcard /></Cartao>
            <Cartao i={2} nome="Perguntas e respostas" className="lg:col-start-3 lg:row-start-2"><Quiz /></Cartao>
            <Cartao i={3} nome="Áudio" className="lg:col-start-4 lg:row-start-2">
              <div className="onda flex h-16 items-center gap-[3px]" aria-hidden>
                {Array.from({ length: 30 }, (_, i) => (
                  <i key={i} className={`flex-1 rounded-full ${i < 12 ? "bg-rubrika-700" : "bg-rubrika-300"}`} style={{ height: `${28 + ((i * 37) % 70)}%`, "--i": i } as CSSProperties} />
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rubrika-700 text-white"><svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg></span>
                <p className="text-[14px] leading-snug"><span className="block font-medium">Resumo · 6 min</span><span className="text-sepia">Fotossíntese, aula 3</span></p>
              </div>
            </Cartao>
            <Cartao i={4} nome="Filminho" className="sm:col-span-2 lg:col-span-1 lg:col-start-5 lg:row-span-2 lg:row-start-1" mascote={<Tinteiro quem="velin" />}>
              <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-md bg-[linear-gradient(180deg,#E3A9B2,#F5EEE3_62%,#4F6F52_62%,#334B36)]">
                <svg viewBox="0 0 160 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden>
                  <circle cx="118" cy="58" r="24" fill="#B8893B" />
                  <path stroke="#B8893B" strokeWidth="3" strokeLinecap="round" d="M96 82L84 106M112 92l-6 26M78 64L58 74" />
                  <path d="M80 250C82 210 78 190 80 150" stroke="#334B36" strokeWidth="5" fill="none" />
                  <path d="M80 200C50 200 34 180 30 158c28 0 46 14 50 42zM80 178c28 0 44-18 48-40-28 0-44 14-48 40zM80 154c-14-10-16-28-8-44 14 8 18 26 8 44z" fill="#4F6F52" />
                </svg>
                <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-velino text-rubrika-700 shadow-3"><svg viewBox="0 0 24 24" className="ml-1 size-6" fill="currentColor" aria-hidden><path d="M7 4l13 8-13 8z" /></svg></span>
                <p className="absolute inset-x-3 bottom-3 text-[14px] leading-snug font-medium text-white">Como a folha faz açúcar com luz</p>
              </div>
            </Cartao>
          </div>
        </div>
      </div>
    </section>
  );
}
