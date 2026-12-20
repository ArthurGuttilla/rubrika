"use client";
import Link from "next/link";
import { useIdioma } from "../Idioma";
import { Tinta } from "../Tinta";

/** Na página inicial, só a porta de entrada: cada público tem a sua página. */
export function ParaQuem() {
  const { l, t } = useIdioma();
  const portas = [
    ["alunos", "/student", "bg-lazuli", t("Alunos", "Students"), t("O material vira conversa, flashcards, quiz, áudio ou vídeo.", "The material becomes a chat, flashcards, a quiz, audio or video.")],
    ["professores", "/teachers", "bg-rubrika-700", t("Professores", "Teachers"), t("Provas em minutos, o celular como passador de slides e a turma participando.", "Tests in minutes, your phone as a slide clicker and a class that takes part.")],
    ["instituicoes", "/institutions", "bg-noite", t("Instituições", "Institutions"), t("Um AVA alinhado às regras do MEC e apoio para criar a política de uso de IA.", "A VLE aligned with MEC rules, plus help creating your AI use policy.")],
  ] as const;
  return (
    <section id="para-quem" className="secao bg-pergaminho">
      <div className="folio">
        <h2 className="h1">{t("Feita para", "Made for")} <Tinta key={l} tipo="sublinhado" grosso={9} seed={7}>{t("toda a sala.", "the whole room.")}</Tinta></h2>
        <ul className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {portas.map(([id, href, cor, nome, texto]) => (
            <li key={id} id={id} className="scroll-mt-28">
              <Link href={href} className={`group flex h-full min-h-[240px] flex-col justify-between gap-12 rounded-xl p-7 text-white transition-transform duration-300 hover:-translate-y-1.5 lg:min-h-[400px] lg:p-9 ${cor}`}>
                <span className="flex items-start justify-between gap-4 text-[clamp(32px,3.2vw,50px)] leading-none font-medium tracking-[-0.035em]">
                  {nome}
                  <svg viewBox="0 0 24 24" className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12h16M13 5l7 7-7 7" /></svg>
                </span>
                <span className="max-w-[30ch] text-[18px] leading-snug text-white/85">{texto}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
