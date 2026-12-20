"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useCena } from "@/lib/useCena";
import { useIdioma } from "../Idioma";
import { ObjetosDeFormato as Objetos } from "../Desenhos";
import { PontoViajante, Sinal } from "../Sinais";
import { Tinta } from "../Tinta";

function Flashcard() {
  const [v, setV] = useState(false);
  const { t } = useIdioma();
  const face = "col-start-1 row-start-1 flex flex-col justify-between rounded-md p-6 text-left";
  return (
    <button type="button" onClick={() => setV(!v)} aria-label={v ? t("Verso: absorve a luz que move a fotossíntese. Virar carta", "Back: it absorbs the light that powers photosynthesis. Flip card") : t("Frente: o que faz a clorofila? Virar carta", "Front: what does chlorophyll do? Flip card")} className="block h-[230px] w-full [perspective:1100px]">
      <span className={`carta grid size-full ${v ? "virada" : ""}`}>
        <span className={`${face} bg-rubrika-700 text-white`}><span className="text-[30px] leading-[1.1] font-medium tracking-tight">{t("O que faz a clorofila?", "What does chlorophyll do?")}</span><span className="text-[14px]">{t("Toque para virar", "Tap to flip")}</span></span>
        <span className={`${face} bg-pergaminho [transform:rotateY(180deg)]`}><span className="text-[26px] leading-[1.15] font-medium tracking-tight">{t("Absorve a luz que move a fotossíntese.", "It absorbs the light that powers photosynthesis.")}</span><span className="dado text-rubrika-700">{t("pág. 12", "p. 12")}</span></span>
      </span>
    </button>
  );
}

const OPCOES = { pt: ["Nitrogênio", "Oxigênio", "Hidrogênio", "Metano"], en: ["Nitrogen", "Oxygen", "Hydrogen", "Methane"] };
function Quiz() {
  const [sel, setSel] = useState<number | null>(null);
  const { l, t } = useIdioma();
  return (
    <div>
      <p className="mb-5 text-[22px] leading-tight font-medium tracking-tight">{t("Que gás a planta libera na fotossíntese?", "Which gas does a plant release during photosynthesis?")}</p>
      <div className="grid gap-2">
        {OPCOES[l].map((o, i) => {
          const certa = sel !== null && i === 1, errada = sel === i && i !== 1;
          return (
            <button key={o} type="button" onClick={() => setSel(i)} className="flex min-h-12 items-center rounded-sm bg-pergaminho px-4 text-left transition-colors hover:bg-pergaminho-escuro">
              {certa ? <Tinta tipo="circulo" grosso={4.5} ms={600}>{o}</Tinta> : errada ? <Tinta tipo="risco" grosso={5} ms={400}>{o}</Tinta> : o}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 h-5 text-[14px] text-sepia">{sel === null ? t("Escolha uma resposta", "Pick an answer") : sel === 1 ? t("Isso. O oxigênio vem da água.", "Right. The oxygen comes from water.") : t("Quase. A certa é oxigênio.", "Close. The answer is oxygen.")}</p>
    </div>
  );
}

const Play = ({ pausa }: { pausa?: boolean }) => <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden><path d={pausa ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5l11 7-11 7z"} /></svg>;

const formas = (t: <T>(pt: T, en: T) => T): { nome: string; frase: string; demo: ReactNode }[] => [
  { nome: t("Um material", "One material"), frase: t("O professor sobe o conteúdo uma vez.", "The teacher uploads the content once."), demo: (
    <div className="font-mono text-[14px] leading-[1.8]">
      <p className="mb-4 font-sans text-[15px] font-medium">{t("fotossintese-aula-3.pdf", "photosynthesis-class-3.pdf")}</p>
      <p><b className="text-rubrika-700"># </b>{t("Fotossíntese", "Photosynthesis")}</p><p><b className="text-rubrika-700">## </b>{t("O que entra", "What goes in")}</p><p>{t("luz, água, gás carbônico", "light, water, carbon dioxide")}</p><p><b className="text-rubrika-700">## </b>{t("O que sai", "What comes out")}</p><p>{t("glicose, oxigênio", "glucose, oxygen")}</p>
    </div>) },
  { nome: t("Conversa", "Chat"), frase: t("Pergunte ao material e veja a fonte.", "Ask the material and see the source."), demo: (
    <div className="text-[16px] leading-snug">
      <p className="ml-auto w-fit max-w-[88%] rounded-[20px_20px_5px_20px] bg-tinta px-4 py-3 text-velino">{t("Por que a fotossíntese precisa de luz?", "Why does photosynthesis need light?")}</p>
      <p className="mt-3 max-w-[94%] rounded-[20px_20px_20px_5px] bg-pergaminho px-4 py-3">{t("É a luz que dá energia para quebrar a água e formar glicose.", "Light provides the energy to split water and make glucose.")} <span className="whitespace-nowrap text-rubrika-700"><Tinta tipo="circulo" grosso={4} atraso={500}>{t("pág. 12", "p. 12")}</Tinta></span></p>
    </div>) },
  { nome: "Flashcards", frase: t("Para quem memoriza repetindo.", "For those who learn by repetition."), demo: <Flashcard /> },
  { nome: "Quiz", frase: t("Para quem aprende errando.", "For those who learn from mistakes."), demo: <Quiz /> },
  { nome: t("Áudio", "Audio"), frase: t("Para ouvir no caminho.", "To listen on the way."), demo: (
    <div>
      <div className="onda flex h-28 items-center gap-1" aria-hidden>{Array.from({ length: 32 }, (_, i) => <i key={i} className={`flex-1 rounded-full ${i < 13 ? "bg-rubrika-500" : "bg-rubrika-300"}`} style={{ height: `${24 + ((i * 37) % 74)}%`, "--i": i } as CSSProperties} />)}</div>
      <div className="mt-5 flex items-center gap-4"><span className="grid size-14 place-items-center rounded-full bg-rubrika-700 text-white"><Play pausa /></span><p className="leading-snug"><span className="block font-medium">{t("Resumo, 6 min", "Summary, 6 min")}</span><span className="text-sepia">{t("Fotossíntese, aula 3", "Photosynthesis, class 3")}</span></p></div>
    </div>) },
  { nome: t("Vídeo", "Video"), frase: t("Para quem precisa ver acontecer.", "For those who need to see it happen."), demo: (
    <div>
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-md bg-tinta text-velino">
        <svg viewBox="0 0 400 225" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="318" cy="56" r="24" fill="#B8893B" />
          <path d="M0 178Q200 150 400 182V225H0z" fill="#5C5048" />
          <path d="M196 186C197 156 194 134 200 104" stroke="#F5EEE3" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M197 150c-36 0-56-20-62-46 34 0 56 17 62 46zM198 128c32 0 52-20 56-45-32 0-52 15-56 45z" fill="#F5EEE3" />
        </svg>
        <span className="relative grid size-14 place-items-center rounded-full bg-viva text-white shadow-3"><Play /></span>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="dado text-sepia">1:12</span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-pergaminho-escuro"><span className="block h-full w-[38%] rounded-full bg-viva" /></span>
        <span className="dado text-sepia">3:05</span>
      </div>
      <p className="mt-3 text-[15px] font-medium">{t("Como a folha faz açúcar com luz", "How a leaf makes sugar from light")}</p>
    </div>) },
];

export function Formatos() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  const { t } = useIdioma();
  const FORMAS = formas(t);
  useCena(ref, useCallback((p: number) => setAtivo(Math.min(5, Math.floor(p * 6))), []));

  // O cartão anterior fica um instante na tela, saindo, enquanto o novo chega: a troca vira passagem.
  const [saindo, setSaindo] = useState<number | null>(null);
  const ultimo = useRef(0);
  useEffect(() => {
    if (ultimo.current === ativo) return;
    setSaindo(ultimo.current);
    ultimo.current = ativo;
    const id = setTimeout(() => setSaindo(null), 700);
    return () => clearTimeout(id);
  }, [ativo]);

  const escolher = (i: number) => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setAtivo(i);
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 0.5) / 6), behavior: "smooth" });
  };
  const f = FORMAS[ativo];

  return (
    <section id="how-it-works" ref={ref} className="cena noite" style={{ "--h": "640vh" } as CSSProperties}>
      <span id="formas" aria-hidden className="absolute top-0" />{/* endereço antigo: links já compartilhados continuam abrindo aqui */}
      <div className="palco">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(48%_58%_at_52%_52%,rgba(139,30,50,.5),transparent)]" />
        <div className="absolute inset-x-0 top-[15%] h-[34%] lg:inset-y-0 lg:top-[4%] lg:right-[27%] lg:left-[29%] lg:h-[96%]"><Objetos ativo={ativo} /></div>

        <div className="folio relative flex h-full flex-col pt-24 pb-6 lg:pt-28 lg:pb-12 baixa:!pt-22 baixa:!pb-6">
          <h2 className="h2 max-lg:!text-[32px] baixa:!text-[46px]">{t("Um material.", "One material.")}<br className="max-lg:hidden" /> {t("Cada aluno", "Every student")}<br /> <Tinta key={t("pt", "en")} tipo="duplo" grosso={8} atraso={300}>{t("do seu jeito.", "their own way.")}</Tinta></h2>
          <div className="mt-auto grid items-end gap-6 lg:grid-cols-[1fr_400px]">
            <ol className="relative hidden flex-col items-start gap-1 pl-6 lg:flex">
              <li aria-hidden className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-white/12"><span className="block w-full rounded-full bg-viva transition-[height] duration-700 ease-[var(--ease-papel)]" style={{ height: `${((ativo + 0.5) / FORMAS.length) * 100}%` }} /></li>
              <PontoViajante ativo={ativo} />
              {FORMAS.map((x, i) => (
                <li key={i} className={`flex items-center gap-3.5 transition-colors duration-300 ${i === ativo ? "text-white" : "text-white/45"}`}>
                  <span data-sinal={i} className="block size-8 shrink-0 baixa:size-6"><Sinal n={i} vivo={i === ativo} ponto={false} className="size-full" /></span>
                  <button type="button" aria-pressed={i === ativo} onClick={() => escolher(i)} className={`py-1 text-left text-[clamp(22px,2.1vw,32px)] leading-tight baixa:!text-[21px] font-medium tracking-tight transition-colors duration-300 ${i === ativo ? "text-white" : "text-white/55 hover:text-white"}`}>
                    <Tinta tipo="sublinhado" passar grosso={5.5} seed={i + 4}>{x.nome}</Tinta>
                  </button>
                </li>
              ))}
            </ol>
            <div className="[perspective:1400px] baixa:[zoom:.8]">
              <p key={"de" + ativo} className="chega mb-3 flex items-center gap-2.5 text-[14px] text-white/70">
                <span className="dado rounded-full bg-white/10 px-3 py-1.5 text-white/85">{t("fotossintese-aula-3.pdf", "photosynthesis-class-3.pdf")}</span>
                {ativo > 0 ? <><svg viewBox="0 0 64 14" className="flecha h-3.5 w-16 shrink-0 overflow-visible text-viva" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path pathLength={1} d="M2 8C16 3 34 12 58 7" /><path pathLength={1} d="M51 2.5 59 7l-7.5 5" /></svg><span className="font-medium text-white">{f.nome}</span></> : <span>{t("o ponto de partida", "the starting point")}</span>}
              </p>
              <p className="mb-1 flex items-center gap-2.5 text-[26px] font-medium tracking-tight lg:hidden"><Sinal key={ativo} n={ativo} vivo className="size-7" />{f.nome}</p>
              <p key={f.frase} className="chega mb-4 text-[17px] text-white/80">{f.frase}</p>
              <div className="grid items-end">
                {saindo !== null && saindo !== ativo && <div key={"sai" + saindo} aria-hidden inert className="sai col-start-1 row-start-1 rounded-lg bg-white p-5 text-tinta shadow-3 sm:p-6">{FORMAS[saindo].demo}</div>}
                <div key={f.nome} className="chega col-start-1 row-start-1 rounded-lg bg-white p-5 text-tinta shadow-3 sm:p-6">{f.demo}</div>
              </div>
              <div aria-hidden className="mt-5 flex gap-1.5 lg:hidden">{FORMAS.map((_, i) => <i key={i} className={`h-1 flex-1 rounded-full ${i <= ativo ? "bg-viva" : "bg-white/20"}`} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
