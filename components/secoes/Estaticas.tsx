"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useIdioma } from "../Idioma";
import { Nota, Tinta } from "../Tinta";

const CenaLacre = dynamic(() => import("../tres/Palco3D").then((m) => m.CenaLacre), { ssr: false });

const DIAS = { pt: ["Seg", "Ter", "Qua", "Qui", "Sex"], en: ["Mon", "Tue", "Wed", "Thu", "Fri"] };

export function DepoisDoSinal() {
  const { l, t } = useIdioma();
  return (
    <section className="secao overflow-x-clip bg-pergaminho">
      <div className="folio">
        <h2 className="h1">{t("A aula continua", "Class goes on")}<br /><Tinta key={l} tipo="duplo" grosso={10}>{t("depois do sinal.", "after the bell.")}</Tinta></h2>

        <div className="mt-24 grid gap-x-16 gap-y-10 lg:mt-36 lg:grid-cols-[300px_1fr]">
          <div>
            <h3 className="h3">{t("Crônica", "Chronicle")}</h3>
            <p className="mt-2 text-sepia">{t("A aula gravada vira resumo, com a checagem dos fatos feita antes de chegar ao aluno.", "The recorded class becomes a summary, fact-checked before it reaches students.")}</p>
          </div>
          <div>
            <p className="text-[clamp(28px,4.1vw,66px)] leading-[1.55] font-medium tracking-[-0.03em]">
              {t("Priestley mostrou que a planta renova o ar em", "Priestley showed that plants renew the air in")}{" "}
              <span className="relative inline-block">
                <Tinta tipo="risco" grosso={9} atraso={200}>1871</Tinta>
                <Nota atraso={1100} className="absolute -top-[0.5em] left-[14%] !text-[1.15em] -rotate-6">1771</Nota>
              </span>
              {t(", com uma vela e um ramo de ", ", with a candle and a sprig of ")}<Tinta key={l} tipo="sublinhado" grosso={6} atraso={1700}>{t("hortelã", "mint")}</Tinta>.
            </p>
            <p className="mt-10 max-w-[52ch] text-[17px] text-sepia">{t("A data dita na aula difere da fonte. A Rubrika aponta, e o professor decide antes de publicar.", "The date said in class doesn't match the source. Rubrika flags it, and the teacher decides before publishing.")}</p>
          </div>
        </div>

        <div className="mt-28 grid gap-6 lg:mt-40 lg:grid-cols-[1.25fr_1fr]">
          <article className="surge rounded-xl bg-white p-7 shadow-2 lg:p-12">
            <h3 className="h3">{t("Marginália", "Marginalia")}</h3>
            <p className="mt-2 text-sepia">{t("Escreva nas margens, como os grandes leitores.", "Write in the margins, like great readers do.")}</p>
            <div className="mt-10 grid gap-x-6 sm:grid-cols-[1fr_170px]">
              <p className="text-[21px] leading-[1.75]">
                {t("A energia da luz é captada pela clorofila, que ", "Light energy is captured by chlorophyll, which ")}<Tinta key={l + 1} tipo="sublinhado" grosso={4.5} className="leading-[1.1]">{t("reflete o verde", "reflects green")}</Tinta>{t(" e absorve o vermelho e o azul. Essa energia quebra a molécula de água e libera ", " and absorbs red and blue. That energy splits the water molecule and releases ")}<Tinta key={l + 2} tipo="circulo" grosso={5} atraso={900} className="mx-2.5 leading-[1.1]">{t("oxigênio", "oxygen")}</Tinta>.
              </p>
              <div className="flex flex-col gap-8 max-sm:mt-8 sm:pt-6">
                <Nota atraso={500} className="-rotate-3">{t("por isso a folha é verde!", "so that's why leaves are green!")}</Nota>
                <Nota atraso={1600} className="rotate-2">{t("cai na prova?", "on the test?")}</Nota>
              </div>
            </div>
          </article>
          <article className="surge noite flex flex-col rounded-xl p-7 lg:p-12">
            <h3 className="h3">{t("Plantão", "Office hours")}</h3>
            <p className="mt-2 text-white/75">{t("A dúvida das 22h vira um horário com o professor.", "The 10 pm question becomes a slot with the teacher.")}</p>
            <div className="mt-10 grid grid-cols-5 text-center">
              {DIAS[l].map((d, i) => {
                const n = 14 + i;
                const dia = <span className="block px-2 py-1 text-[clamp(26px,2.6vw,40px)] leading-none font-medium tracking-tight">{n}</span>;
                return <div key={d}><span className="mb-7 block text-[14px] text-white/70">{d}</span>{i === 3 ? <Tinta key={l} tipo="circulo" grosso={6} atraso={500}>{dia}</Tinta> : dia}</div>;
              })}
            </div>
            <p className="mt-auto pt-12 text-[22px] leading-snug font-medium tracking-tight">{t("Plantão de Física", "Physics office hours")}<span className="block text-[16px] font-normal tracking-normal text-white/75">{t("Quinta, 15h00, por vídeo", "Thursday, 3:00 pm, by video")}</span></p>
          </article>
        </div>
      </div>
    </section>
  );
}

const PROFESSOR = {
  pt: ["Todo o material num lugar só, com versões", "Provas e atividades geradas em minutos", "Celular como passador de slides", "Dúvidas e reações da turma em tempo real", "Resumo da aula com checagem factual"],
  en: ["All your material in one place, with versions", "Tests and activities generated in minutes", "Your phone as a slide clicker", "Class questions and reactions in real time", "Class summaries with fact-checking"],
};
const ALUNO = {
  pt: ["Converse com o material, com a fonte sempre citada", "Flashcards, quiz, áudio ou vídeo", "Slides no celular e mão levantada digital", "Anotações nas margens", "Plantão com o professor fora da sala"],
  en: ["Chat with the material, always with the source cited", "Flashcards, quizzes, audio or video", "Slides on your phone and a digital raised hand", "Notes in the margins", "Office hours with the teacher outside class"],
};

function Leitura({ id, titulo, itens, className }: { id: string; titulo: string; itens: string[]; className: string }) {
  return (
    <div id={id} className={`px-[clamp(20px,3.4vw,56px)] py-16 lg:py-24 ${className}`}>
      <h3 className="h2 max-w-[9ch]">{titulo}</h3>
      <ul className="mt-12 lg:mt-20">
        {itens.map((item, i) => (
          <li key={i} className="flex items-center gap-5 border-t border-current/20 py-5 text-[clamp(18px,1.45vw,22px)] leading-snug">
            <Tinta tipo="visto" grosso={6} cor="#fff" seed={i + 2} atraso={i * 90} ms={500} className="h-7 w-8 shrink-0" />{item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DuasLeituras() {
  const { l, t } = useIdioma();
  return (
    <section className="grid lg:grid-cols-2">
      <h2 className="sr-only">{t("Para professores e para alunos", "For teachers and for students")}</h2>
      <Leitura key={"p" + l} id="professores" titulo={t("Para quem ensina", "For those who teach")} itens={PROFESSOR[l]} className="bg-rubrika-700 text-white" />
      <Leitura key={"a" + l} id="alunos" titulo={t("Para quem aprende", "For those who learn")} itens={ALUNO[l]} className="bg-lazuli text-white" />
    </section>
  );
}

const PRINCIPIOS = {
  pt: [
    ["O material é do professor.", "A IA responde com base nele e mostra a fonte."],
    ["O professor revisa.", "Provas, resumos e checagens passam por ele antes de chegar ao aluno."],
    ["Privacidade por padrão.", "LGPD, cuidado reforçado com menores e dados de alunos que não treinam modelos de terceiros."],
    ["Aprender, não colar.", "A Glosa explica e dá pistas. Não faz a tarefa pelo aluno."],
  ],
  en: [
    ["The material belongs to the teacher.", "The AI answers from it and shows the source."],
    ["The teacher reviews.", "Tests, summaries and fact-checks go through them before reaching students."],
    ["Private by default.", "Compliant with Brazil's LGPD, extra care with minors, and student data never trains third-party models."],
    ["Learn, don't copy.", "Glosa explains and gives hints. It doesn't do the homework for the student."],
  ],
};

export function Confianca() {
  const { l, t } = useIdioma();
  return (
    <section className="secao bg-velino">
      <div className="folio grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="h2">{t("Feito com cuidado, porque são", "Built with care, because they're")} <Tinta key={l} tipo="circulo" grosso={8} seed={7} className="ml-[0.12em]">{t("alunos.", "students.")}</Tinta></h2>
          <div className="mt-4 h-[340px] lg:h-[min(52vh,520px)]"><CenaLacre /></div>
        </div>
        <dl className="lg:pt-[30vh]">
          {PRINCIPIOS[l].map(([tit, d]) => (
            <div key={tit} className="border-t border-pergaminho-escuro py-10 lg:py-16">
              <dt className="text-[clamp(28px,3.2vw,50px)] leading-[1.05] font-medium tracking-[-0.03em]">{tit}</dt>
              <dd className="mt-4 max-w-[46ch] text-[18px] text-sepia">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ChamadaBeneficios() {
  const { l, t } = useIdioma();
  return (
    <section className="secao bg-rubrika-900 text-velino">
      <div className="folio">
        <h2 className="gigante max-w-[16ch]">{t("Descontos e ferramentas para educação,", "Discounts and tools for education,")} <Tinta key={l} tipo="sublinhado" grosso={10} cor="#E3A9B2">{t("num só lugar.", "in one place.")}</Tinta></h2>
        <Link href="/beneficios" className="btn btn-claro mt-14">{t("Ver benefícios", "See perks")}</Link>
      </div>
    </section>
  );
}
