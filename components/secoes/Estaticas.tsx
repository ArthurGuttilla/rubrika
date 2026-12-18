"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Nota, Tinta } from "../Tinta";

const CenaLacre = dynamic(() => import("../tres/Palco3D").then((m) => m.CenaLacre), { ssr: false });

const DIAS = [["Seg", 14], ["Ter", 15], ["Qua", 16], ["Qui", 17], ["Sex", 18]] as const;

export function DepoisDoSinal() {
  return (
    <section className="secao overflow-x-clip bg-pergaminho">
      <div className="folio">
        <h2 className="h1">A aula continua<br /><Tinta tipo="duplo" grosso={10}>depois do sinal.</Tinta></h2>

        <div className="mt-24 grid gap-x-16 gap-y-10 lg:mt-36 lg:grid-cols-[300px_1fr]">
          <div>
            <h3 className="h3">Crônica</h3>
            <p className="mt-2 text-sepia">A aula gravada vira resumo, com a checagem dos fatos feita antes de chegar ao aluno.</p>
          </div>
          <div>
            <p className="text-[clamp(28px,4.1vw,66px)] leading-[1.55] font-medium tracking-[-0.03em]">
              Priestley mostrou que a planta renova o ar em{" "}
              <span className="relative inline-block">
                <Tinta tipo="risco" grosso={9} atraso={200}>1871</Tinta>
                <Nota atraso={1100} className="absolute -top-[0.5em] left-[14%] !text-[1.15em] -rotate-6">1771</Nota>
              </span>
              , com uma vela e um ramo de <Tinta tipo="sublinhado" grosso={6} atraso={1700}>hortelã</Tinta>.
            </p>
            <p className="mt-10 max-w-[52ch] text-[17px] text-sepia">A data dita na aula difere da fonte. A Rubrika aponta, e o professor decide antes de publicar.</p>
          </div>
        </div>

        <div className="mt-28 grid gap-6 lg:mt-40 lg:grid-cols-[1.25fr_1fr]">
          <article className="surge rounded-xl bg-white p-7 shadow-2 lg:p-12">
            <h3 className="h3">Marginália</h3>
            <p className="mt-2 text-sepia">Escreva nas margens, como os grandes leitores.</p>
            <div className="mt-10 grid gap-x-6 sm:grid-cols-[1fr_170px]">
              <p className="text-[21px] leading-[1.75]">
                A energia da luz é captada pela clorofila, que <Tinta tipo="sublinhado" grosso={4.5} className="leading-[1.1]">reflete o verde</Tinta> e absorve o vermelho e o azul. Essa energia quebra a molécula de água e libera <Tinta tipo="circulo" grosso={5} atraso={900} className="mx-2.5 leading-[1.1]">oxigênio</Tinta>.
              </p>
              <div className="flex flex-col gap-8 max-sm:mt-8 sm:pt-6">
                <Nota atraso={500} className="-rotate-3">por isso a folha é verde!</Nota>
                <Nota atraso={1600} className="rotate-2">cai na prova?</Nota>
              </div>
            </div>
          </article>
          <article className="surge noite flex flex-col rounded-xl p-7 lg:p-12">
            <h3 className="h3">Plantão</h3>
            <p className="mt-2 text-white/75">A dúvida das 22h vira um horário com o professor.</p>
            <div className="mt-10 grid grid-cols-5 text-center">
              {DIAS.map(([d, n]) => {
                const dia = <span className="block px-2 py-1 text-[clamp(26px,2.6vw,40px)] leading-none font-medium tracking-tight">{n}</span>;
                return <div key={d}><span className="mb-7 block text-[14px] text-white/70">{d}</span>{d === "Qui" ? <Tinta tipo="circulo" grosso={6} atraso={500}>{dia}</Tinta> : dia}</div>;
              })}
            </div>
            <p className="mt-auto pt-12 text-[22px] leading-snug font-medium tracking-tight">Plantão de Física<span className="block text-[16px] font-normal tracking-normal text-white/75">Quinta, 15h00, por vídeo</span></p>
          </article>
        </div>
      </div>
    </section>
  );
}

const PROFESSOR = ["Todo o material num lugar só, com versões", "Provas e atividades geradas em minutos", "Celular como passador de slides", "Dúvidas e reações da turma em tempo real", "Resumo da aula com checagem factual"];
const ALUNO = ["Converse com o material, com a fonte sempre citada", "Flashcards, quiz, áudio ou filminho", "Slides no celular e mão levantada digital", "Anotações nas margens", "Plantão com o professor fora da sala"];

function Leitura({ id, titulo, itens, className }: { id: string; titulo: string; itens: string[]; className: string }) {
  return (
    <div id={id} className={`px-[clamp(20px,3.4vw,56px)] py-16 lg:py-24 ${className}`}>
      <h3 className="h2 max-w-[9ch]">{titulo}</h3>
      <ul className="mt-12 lg:mt-20">
        {itens.map((t, i) => (
          <li key={t} className="flex items-center gap-5 border-t border-current/20 py-5 text-[clamp(18px,1.45vw,22px)] leading-snug">
            <Tinta tipo="visto" grosso={6} cor="#fff" seed={i + 2} atraso={i * 90} ms={500} className="h-7 w-8 shrink-0" />{t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DuasLeituras() {
  return (
    <section className="grid lg:grid-cols-2">
      <h2 className="sr-only">Para professores e para alunos</h2>
      <Leitura id="professores" titulo="Para quem ensina" itens={PROFESSOR} className="bg-rubrika-700 text-white" />
      <Leitura id="alunos" titulo="Para quem aprende" itens={ALUNO} className="bg-lazuli text-white" />
    </section>
  );
}

const PRINCIPIOS = [
  ["O material é do professor.", "A IA responde com base nele e mostra a fonte."],
  ["O professor revisa.", "Provas, resumos e checagens passam por ele antes de chegar ao aluno."],
  ["Privacidade por padrão.", "LGPD, cuidado reforçado com menores e dados de alunos que não treinam modelos de terceiros."],
  ["Aprender, não colar.", "A Glosa explica e dá pistas. Não faz a tarefa pelo aluno."],
];

export function Confianca() {
  return (
    <section className="secao bg-velino">
      <div className="folio grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="h2">Feito com cuidado, porque são <Tinta tipo="circulo" grosso={8} seed={7} className="ml-[0.12em]">alunos.</Tinta></h2>
          <div className="mt-4 h-[340px] lg:h-[min(52vh,520px)]"><CenaLacre /></div>
        </div>
        <dl className="lg:pt-[30vh]">
          {PRINCIPIOS.map(([t, d]) => (
            <div key={t} className="border-t border-pergaminho-escuro py-10 lg:py-16">
              <dt className="text-[clamp(28px,3.2vw,50px)] leading-[1.05] font-medium tracking-[-0.03em]">{t}</dt>
              <dd className="mt-4 max-w-[46ch] text-[18px] text-sepia">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ChamadaBeneficios() {
  return (
    <section className="secao bg-rubrika-900 text-velino">
      <div className="folio">
        <h2 className="gigante max-w-[16ch]">Descontos e ferramentas para educação, <Tinta tipo="sublinhado" grosso={10} cor="#E3A9B2">num só lugar.</Tinta></h2>
        <Link href="/beneficios" className="btn btn-claro mt-14">Ver benefícios</Link>
      </div>
    </section>
  );
}
