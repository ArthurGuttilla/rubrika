import type { Metadata } from "next";
import { MudarMedicao } from "@/components/Medicao";
import { Tinta } from "@/components/Tinta";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";
import { VERSAO_POLITICA } from "@/lib/lead";
import { politica } from "@/lib/politica";

export async function generateMetadata(): Promise<Metadata> {
  return { title: tr(await idioma(), "Política de privacidade", "Privacy policy") };
}

export default async function Privacidade() {
  const l = await idioma();
  const { resumo, secoes } = politica(l);
  const data = new Date(`${VERSAO_POLITICA}T12:00:00Z`).toLocaleDateString(tr(l, "pt-BR", "en-US"), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <div className="bg-pergaminho pt-36 pb-24 lg:pt-44">
      <div className="folio">
        {l === "en"
          ? <h1 className="h1">Privacy <Tinta tipo="sublinhado" grosso={9}>policy.</Tinta></h1>
          : <h1 className="h1">Política de <Tinta tipo="sublinhado" grosso={9}>privacidade.</Tinta></h1>}
        <p className="mt-7 text-[15px] text-sepia">{tr(l, "Em vigor desde", "In effect since")} {data}</p>

        <div className="mt-14 grid gap-x-16 gap-y-14 lg:mt-20 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[17px] font-medium">{tr(l, "Em resumo", "In short")}</h2>
            <ul className="mt-4 flex flex-col gap-4 text-[16px] leading-snug">
              {resumo.map((r) => <li key={r} className="flex gap-3"><i aria-hidden className="mt-[0.4em] size-2 shrink-0 rounded-full bg-viva" /><span className="min-w-0 break-words">{r}</span></li>)}
            </ul>
          </aside>
          <div className="flex max-w-[68ch] flex-col gap-12">
            {secoes.map((s) => (
              <section key={s.titulo} id={s.id} className="scroll-mt-28">
                <h2 className="h3">{s.titulo}</h2>
                {s.paragrafos?.map((p) => <p key={p.slice(0, 40)} className="mt-4 text-[17px] leading-relaxed break-words">{p}</p>)}
                {s.itens && (
                  <dl className="mt-5">
                    {s.itens.map(([nome, texto]) => (
                      <div key={nome} className="grid gap-x-6 gap-y-1 border-t border-pergaminho-escuro py-4 sm:grid-cols-[150px_minmax(0,1fr)]">
                        <dt className="font-medium">{nome}</dt><dd className="text-[16px] leading-relaxed">{texto}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {s.medicao && <MudarMedicao className="mt-5 min-h-11 rounded-full border border-tinta px-5 text-[15px] font-medium transition-colors hover:bg-tinta hover:text-velino" />}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
