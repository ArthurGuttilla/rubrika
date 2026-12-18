import type { Metadata } from "next";
import { Tinta } from "@/components/Tinta";

export const metadata: Metadata = { title: "Política de privacidade", robots: { index: false } };

export default function Privacidade() {
  return (
    <section className="min-h-[86svh] bg-pergaminho pt-36 pb-24">
      <div className="folio">
        <h1 className="h1">Política de <Tinta tipo="sublinhado" grosso={9}>privacidade.</Tinta></h1>
        <p className="corpo-l mt-7 max-w-[56ch]">O texto definitivo está em elaboração e será publicado aqui antes da abertura da lista de espera. Até lá, nenhum cadastro feito neste site é armazenado.</p>
      </div>
    </section>
  );
}
