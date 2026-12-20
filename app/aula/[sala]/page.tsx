import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Controle } from "@/components/Controle";
import { codigoValido } from "@/lib/codigo";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await idioma(), "Você está na aula", "You're in the class"), robots: { index: false } };
}

export default async function PaginaDaAula({ params }: { params: Promise<{ sala: string }> }) {
  const { sala } = await params;
  if (!codigoValido(sala)) notFound();
  return <Controle sala={sala} />;
}
