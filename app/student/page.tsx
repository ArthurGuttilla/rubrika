import type { Metadata } from "next";
import { PaginaAlunos } from "@/components/secoes/Publicos";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  const l = await idioma();
  const title = tr(l, "Para alunos", "For students");
  const description = tr(l,
    "Converse com o material, estude com flashcards, quiz, áudio ou vídeo e tire dúvidas com o professor fora da sala.",
    "Chat with the material, study with flashcards, quizzes, audio or video, and ask your teacher questions outside class.");
  return { title, description, openGraph: { title, description, type: "website", siteName: "Rubrika.AI" } };
}

export default function Pagina() {
  return <PaginaAlunos />;
}
