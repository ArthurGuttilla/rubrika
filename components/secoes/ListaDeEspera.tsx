import Link from "next/link";
import { FormularioLead } from "../FormularioLead";
import { Marcado } from "../Titulo";

export function ListaDeEspera() {
  return (
    <section id="lista" className="secao overflow-clip bg-pergaminho">
      <div aria-hidden className="aura absolute inset-0" style={{ background: "radial-gradient(40% 35% at 18% 88%, rgba(184,137,59,.15), transparent 70%), radial-gradient(90% 80% at 62% 45%, rgba(227,169,178,.6) 0%, #f6e4e6 45%, #f5eee3 85%)" }} />
      <div className="folio relative grid gap-12 lg:grid-cols-[1fr_560px] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <h2 className="h1">Vamos reescrever a <Marcado>sua sala de aula?</Marcado></h2>
          <p className="corpo-l mt-8 max-w-[40ch]">Professores, alunos e escolas da lista serão os primeiros a experimentar a Rubrika.</p>
          <p className="mt-6"><Link href="/beneficios" className="link-tinta">Ver benefícios para educação →</Link></p>
        </div>
        <FormularioLead />
      </div>
    </section>
  );
}
