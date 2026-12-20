import type { Metadata } from "next";
import { PaginaInstituicoes } from "@/components/secoes/Publicos";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  const l = await idioma();
  const title = tr(l, "Para instituições", "For institutions");
  const description = tr(l,
    "O que o MEC pede sobre AVA, apoio para criar a política de uso de IA e uma plataforma com a marca da instituição.",
    "What MEC requires about VLEs, help creating your AI use policy, and a platform that carries your brand.");
  return { title, description, openGraph: { title, description, type: "website", siteName: "Rubrika.AI" } };
}

export default function Pagina() {
  return <PaginaInstituicoes />;
}
