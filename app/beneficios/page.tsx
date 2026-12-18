import type { Metadata } from "next";
import { Vitrine } from "@/components/beneficios/Vitrine";
import { Tinta } from "@/components/Tinta";
import { ATUALIZADO_EM, BENEFICIOS } from "@/lib/beneficios";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  const l = await idioma();
  return {
    title: tr(l, "Benefícios para universitários e professores", "Perks for students and teachers"),
    description: tr(l,
      "Ferramentas de IA, nuvem, design e cursos com certificado que empresas de tecnologia dão de graça ou com desconto para quem estuda e ensina.",
      "AI, cloud and design tools, plus certificate courses, that tech companies give free or discounted to people who study and teach."),
    robots: { index: false },
  };
}

export default async function Beneficios() {
  const l = await idioma();
  return (
    <div className="bg-pergaminho">
      <header className="folio pt-36 pb-16 lg:pt-44 lg:pb-20">
        {l === "en"
          ? <h1 className="h1 max-w-[16ch]">Everything education <Tinta tipo="circulo" grosso={8}>gives you for free.</Tinta> In one place.</h1>
          : <h1 className="h1 max-w-[16ch]">Tudo o que a educação <Tinta tipo="circulo" grosso={8}>te dá de graça.</Tinta> Num lugar só.</h1>}
        <p className="corpo-l mt-8 max-w-[54ch]">{tr(l,
          `${BENEFICIOS.length} programas de empresas de tecnologia para quem estuda, ensina e pesquisa, com o que vale no Brasil.`,
          `${BENEFICIOS.length} programs from tech companies for people who study, teach and research, including what's available in Brazil.`)}</p>
        <p className="mt-4 text-[14px] text-sepia">{tr(l,
          `Levantamento de ${ATUALIZADO_EM.pt}. As regras mudam com frequência: confira a página oficial antes de pedir.`,
          `Compiled on ${ATUALIZADO_EM.en}. Rules change often: check the official page before applying.`)}</p>
      </header>
      <Vitrine />
    </div>
  );
}
