import type { Metadata } from "next";
import { Vitrine } from "@/components/beneficios/Vitrine";
import { Tinta } from "@/components/Tinta";
import { ATUALIZADO_EM, BENEFICIOS } from "@/lib/beneficios";

export const metadata: Metadata = {
  title: "Benefícios para universitários e professores",
  description: "Ferramentas de IA, nuvem, design e cursos com certificado que empresas de tecnologia dão de graça ou com desconto para quem estuda e ensina.",
  robots: { index: false },
};

export default function Beneficios() {
  return (
    <div className="bg-pergaminho">
      <header className="folio pt-36 pb-16 lg:pt-44 lg:pb-20">
        <h1 className="h1 max-w-[16ch]">Tudo o que a educação <Tinta tipo="circulo" grosso={8}>te dá de graça.</Tinta> Num lugar só.</h1>
        <p className="corpo-l mt-8 max-w-[54ch]">{BENEFICIOS.length} programas de empresas de tecnologia para quem estuda, ensina e pesquisa, com o que vale no Brasil.</p>
        <p className="mt-4 text-[14px] text-sepia">Levantamento de {ATUALIZADO_EM}. As regras mudam com frequência: confira a página oficial antes de pedir.</p>
      </header>
      <Vitrine />
    </div>
  );
}
