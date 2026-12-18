"use client";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useCena } from "@/lib/useCena";
import { Tinta } from "../Tinta";

const Objetos = dynamic(() => import("../tres/Palco3D").then((m) => m.ObjetosDeFormato), { ssr: false });

function Flashcard() {
  const [v, setV] = useState(false);
  const face = "col-start-1 row-start-1 flex flex-col justify-between rounded-md p-6 text-left";
  return (
    <button type="button" onClick={() => setV(!v)} aria-label={v ? "Verso: absorve a luz que move a fotossíntese. Virar carta" : "Frente: o que faz a clorofila? Virar carta"} className="block h-[230px] w-full [perspective:1100px]">
      <span className={`carta grid size-full ${v ? "virada" : ""}`}>
        <span className={`${face} bg-rubrika-700 text-white`}><span className="text-[30px] leading-[1.1] font-medium tracking-tight">O que faz a clorofila?</span><span className="text-[14px]">Toque para virar</span></span>
        <span className={`${face} bg-pergaminho [transform:rotateY(180deg)]`}><span className="text-[26px] leading-[1.15] font-medium tracking-tight">Absorve a luz que move a fotossíntese.</span><span className="dado text-rubrika-700">pág. 12</span></span>
      </span>
    </button>
  );
}

const OPCOES = ["Nitrogênio", "Oxigênio", "Hidrogênio", "Metano"];
function Quiz() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div>
      <p className="mb-5 text-[22px] leading-tight font-medium tracking-tight">Que gás a planta libera na fotossíntese?</p>
      <div className="grid gap-2">
        {OPCOES.map((o, i) => {
          const certa = sel !== null && i === 1, errada = sel === i && i !== 1;
          return (
            <button key={o} type="button" onClick={() => setSel(i)} className="flex min-h-12 items-center rounded-sm bg-pergaminho px-4 text-left transition-colors hover:bg-pergaminho-escuro">
              {certa ? <Tinta tipo="circulo" grosso={4.5} ms={600}>{o}</Tinta> : errada ? <Tinta tipo="risco" grosso={5} ms={400}>{o}</Tinta> : o}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 h-5 text-[14px] text-sepia">{sel === null ? "Escolha uma resposta" : sel === 1 ? "Isso. O oxigênio vem da água." : "Quase. A certa é oxigênio."}</p>
    </div>
  );
}

const Play = ({ pausa }: { pausa?: boolean }) => <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden><path d={pausa ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5l11 7-11 7z"} /></svg>;

const FORMAS: { nome: string; frase: string; demo: ReactNode }[] = [
  { nome: "Um material", frase: "O professor sobe o conteúdo uma vez.", demo: (
    <div className="font-mono text-[14px] leading-[1.8]">
      <p className="mb-4 font-sans text-[15px] font-medium">fotossintese-aula-3.pdf</p>
      <p><b className="text-rubrika-700"># </b>Fotossíntese</p><p><b className="text-rubrika-700">## </b>O que entra</p><p>luz, água, gás carbônico</p><p><b className="text-rubrika-700">## </b>O que sai</p><p>glicose, oxigênio</p>
    </div>) },
  { nome: "Conversa", frase: "Pergunte ao material e veja a fonte.", demo: (
    <div className="text-[16px] leading-snug">
      <p className="ml-auto w-fit max-w-[88%] rounded-[20px_20px_5px_20px] bg-tinta px-4 py-3 text-velino">Por que a fotossíntese precisa de luz?</p>
      <p className="mt-3 max-w-[94%] rounded-[20px_20px_20px_5px] bg-pergaminho px-4 py-3">É a luz que dá energia para quebrar a água e formar glicose. <span className="whitespace-nowrap text-rubrika-700"><Tinta tipo="circulo" grosso={4} atraso={500}>pág. 12</Tinta></span></p>
    </div>) },
  { nome: "Flashcards", frase: "Para quem memoriza repetindo.", demo: <Flashcard /> },
  { nome: "Quiz", frase: "Para quem aprende errando.", demo: <Quiz /> },
  { nome: "Áudio", frase: "Para ouvir no caminho.", demo: (
    <div>
      <div className="onda flex h-28 items-center gap-1" aria-hidden>{Array.from({ length: 32 }, (_, i) => <i key={i} className={`flex-1 rounded-full ${i < 13 ? "bg-rubrika-500" : "bg-rubrika-300"}`} style={{ height: `${24 + ((i * 37) % 74)}%`, "--i": i } as CSSProperties} />)}</div>
      <div className="mt-5 flex items-center gap-4"><span className="grid size-14 place-items-center rounded-full bg-rubrika-700 text-white"><Play pausa /></span><p className="leading-snug"><span className="block font-medium">Resumo, 6 min</span><span className="text-sepia">Fotossíntese, aula 3</span></p></div>
    </div>) },
  { nome: "Filminho", frase: "Para quem precisa ver acontecer.", demo: (
    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-md bg-malaquita text-white">
      <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" aria-hidden><circle cx="310" cy="70" r="46" fill="#d19a3a" /><path d="M0 230Q200 190 400 236V300H0z" fill="#334b36" /><path d="M170 250C172 200 168 170 176 120" stroke="#1f2f22" strokeWidth="8" fill="none" /><path d="M172 190c-50 0-78-28-86-66 48 0 78 24 86 66zM173 160c46 0 72-28 78-64-46 0-72 22-78 64z" fill="#a9c69a" /></svg>
      <span className="relative grid size-16 place-items-center rounded-full bg-velino text-rubrika-700 shadow-3"><Play /></span>
      <p className="absolute inset-x-4 bottom-3 text-[15px] font-medium">Como a folha faz açúcar com luz</p>
    </div>) },
];

export function Formatos() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  useCena(ref, useCallback((p: number) => setAtivo(Math.min(5, Math.floor(p * 6))), []));

  const escolher = (i: number) => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setAtivo(i);
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 0.5) / 6), behavior: "smooth" });
  };
  const f = FORMAS[ativo];

  return (
    <section id="formas" ref={ref} className="cena noite" style={{ "--h": "640vh" } as CSSProperties}>
      <div className="palco">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(48%_58%_at_52%_52%,rgba(139,30,50,.5),transparent)]" />
        <div className="absolute inset-x-0 top-[15%] h-[34%] lg:inset-y-0 lg:top-[4%] lg:right-[27%] lg:left-[29%] lg:h-[96%]"><Objetos ativo={ativo} /></div>

        <div className="folio relative flex h-full flex-col pt-24 pb-6 lg:pt-28 lg:pb-12 baixa:!pt-22 baixa:!pb-6">
          <h2 className="h2 max-lg:!text-[32px] baixa:!text-[46px]">Um material.<br className="max-lg:hidden" /> Cada aluno<br /> <Tinta tipo="duplo" grosso={8} atraso={300}>do seu jeito.</Tinta></h2>
          <div className="mt-auto grid items-end gap-6 lg:grid-cols-[1fr_400px]">
            <ol className="hidden flex-col items-start gap-1 lg:flex">
              {FORMAS.map((x, i) => (
                <li key={x.nome}>
                  <button type="button" aria-pressed={i === ativo} onClick={() => escolher(i)} className={`py-1 text-left text-[clamp(22px,2.1vw,32px)] leading-tight baixa:!text-[21px] font-medium tracking-tight transition-colors duration-300 ${i === ativo ? "text-white" : "text-white/55 hover:text-white"}`}>
                    <Tinta tipo="sublinhado" passar grosso={5.5} seed={i + 4}>{x.nome}</Tinta>
                  </button>
                </li>
              ))}
            </ol>
            <div className="[perspective:1400px] baixa:[zoom:.8]">
              <p className="mb-1 text-[26px] font-medium tracking-tight lg:hidden">{f.nome}</p>
              <p key={f.frase} className="sobe mb-4 text-[17px] text-white/80">{f.frase}</p>
              <div key={f.nome} className="sobe rounded-lg bg-white p-5 text-tinta shadow-3 sm:p-6">{f.demo}</div>
              <div aria-hidden className="mt-5 flex gap-1.5 lg:hidden">{FORMAS.map((x, i) => <i key={x.nome} className={`h-1 flex-1 rounded-full ${i <= ativo ? "bg-viva" : "bg-white/20"}`} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
