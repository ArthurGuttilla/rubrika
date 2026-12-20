import type { Metadata } from "next";
import { PaginaProfessores } from "@/components/secoes/Publicos";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  const l = await idioma();
  const title = tr(l, "Para professores", "For teachers");
  const description = tr(l,
    "Suba o material uma vez, gere provas e atividades em minutos e controle a aula pelo celular.",
    "Upload your material once, generate tests and activities in minutes, and run the class from your phone.");
  return { title, description, openGraph: { title, description, type: "website", siteName: "Rubrika.AI" } };
}

export default function Pagina() {
  return <PaginaProfessores />;
}
