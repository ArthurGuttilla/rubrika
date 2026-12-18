import type { Metadata } from "next";
import { Tinta } from "@/components/Tinta";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await idioma(), "Política de privacidade", "Privacy policy"), robots: { index: false } };
}

export default async function Privacidade() {
  const l = await idioma();
  return (
    <section className="min-h-[86svh] bg-pergaminho pt-36 pb-24">
      <div className="folio">
        {l === "en"
          ? <h1 className="h1">Privacy <Tinta tipo="sublinhado" grosso={9}>policy.</Tinta></h1>
          : <h1 className="h1">Política de <Tinta tipo="sublinhado" grosso={9}>privacidade.</Tinta></h1>}
        <p className="corpo-l mt-7 max-w-[56ch]">{tr(l,
          "O texto definitivo está em elaboração e será publicado aqui antes da abertura da lista de espera. Até lá, nenhum cadastro feito neste site é armazenado.",
          "The final text is being written and will be published here before the waitlist opens. Until then, no sign-up made on this site is stored.")}</p>
      </div>
    </section>
  );
}
