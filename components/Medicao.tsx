"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { escolhaAtual, escolhe, ligaMedicao, mede } from "@/lib/medicao";
import { guardaConviteDaUrl } from "@/lib/convidar";
import { TEM_MEDICAO } from "@/lib/site";
import { useIdioma } from "./Idioma";

const ABRIR = "rubrika:abrir-medicao";

/** Pergunta se pode medir e, com o "sim", registra páginas, seções vistas e cliques na lista de espera. */
export function Medicao() {
  const pagina = usePathname();
  const { t } = useIdioma();
  const [pergunta, setPergunta] = useState(false);
  const [sim, setSim] = useState(false);

  useEffect(() => {
    guardaConviteDaUrl(); // antes de medir, para o código não ir junto no endereço
    if (!TEM_MEDICAO) return;
    const e = escolhaAtual();
    if (e === "sim") { void ligaMedicao(); setSim(true); }
    const id = e ? 0 : setTimeout(() => setPergunta(true), 2500);
    const abre = () => setPergunta(true);
    addEventListener(ABRIR, abre);
    return () => { clearTimeout(id); removeEventListener(ABRIR, abre); };
  }, []);

  useEffect(() => { if (sim) mede("$pageview"); }, [sim, pagina]);

  useEffect(() => {
    if (!sim) return;
    const vistas = new Set<string>();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const secao = (e.target as HTMLElement).dataset.secao!;
      if (!e.isIntersecting || vistas.has(secao)) return;
      vistas.add(secao);
      mede("secao_vista", { secao });
    }), { rootMargin: "-45% 0px -45% 0px" }); // conta quando a seção cruza o meio da tela
    document.querySelectorAll("[data-secao]").forEach((s) => io.observe(s));
    const clique = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href="/#lista"], a[href="#lista"]');
      if (a) mede("clicou_lista_de_espera", { lugar: a.closest("#menu") ? "menu" : a.closest("header") ? "cabecalho" : a.closest("footer") ? "rodape" : "pagina" });
    };
    addEventListener("click", clique, true);
    return () => { io.disconnect(); removeEventListener("click", clique, true); };
  }, [sim, pagina]);

  if (!pergunta) return null;
  const responde = (v: boolean) => { escolhe(v); setSim(v); setPergunta(false); };
  return (
    <section aria-label={t("Medição de acessos", "Analytics")} className="cai fixed bottom-4 left-4 z-[65] max-w-[360px] rounded-[22px] bg-white p-5 text-tinta shadow-3 max-sm:right-9">
      <p className="text-[15px] leading-snug">{t("Podemos medir o que você vê e clica aqui com o PostHog? Serve só para melhorar o site.", "May we measure what you view and click here with PostHog? It only helps us improve the site.")} <a href="/privacidade#medicao" className="text-rubrika-700 underline">{t("Saiba mais", "Learn more")}</a></p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {([[false, t("Não", "No")], [true, t("Sim", "Yes")]] as const).map(([v, x]) => <button key={x} type="button" onClick={() => responde(v)} className="min-h-11 rounded-full border border-tinta text-[15px] font-medium transition-colors hover:bg-tinta hover:text-velino">{x}</button>)}
      </div>
    </section>
  );
}

/** Reabre a pergunta, para mudar de ideia a qualquer momento. */
export function MudarMedicao({ className = "" }: { className?: string }) {
  const { t } = useIdioma();
  if (!TEM_MEDICAO) return null;
  return <button type="button" onClick={() => dispatchEvent(new Event(ABRIR))} className={className}>{t("Medição de acessos", "Analytics choice")}</button>;
}
