import Link from "next/link";
import { Lacre } from "../Marca";
import { Capitular, Marcado } from "../Titulo";

/** Fio na margem que entra no título da seção, como o rubricador ligando uma passagem à outra. */
function FioMargem() {
  return (
    <svg aria-hidden viewBox="0 0 44 260" className="sublinha !-top-[232px] !bottom-auto !-left-[56px] !h-[260px] !w-[44px] max-[1440px]:hidden">
      <path className="fio" pathLength={1} d="M4 0 V226 C4 250 16 258 42 258" />
    </svg>
  );
}

const DIAS = [["Seg", 14], ["Ter", 15], ["Qua", 16], ["Qui", 17], ["Sex", 18]] as const;

export function DepoisDoSinal() {
  return (
    <section className="secao border-t border-pergaminho-escuro bg-velino">
      <div className="folio">
        <div className="relative flex flex-col justify-between gap-x-14 gap-y-5 lg:flex-row lg:items-end">
          <FioMargem />
          <h2 className="h2">A aula continua<br /> <Marcado>depois do sinal.</Marcado></h2>
          <p className="corpo-l max-w-[50ch]">
            A aula gravada vira resumo, com a checagem factual feita antes de chegar ao aluno. As anotações ficam no material. E a dúvida das 22h vira um horário de plantão.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.2fr_1.05fr_0.9fr]">
          <article className="surge flex flex-col rounded-lg bg-white p-6 shadow-2 lg:p-7">
            <h3 className="h3">Crônica<span className="text-rubrika-700">.</span></h3>
            <p className="mt-1 text-sepia">A aula vira resumo. Conferido.</p>
            <div className="mt-6 flex h-12 items-center gap-[3px]" aria-hidden>
              {Array.from({ length: 56 }, (_, i) => <i key={i} className="flex-1 rounded-full bg-rubrika-300" style={{ height: `${18 + ((i * 43 + i * i) % 80)}%` }} />)}
            </div>
            <div className="mt-6 space-y-3 border-t border-pergaminho-escuro pt-6 font-mono text-[14px] leading-[1.7]">
              <p><b className="text-rubrika-700">## </b>A descoberta</p>
              <p>Priestley mostrou que a planta renova o ar <span className="ondulado">em 1871</span>, com uma vela e um ramo de hortelã.</p>
            </div>
            <div className="mt-auto rounded-md bg-rubrika-100 p-4 text-[14px] leading-snug max-lg:mt-5">
              <p className="font-medium text-rubrika-700">⚠ Verificar: data citada difere da fonte</p>
              <p className="mt-1">Fonte diz: 1771. O professor decide antes de publicar.</p>
            </div>
          </article>

          <article className="surge flex flex-col border border-pergaminho-escuro bg-pergaminho p-6 lg:p-7">
            <h3 className="h3">Marginália<span className="text-rubrika-700">.</span></h3>
            <p className="mt-1 text-sepia">Escreva nas margens, como os grandes leitores.</p>
            <div className="mt-6 grid flex-1 grid-cols-[1fr_96px] gap-4 border-t border-pergaminho-escuro pt-6">
              <p className="font-display text-[18px] leading-[1.55]">
                A energia da luz é captada pela clorofila, <mark className="bg-rubrika-300/70 text-tinta">que reflete o verde e absorve o vermelho e o azul.</mark> Essa energia quebra a molécula de água e libera oxigênio.
              </p>
              <div className="font-mao text-[25px] leading-[1.1] text-minio">
                <p className="pt-12 -rotate-3">por isso a folha é verde!</p>
                <svg viewBox="0 0 80 40" className="mt-1 w-16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M74 6C56 30 34 32 8 22M18 14L7 22l11 9" /></svg>
                <p className="mt-6 rotate-2">cai na prova?</p>
              </div>
            </div>
          </article>

          <article className="surge flex flex-col rounded-lg bg-rubrika-100 p-6 lg:p-7">
            <h3 className="h3">Plantão<span className="text-rubrika-700">.</span></h3>
            <p className="mt-1 text-sepia">A dúvida não precisa esperar a próxima aula.</p>
            <div className="my-6 grid grid-cols-5 gap-1.5 text-center text-[13px]">
              {DIAS.map(([d, n]) => (
                <div key={d} className={`rounded-sm py-2.5 ${d === "Qui" ? "bg-rubrika-700 text-white" : "bg-white/70"}`}><span className="block">{d}</span><span className="font-display text-xl">{n}</span></div>
              ))}
            </div>
            <div className="mt-auto rounded-md bg-white p-4 shadow-1">
              <p className="font-display text-[22px] leading-tight">Plantão de Física</p>
              <p className="mt-1 text-[14px] text-sepia">Qui, 15h00, por vídeo</p>
              <p className="mt-4 grid min-h-11 place-items-center rounded-full bg-tinta text-[14px] font-medium text-velino">Agendar</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const PROFESSOR = ["Todo o material num lugar só, com versões", "Provas e atividades geradas em minutos", "Celular como passador de slides", "Dúvidas e reações da turma em tempo real", "Resumo da aula com checagem factual"];
const ALUNO = ["Converse com o material, com a fonte sempre citada", "Flashcards, quiz, áudio ou filminho", "Slides no celular e mão levantada digital", "Anotações nas margens", "Plantão com o professor fora da sala"];

function Pagina({ id, letra, azul, titulo, itens }: { id: string; letra: string; azul?: boolean; titulo: string; itens: string[] }) {
  const tom = azul ? "text-lazuli" : "text-rubrika-700";
  return (
    <div id={id} className={`pergaminho scroll-mt-28 p-6 sm:p-10 lg:p-14 ${azul ? "pagina-dir shadow-[inset_40px_0_50px_-40px_rgba(92,80,72,.45)]" : "pagina-esq shadow-[inset_-40px_0_50px_-40px_rgba(92,80,72,.45)]"}`}>
      <div className="flex items-center gap-5">
        <div className="size-20 shrink-0 lg:size-24"><Capitular letra={letra} cor={azul ? "lazuli" : "rubrika"} /></div>
        <h3 className={`h3 ${tom}`}>{titulo}</h3>
      </div>
      <ul className="mt-9">
        {itens.map((t) => (
          <li key={t} className="flex gap-4 border-t border-pergaminho-escuro py-4 text-[17px] leading-snug"><span aria-hidden className={tom}>¶</span>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export function DuasLeituras() {
  return (
    <section className="secao overflow-x-clip bg-velino !pt-0">
      <div className="folio">
        <h2 className="h2 text-center">Um mesmo livro. <Marcado>Duas leituras.</Marcado></h2>
        <div className="mt-16 grid border border-pergaminho-escuro shadow-3 [perspective:1600px] lg:grid-cols-2">
          <Pagina id="professores" letra="P" titulo="Para quem ensina" itens={PROFESSOR} />
          <Pagina id="alunos" letra="A" azul titulo="Para quem aprende" itens={ALUNO} />
        </div>
      </div>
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
    <section className="secao pergaminho border-t border-pergaminho-escuro">
      <div className="folio grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="relative">
          <FioMargem />
          <h2 className="h2">Feito com cuidado, <Marcado>porque são alunos.</Marcado></h2>
          <Lacre tamanho={168} className="surge mt-12 drop-shadow-[0_16px_20px_rgba(110,20,35,.3)] max-lg:hidden" />
        </div>
        <dl className="grid border-pergaminho-escuro sm:grid-cols-2 sm:border-t sm:border-l">
          {PRINCIPIOS.map(([t, d]) => (
            <div key={t} className="border-pergaminho-escuro max-sm:border-t max-sm:py-6 sm:border-r sm:border-b sm:p-8">
              <dt className="h3 font-display">{t}</dt>
              <dd className="mt-3 text-sepia">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ChamadaBeneficios() {
  return (
    <section className="sobre-vinho relative overflow-hidden bg-rubrika-900 text-velino">
      <div aria-hidden className="absolute inset-y-0 right-[-8%] grid w-[52%] -rotate-6 grid-cols-3 content-center gap-5 opacity-45 blur-[5px] max-lg:hidden">
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} className="rounded-lg bg-velino p-5">
            <div className="flex justify-between"><span className="h-5 w-16 rounded-sm bg-tinta" /><span className="h-5 w-10 rounded-full bg-pergaminho-escuro" /></div>
            <div className="mt-5 size-12 rounded-[12px]" style={{ background: ["#E3A9B2", "#2B4C8C", "#4F6F52", "#B8893B"][i % 4] }} />
            <div className="mt-5 h-4 w-4/5 rounded bg-tinta/70" /><div className="mt-2 h-3 w-3/5 rounded bg-pergaminho-escuro" />
          </div>
        ))}
      </div>
      <div className="folio relative py-24 lg:py-36">
        <p className="eyebrow !text-rubrika-300">¶ Perks & Benefícios</p>
        <h2 className="h2 mt-5 max-w-[17ch]">Descontos e ferramentas para educação, <Marcado claro>reunidos num só lugar.</Marcado></h2>
        <Link href="/beneficios" className="btn btn-claro mt-11">Ver benefícios <span aria-hidden>→</span></Link>
      </div>
    </section>
  );
}
