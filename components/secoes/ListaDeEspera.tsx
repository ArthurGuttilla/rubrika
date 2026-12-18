"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { FormularioLead } from "../FormularioLead";
import { useIdioma } from "../Idioma";
import { Tinta } from "../Tinta";

const CenaTinteiros = dynamic(() => import("../tres/Palco3D").then((m) => m.CenaTinteiros), { ssr: false });

export function ListaDeEspera() {
  const [pulo, setPulo] = useState(false);
  const { l, t } = useIdioma();
  return (
    <section id="lista" className="secao bg-rubrika-100">
      <div className="folio grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[1fr_560px] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h1">{t("Vamos reescrever a sua", "Shall we rewrite your")} <Tinta key={l} tipo="duplo" grosso={10} className="whitespace-nowrap">{t("sala de aula?", "classroom?")}</Tinta></h2>
          <p className="corpo-l mt-10 max-w-[40ch]">{t("Professores, alunos e escolas da lista serão os primeiros a experimentar a Rubrika.", "Teachers, students and schools on the list will be the first to try Rubrika.")}</p>
          <div className="mt-4 h-[230px] lg:h-[min(34vh,340px)]"><CenaTinteiros pulo={pulo} /></div>
        </div>
        <FormularioLead aoEnviar={() => setPulo(true)} />
      </div>
    </section>
  );
}
