"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { FormularioLead } from "../FormularioLead";
import { Tinta } from "../Tinta";

const CenaTinteiros = dynamic(() => import("../tres/Palco3D").then((m) => m.CenaTinteiros), { ssr: false });

export function ListaDeEspera() {
  const [pulo, setPulo] = useState(false);
  return (
    <section id="lista" className="secao bg-rubrika-100">
      <div className="folio grid items-start gap-12 lg:grid-cols-[1fr_560px] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h1">Vamos reescrever a sua <Tinta tipo="duplo" grosso={10} className="whitespace-nowrap">sala de aula?</Tinta></h2>
          <p className="corpo-l mt-10 max-w-[40ch]">Professores, alunos e escolas da lista serão os primeiros a experimentar a Rubrika.</p>
          <div className="mt-4 h-[230px] lg:h-[min(34vh,340px)]"><CenaTinteiros pulo={pulo} /></div>
        </div>
        <FormularioLead aoEnviar={() => setPulo(true)} />
      </div>
    </section>
  );
}
