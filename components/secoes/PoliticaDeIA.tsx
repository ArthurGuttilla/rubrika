"use client";
import Link from "next/link";
import { POSTS } from "@/lib/blog";
import { useIdioma } from "../Idioma";
import { Tinta } from "../Tinta";

// Base: Resolução CNE/CP nº 1/2026, publicada em 12/11/2026 (arts. 10, 14, 27, 40, 41 e 46).
const TEMAS = {
  pt: [
    ["Autoria", "O que conta como trabalho do aluno e o que conta como apoio da IA, com exemplos para cada curso."],
    ["Integridade acadêmica", "Como tratar casos suspeitos com conversa, provas e direito de resposta. Um detector, sozinho, não pode punir ninguém."],
    ["Transparência", "Quando e como declarar o uso de IA. Vale para alunos, professores e para a própria instituição."],
    ["Nota com revisão humana", "A IA pode ajudar a preparar a correção. Em redações e provas dissertativas, quem lê e dá a nota é o professor."],
    ["O professor decide", "A responsabilidade pedagógica continua com os professores, e a instituição oferece formação, tempo e suporte."],
  ],
  en: [
    ["Authorship", "What counts as the student's work and what counts as AI support, with examples for each program."],
    ["Academic integrity", "How to handle suspected cases with dialogue, evidence and the right to respond. A detector alone cannot punish anyone."],
    ["Transparency", "When and how to disclose AI use. It applies to students, teachers and the institution itself."],
    ["Grades with human review", "AI can help prepare the grading. For essays and written exams, the teacher reads the work and gives the grade."],
    ["The teacher decides", "Teaching responsibility stays with teachers, and the institution provides training, time and support."],
  ],
};
const EXEMPLO = {
  pt: [["Tirar dúvidas sobre o material da aula", true], ["Treinar para a prova com perguntas", true], ["Revisar um texto próprio e declarar o uso", true], ["Entregar como seu um texto feito pela IA", false], ["Deixar a IA dar a nota da redação", false]],
  en: [["Asking questions about the class material", true], ["Practicing for a test with questions", true], ["Revising your own text and disclosing it", true], ["Handing in an AI-written text as your own", false], ["Letting AI grade the essay", false]],
} as const;
const PASSOS = {
  pt: [["Ouvir", "Entender como alunos e professores já usam a IA."], ["Escrever", "Montar a política com a coordenação e os professores."], ["Praticar", "Levar as regras para a aula e revisar com o tempo."]],
  en: [["Listen", "Understand how students and teachers already use AI."], ["Write", "Build the policy with coordinators and teachers."], ["Practice", "Bring the rules into class and review them over time."]],
};

export function PoliticaDeIA() {
  const { l, t } = useIdioma();
  const noticia = POSTS.find((p) => p.slug.en === "ai-in-college-brazil-rules");
  return (
    <section id="ai-policy" className="secao overflow-x-clip bg-pergaminho">
      <div className="folio">
        <h2 className="h1 max-w-[17ch]">{t("Os alunos já usam IA. Falta a", "Students already use AI. What's missing is")} <Tinta key={l} tipo="sublinhado" grosso={9}>{t("sua política.", "your policy.")}</Tinta></h2>
        <p className="corpo-l mt-8 max-w-[58ch]">{t("Esse uso não tem volta. O papel da instituição é torná-lo consciente e útil para quem aprende. A Rubrika ajuda a definir as regras junto com os seus professores.", "There is no going back. The institution's role is to make that use conscious and useful for those who learn. Rubrika helps you define the rules together with your teachers.")}</p>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[1fr_420px] lg:gap-16">
          <ol>
            {TEMAS[l].map(([titulo, texto], i) => (
              <li key={i} className="grid grid-cols-[44px_1fr] border-t border-tinta/15 py-6 last:border-b">
                <span className="dado pt-1.5 text-sepia">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="text-[clamp(19px,1.6vw,23px)] font-medium tracking-tight">{titulo}</h3><p className="mt-1.5 max-w-[56ch] text-[16px] leading-relaxed text-sepia">{texto}</p></div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-5 self-start">
            <div className="rounded-xl bg-white p-6 shadow-2 lg:p-7">
              <div className="flex items-baseline justify-between gap-3"><h3 className="font-medium">{t("Política de uso de IA", "AI use policy")}</h3><p className="dado text-sepia">{t("exemplo", "sample")}</p></div>
              <ul className="mt-5">
                {EXEMPLO[l].map(([regra, pode], i) => (
                  <li key={i} className="flex items-center justify-between gap-7 border-t border-pergaminho-escuro py-3.5 text-[15px] leading-snug">
                    <span>{regra}</span>
                    {pode
                      ? <span className="flex shrink-0 items-center gap-2 text-sepia"><Tinta tipo="visto" grosso={4} seed={i + 5} atraso={200 + i * 120} className="h-5 w-6" />{t("pode", "yes")}</span>
                      : <Tinta key={l} tipo="circulo" grosso={4} atraso={600 + i * 120} className="shrink-0 px-1.5 text-rubrika-700">{t("não pode", "no")}</Tinta>}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-noite p-6 text-white lg:p-7">
              <p className="dado text-white/60">{t("Prazo para se adaptar", "Deadline to adapt")}</p>
              <p className="mt-3 text-[clamp(26px,2.4vw,34px)] leading-tight font-medium tracking-[-0.03em]">{t("novembro de 2027", "November 2027")}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{t("A Resolução CNE/CP nº 1/2026 deu 12 meses para as instituições se adequarem. As proibições, como punir só com base em detector, já valem.", "Resolution CNE/CP No. 1/2026 gave institutions 12 months to comply. The bans, such as punishing based only on a detector, already apply.")}</p>
              {noticia && <Link href={`/blog/${noticia.slug[l]}`} className="mt-3 inline-flex min-h-11 items-center text-[15px] underline underline-offset-4">{t("Entenda a resolução", "Understand the resolution")}</Link>}
            </div>
          </div>
        </div>

        <h3 className="h3 mt-20 lg:mt-28">{t("Como a Rubrika ajuda", "How Rubrika helps")}</h3>
        <ol className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {PASSOS[l].map(([titulo, texto], i) => (
            <li key={i} className="border-t-2 border-tinta pt-5">
              <p className="text-[clamp(22px,2vw,28px)] font-medium tracking-tight">{titulo}</p>
              <p className="mt-2 max-w-[34ch] text-[16px] leading-relaxed text-sepia">{texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#lista" className="btn btn-p">{t("Quero apoio com a política de IA", "I want help with our AI policy")}</a>
          <p className="max-w-[46ch] text-[14px] leading-relaxed text-sepia">{t("A Rubrika apoia a definição. A aprovação e a revisão jurídica são da instituição.", "Rubrika supports the process. Approval and legal review belong to the institution.")}</p>
        </div>
      </div>
    </section>
  );
}
