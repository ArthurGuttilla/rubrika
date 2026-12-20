import type { Metadata } from "next";
import { PaginaInstituicoes } from "@/components/secoes/Publicos";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  const l = await idioma();
  const title = tr(l, "Para instituições", "For institutions");
  const description = tr(l,
    "O que o MEC pede sobre AVA e como a Rubrika centraliza materiais, acompanha o engajamento e leva a marca da instituição.",
    "What MEC requires about VLEs, and how Rubrika centralizes materials, follows engagement and carries your brand.");
  return { title, description, openGraph: { title, description, type: "website", siteName: "Rubrika.AI" } };
}

export default function Pagina() {
  return <PaginaInstituicoes />;
}
