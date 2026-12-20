"use client";
import { useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import { AVISOS, BENEFICIOS, CATEGORIAS, DESTAQUES, RESTANTES, type Categoria } from "@/lib/beneficios";
import { useIdioma } from "../Idioma";
import { Tinta } from "../Tinta";
import { Cartao, CartaoFechado } from "./Cartao";
import { FormularioBeneficios } from "./FormularioBeneficios";

const CHAVE = "rubrika:beneficios";
const FILTROS = Object.keys(CATEGORIAS.pt) as Categoria[];

export function Vitrine() {
  const [aberto, setAberto] = useState(false);
  const [teste, setTeste] = useState(false);
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const lista = useRef<HTMLElement>(null);
  const { l, t } = useIdioma();

  useEffect(() => { if (localStorage.getItem(CHAVE)) setAberto(true); }, []);

  const liberar = (t: boolean) => {
    if (!t) localStorage.setItem(CHAVE, new Date().toISOString());
    setTeste(t);
    setAberto(true);
    requestAnimationFrame(() => lista.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const visiveis = filtro === "todos" ? BENEFICIOS : BENEFICIOS.filter((b) => b.categoria === filtro);

  return (
    <>
      <section className="folio pb-20" aria-labelledby="destaques">
        <h2 id="destaques" className="text-[15px] font-medium text-sepia">{t("Os 5 que mais valem a pena agora", "The 5 most worth it right now")}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {DESTAQUES.map((b, i) => (
            <li key={b.id} className={`surge ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}><Cartao b={b} grande={i < 2} /></li>
          ))}
        </ul>
      </section>

      {!aberto ? (
        <section className="relative overflow-hidden pb-24" aria-labelledby="todos">
          <div aria-hidden inert className="folio pointer-events-none max-h-[900px] select-none blur-[7px] max-sm:max-h-[1000px]">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{RESTANTES.slice(0, 12).map((b) => <li key={b.id}><CartaoFechado b={b} /></li>)}</ul>
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(245,238,227,.2),#f5eee3_88%)]" />
          <div className="absolute inset-x-0 top-10 px-4 sm:top-16">
            <div className="mx-auto max-w-[520px] rounded-xl bg-white p-6 shadow-3 sm:p-9">
              <h2 id="todos" className="text-[clamp(28px,3vw,38px)] leading-[1.05] font-medium tracking-tight">
                {t("Ver todos os", "See all")} <Tinta tipo="circulo" grosso={6} atraso={300} className="mx-1">{BENEFICIOS.length}</Tinta> {t("benefícios", "perks")}
              </h2>
              <p className="mt-3 mb-6 text-sepia">{t(`Mais ${RESTANTES.length} programas de IA, nuvem, pesquisa, certificação para professores e startups. Deixe seu contato e a lista abre na hora.`, `${RESTANTES.length} more programs in AI, cloud, research, teacher certification and startups. Leave your contact details and the list opens right away.`)}</p>
              <FormularioBeneficios aoLiberar={liberar} />
            </div>
          </div>
        </section>
      ) : (
        <section ref={lista} className="folio scroll-mt-24 pb-24" aria-labelledby="todos">
          <h2 id="todos" className="h2"><Tinta key={l} tipo="sublinhado" grosso={8}>{t("Todos os benefícios", "All perks")}</Tinta></h2>
          {teste && <p role="status" className="mt-5 max-w-[60ch] rounded-md bg-rubrika-100 px-4 py-3 text-[14px]">{t("Modo de teste: os dados passaram na validação, mas nada foi salvo, e a lista volta a ficar fechada ao recarregar.", "Test mode: your details passed validation, but nothing was saved, and the list locks again when you reload.")}</p>}
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t("Filtrar por categoria", "Filter by category")}>
            {(["todos", ...FILTROS] as const).map((c) => (
              <button key={c} type="button" aria-pressed={filtro === c} onClick={() => { setFiltro(c); posthog.capture("benefits_category_filtered", { category: c }); }}
                className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors ${filtro === c ? "border-tinta bg-tinta text-velino" : "border-pergaminho-escuro bg-white hover:border-tinta"}`}>
                {c === "todos" ? `${t("Todos", "All")} (${BENEFICIOS.length})` : `${CATEGORIAS[l][c]} (${BENEFICIOS.filter((b) => b.categoria === c).length})`}
              </button>
            ))}
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visiveis.map((b) => <li key={b.id} className="sobe"><Cartao b={b} /></li>)}
          </ul>
          <aside className="mt-16 rounded-xl bg-white p-6 shadow-1 lg:p-10">
            <h3 className="h3">{t("Antes de pedir", "Before you apply")}</h3>
            <ul className="mt-5 grid gap-x-10 gap-y-3 lg:grid-cols-2">
              {AVISOS[l].map((a) => <li key={a} className="flex gap-3 text-[15px] leading-snug"><span aria-hidden className="text-rubrika-700">¶</span>{a}</li>)}
            </ul>
          </aside>
        </section>
      )}
    </>
  );
}
