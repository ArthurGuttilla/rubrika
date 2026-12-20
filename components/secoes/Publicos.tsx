"use client";
import type { ReactNode } from "react";
import { useIdioma } from "../Idioma";
import { Tinta } from "../Tinta";
import { AulaConferida, ChamadaBeneficios, Confianca, DepoisDoSinal } from "./Estaticas";
import { ListaDeEspera } from "./ListaDeEspera";
import { PoliticaDeIA } from "./PoliticaDeIA";

const ALUNO = {
  pt: ["Converse com o material, com a fonte sempre citada", "Flashcards, quiz, áudio ou vídeo", "Slides no celular e mão levantada digital", "Anotações nas margens", "Plantão com o professor fora da sala"],
  en: ["Chat with the material, always with the source cited", "Flashcards, quizzes, audio or video", "Slides on your phone and a digital raised hand", "Notes in the margins", "Office hours with the teacher outside class"],
};
const PROFESSOR = {
  pt: ["Todo o material num lugar só, com versões", "Provas e atividades geradas em minutos", "Celular como passador de slides", "Dúvidas e reações da turma em tempo real", "Resumo da aula com checagem factual"],
  en: ["All your material in one place, with versions", "Tests and activities generated in minutes", "Your phone as a slide clicker", "Class questions and reactions in real time", "Class summaries with fact-checking"],
};

// O que a regra pede, por modalidade. Fontes: Portaria MEC nº 506/2025 e Decreto nº 12.456/2025.
const REGRAS = {
  pt: [
    ["EaD e semipresencial", "Obrigatório", "A Portaria MEC nº 506/2025 (art. 13) pede AVA, gestão educacional, videoconferência e repositório digital de materiais, todos com acessibilidade e inclusão."],
    ["Presencial com parte em EaD", "Na prática, sim", "Até 30% da carga pode ser a distância. O Decreto nº 12.456/2025 (art. 26) pede plataformas digitais para ensino, comunicação e avaliação."],
    ["100% presencial", "Sem exigência de AVA", "O decreto cobra equipamentos de acesso e internet estável na sede. Mesmo assim, muitas faculdades usam um AVA para organizar materiais e registros."],
  ],
  en: [
    ["Distance and hybrid", "Required", "MEC Ordinance No. 506/2025 (art. 13) requires a VLE, academic management, video conferencing and a digital materials repository, all accessible and inclusive."],
    ["On-site with some distance hours", "Required in practice", "Up to 30% of the workload can be remote. Decree No. 12.456/2025 (art. 26) requires digital platforms for teaching, communication and assessment."],
    ["Fully on-site", "No VLE requirement", "The decree requires access equipment and stable internet on campus. Even so, many colleges use a VLE to organize materials and records."],
  ],
};

const PILARES = {
  pt: [
    ["Identidade visual padronizada", "Todas as aulas saem com a marca da instituição, do slide ao resumo."],
    ["Alunos e professores alinhados", "A mesma plataforma, o mesmo material e o mesmo calendário para os dois lados da sala."],
    ["Materiais centralizados", "Um repositório único, com versões, em vez de arquivos espalhados por e-mail e pen drive."],
    ["Aula alinhada à proposta enviada ao MEC", "A Rubrika compara o que é ensinado com a ementa da disciplina e aponta o que ficou de fora."],
    ["Engajamento acompanhado", "Participação de alunos e professores num painel: presença, dúvidas, reações e uso dos materiais."],
  ],
  en: [
    ["Consistent visual identity", "Every class carries the institution's brand, from slides to summaries."],
    ["Students and teachers aligned", "The same platform, material and calendar for both sides of the room."],
    ["Centralized materials", "One repository, with versions, instead of files scattered across email and USB drives."],
    ["Classes aligned with the MEC syllabus", "Rubrika compares what is taught with the course syllabus filed with MEC and flags what's missing."],
    ["Engagement you can follow", "Student and teacher participation on one dashboard: attendance, questions, reactions and material use."],
  ],
};

const EMENTA = {
  pt: [["Fotossíntese: fase clara", true], ["Fotossíntese: ciclo de Calvin", true], ["Respiração celular", true], ["Fermentação", false]],
  en: [["Photosynthesis: light reactions", true], ["Photosynthesis: Calvin cycle", true], ["Cellular respiration", true], ["Fermentation", false]],
} as const;

// Exemplo de relatório de uma aula de 100 minutos. Os números são ilustrativos.
const LINHA = [["exp", 18], ["ativ", 12], ["exp", 22], ["pausa", 10], ["ativ", 16], ["exp", 14], ["pausa", 4], ["ativ", 4]] as const;
const COR_LINHA = { exp: "bg-rubrika-500", ativ: "bg-viva", pausa: "bg-white/15" };
const METRICAS = {
  pt: [
    ["Velocidade da aula", "1 conceito a cada 8 min", "Dentro do ritmo que a turma acompanhou nas últimas aulas.", 0.62],
    ["Precisão factual", "97%", "1 afirmação a revisar: a data do experimento de Priestley.", 0.97],
    ["Facilidade de explicar", "4 de 5", "“Ciclo de Calvin” gerou 9 dúvidas e pede outro exemplo.", 0.8],
    ["Interação dos alunos", "41 reações, 12 dúvidas", "Pico de participação no quiz, aos 52 minutos.", 0.74],
  ],
  en: [
    ["Class pace", "1 concept every 8 min", "In line with the pace the class kept up with in recent lessons.", 0.62],
    ["Factual accuracy", "97%", "1 claim to review: the date of Priestley’s experiment.", 0.97],
    ["Ease of explanation", "4 of 5", "“Calvin cycle” drew 9 questions and needs another example.", 0.8],
    ["Student interaction", "41 reactions, 12 questions", "Participation peaked at the quiz, at minute 52.", 0.74],
  ],
} as const;

function Metricas() {
  const { l, t } = useIdioma();
  const soma = (k: string) => LINHA.filter(([c]) => c === k).reduce((a, [, m]) => a + m, 0);
  const legenda = [["exp", t("Exposição", "Lecture"), soma("exp")], ["ativ", t("Atividade", "Activity"), soma("ativ")], ["pausa", t("Sem aula ou intervalo", "No class or break"), soma("pausa")]] as const;
  return (
    <div className="mt-24 lg:mt-32">
      <h2 className="h3 max-w-[24ch]">{t("Uma sala de aula que dá para medir.", "A classroom you can measure.")}</h2>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-white/75">{t("Cada aula gravada vira um relatório para a coordenação e para o próprio professor. Não é ranking: é um espelho para melhorar a próxima aula.", "Every recorded class becomes a report for the coordinators and for the teacher. It is not a ranking: it is a mirror to improve the next class.")}</p>
      <div className="mt-10 rounded-xl border border-white/15 p-6 lg:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-medium">{t("Biologia I, aula 12", "Biology I, class 12")}</p><p className="dado text-white/60">{t("100 min, exemplo", "100 min, sample")}</p></div>
        <div className="mt-5 flex h-9 gap-[3px] overflow-hidden rounded-sm" aria-hidden>
          {LINHA.map(([c, m], i) => <span key={i} className={`coluna h-full rounded-[3px] ${COR_LINHA[c]}`} style={{ flex: m, animationDelay: `${i * 60}ms` }} />)}
        </div>
        <div className="dado mt-2 flex justify-between text-white/50" aria-hidden><span>0</span><span>50 min</span><span>100 min</span></div>
        <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
          {legenda.map(([c, nome, m]) => <li key={c} className="flex items-center gap-2"><i className={`size-3 rounded-[3px] ${COR_LINHA[c]}`} />{nome}<span className="dado text-white/60">{m} min</span></li>)}
        </ul>
        <div className="mt-8 grid gap-x-10 gap-y-8 border-t border-white/15 pt-8 sm:grid-cols-2">
          {METRICAS[l].map(([nome, valor, nota, v], i) => (
            <div key={i}>
              <p className="text-[14px] text-white/60">{nome}</p>
              <p className="mt-1 text-[clamp(24px,2.2vw,32px)] leading-tight font-medium tracking-tight">{valor}</p>
              <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-white/10"><span className="enche block h-full rounded-full bg-viva" style={{ width: `${v * 100}%`, animationDelay: `${200 + i * 90}ms` }} /></span>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{nota}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Lista({ itens, seed }: { itens: string[]; seed: number }) {
  return (
    <ul className="max-w-[860px]">
      {itens.map((item, i) => (
        <li key={i} className="flex items-center gap-5 border-t border-current/20 py-5 text-[clamp(18px,1.6vw,24px)] leading-snug">
          <Tinta tipo="visto" grosso={6} cor="#fff" seed={seed + i} atraso={i * 90} ms={500} className="h-7 w-8 shrink-0" />{item}
        </li>
      ))}
    </ul>
  );
}

function Instituicoes() {
  const { l, t } = useIdioma();
  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div>
          {REGRAS[l].map(([modo, veredito, texto], i) => (
            <div key={i} className="grid gap-x-8 gap-y-2 border-t border-white/20 py-6 sm:grid-cols-[230px_1fr]">
              <div>
                <p className="text-[19px] font-medium">{modo}</p>
                <p className={`mt-1.5 inline-block rounded-full px-3 py-1 text-[13px] font-medium ${i < 2 ? "bg-viva text-white" : "bg-white/12 text-white/80"}`}>{veredito}</p>
              </div>
              <p className="text-[16px] leading-relaxed text-white/75">{texto}</p>
            </div>
          ))}
        </div>
        <div className="self-start rounded-xl bg-velino p-7 text-tinta shadow-3 lg:sticky lg:top-28">
          <p className="dado text-sepia">{t("Prazo para se adaptar", "Deadline to adapt")}</p>
          <p className="mt-5 text-[clamp(34px,3.2vw,46px)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap"><Tinta key={l} tipo="circulo" grosso={6} atraso={300} className="mr-[0.3em]">{t("maio", "May")}</Tinta>{t("de 2027", "2027")}</p>
          <p className="mt-6 text-[16px] leading-relaxed text-sepia">{t("O decreto é de maio de 2025 e deu dois anos para as instituições se adequarem.", "The decree dates from May 2025 and gave institutions two years to comply.")}</p>
        </div>
      </div>

      <h2 className="h3 mt-24 max-w-[24ch] lg:mt-32">{t("Mais que cumprir a regra: uma aula com a cara da instituição.", "More than ticking a box: classes that look like your institution.")}</h2>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <ol>
          {PILARES[l].map(([titulo, texto], i) => (
            <li key={i} className="grid grid-cols-[44px_1fr] border-t border-white/20 py-6">
              <span className="dado pt-1.5 text-white/50">{String(i + 1).padStart(2, "0")}</span>
              <div><p className="text-[clamp(19px,1.6vw,23px)] font-medium tracking-tight">{titulo}</p><p className="mt-1.5 max-w-[56ch] text-[16px] leading-relaxed text-white/75">{texto}</p></div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-5 self-start">
          <div className="rounded-xl bg-velino p-6 text-tinta shadow-3">
            <div className="flex items-baseline justify-between"><p className="font-medium">{t("Biologia I, ementa", "Biology I, syllabus")}</p><p className="dado text-sepia">{t("semana 6", "week 6")}</p></div>
            <ul className="mt-5">
              {EMENTA[l].map(([tema, dado], i) => (
                <li key={i} className="flex items-center justify-between gap-4 border-t border-pergaminho-escuro py-3 text-[15px]">
                  {dado ? <span>{tema}</span> : <Tinta key={l} tipo="circulo" grosso={4} atraso={700} className="-ml-1 px-1">{tema}</Tinta>}
                  {dado ? <Tinta tipo="visto" grosso={4} seed={i + 3} atraso={200 + i * 120} className="h-5 w-6 shrink-0" /> : <span className="dado shrink-0 text-viva">{t("não dado", "not taught")}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-velino p-6 text-tinta shadow-3">
            <div className="flex items-baseline justify-between"><p className="font-medium">{t("Engajamento", "Engagement")}</p><p className="dado text-sepia">{t("últimas 5 semanas", "last 5 weeks")}</p></div>
            <div className="mt-6 flex h-24 items-end gap-3" aria-hidden>
              {[52, 61, 58, 74, 83].map((v, i) => <span key={i} className="coluna flex-1 rounded-t-sm bg-rubrika-700 last:bg-viva" style={{ height: `${v}%`, animationDelay: `${i * 90}ms` }} />)}
            </div>
            <p className="mt-4 text-[15px] text-sepia">{t("83% dos alunos participaram da aula esta semana.", "83% of students took part in class this week.")}</p>
          </div>
        </div>
      </div>
      <Metricas />
    </div>
  );
}

function Abertura({ cor, titulo, texto, atalho, children }: { cor: string; titulo: ReactNode; texto: string; atalho?: ReactNode; children: ReactNode }) {
  const { t } = useIdioma();
  return (
    <section className={`px-[clamp(20px,3.4vw,56px)] pt-36 pb-20 text-white lg:pt-48 lg:pb-32 ${cor}`}>
      <div className="mx-auto max-w-[1480px]">
        <h1 className="h1 max-w-[14ch]">{titulo}</h1>
        <p className="corpo-l mt-8 max-w-[52ch] text-white/85">{texto}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href="#lista" className="btn btn-claro">{t("Entrar na lista de espera", "Join the waitlist")}</a>
          {atalho}
        </div>
        <div className="mt-16 lg:mt-24">{children}</div>
      </div>
    </section>
  );
}

export function PaginaAlunos() {
  const { l, t } = useIdioma();
  return (
    <>
      <div data-secao="alunos_abertura">
        <Abertura cor="bg-lazuli" titulo={<>{t("Para quem", "For those who")} <Tinta key={l} tipo="sublinhado" grosso={9} cor="#fff">{t("aprende.", "learn.")}</Tinta></>}
          texto={t("O mesmo material do professor, do jeito que você aprende melhor. A dúvida não precisa esperar a próxima aula.", "The same material your teacher uses, in the way you learn best. Questions don't have to wait for the next class.")}>
          <Lista itens={ALUNO[l]} seed={2} />
        </Abertura>
      </div>
      <div data-secao="alunos_depois_do_sinal"><DepoisDoSinal /></div>
      <div data-secao="beneficios"><ChamadaBeneficios /></div>
      <div data-secao="lista_de_espera"><ListaDeEspera perfil="estudante" /></div>
    </>
  );
}

export function PaginaProfessores() {
  const { l, t } = useIdioma();
  return (
    <>
      <div data-secao="professores_abertura">
        <Abertura cor="bg-rubrika-700" titulo={<>{t("Para quem", "For those who")} <Tinta key={l} tipo="sublinhado" grosso={9} cor="#fff">{t("ensina.", "teach.")}</Tinta></>}
          texto={t("Suba o material uma vez. A Rubrika prepara as atividades, e nada chega ao aluno sem passar por você.", "Upload your material once. Rubrika prepares the activities, and nothing reaches students without going through you.")}>
          <Lista itens={PROFESSOR[l]} seed={8} />
        </Abertura>
      </div>
      <div data-secao="professores_cronica"><AulaConferida /></div>
      <div data-secao="principios"><Confianca /></div>
      <div data-secao="beneficios"><ChamadaBeneficios /></div>
      <div data-secao="lista_de_espera"><ListaDeEspera perfil="professor" /></div>
    </>
  );
}

export function PaginaInstituicoes() {
  const { l, t } = useIdioma();
  return (
    <>
      <div data-secao="instituicoes_abertura">
        <Abertura cor="noite" titulo={<>{t("O AVA deixou de ser", "A VLE is no longer")} <Tinta key={l} tipo="sublinhado" grosso={9}>{t("opcional.", "optional.")}</Tinta></>}
          texto={t("O MEC chama o LMS de Ambiente Virtual de Aprendizagem (AVA). Com as novas regras do ensino superior, ele passou a ser exigido em boa parte dos cursos.", "MEC, Brazil's Ministry of Education, calls an LMS a Virtual Learning Environment (AVA). Under the new higher-education rules, most programs now need one.")}
          atalho={<a href="#ai-policy" className="inline-flex min-h-11 items-center text-[16px] underline underline-offset-4">{t("Ver o apoio com a política de IA", "See how we help with AI policy")}</a>}>
          <Instituicoes />
        </Abertura>
      </div>
      <div data-secao="politica_de_ia"><PoliticaDeIA /></div>
      <div data-secao="principios"><Confianca /></div>
      <div data-secao="lista_de_espera"><ListaDeEspera perfil="gestor" /></div>
    </>
  );
}
