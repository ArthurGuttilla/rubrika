"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { SeletorIdioma, useIdioma } from "./Idioma";
import type { Idioma } from "@/lib/idioma";
import { Logotipo } from "./Marca";
import { Tinta } from "./Tinta";

const Seta = ({ aberto }: { aberto: boolean }) => (
  <svg viewBox="0 0 12 12" className={`size-3 transition-transform duration-300 ${aberto ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
);

/** Troca de idioma dentro do menu sanduíche: só texto, sem o destaque do botão. */
function IdiomaDiscreto() {
  const { l, muda } = useIdioma();
  const opcoes: [Idioma, string, string][] = [["pt", "PT", "Português"], ["en", "EN", "English"]];
  return (
    <div role="group" aria-label={l === "en" ? "Language" : "Idioma"} className="mt-4 flex items-center gap-1 border-t border-white/10 pt-4 text-[13px] text-white/45">
      {opcoes.map(([v, curto, nome], i) => (
        <span key={v} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden>·</span>}
          <button type="button" lang={v} aria-pressed={l === v} aria-label={nome} onClick={() => muda(v)} className={`px-1.5 py-1 transition-colors ${l === v ? "text-white/85" : "hover:text-white/80"}`}>{curto}</button>
        </span>
      ))}
    </div>
  );
}

export function Nav() {
  const [aberto, setAberto] = useState(false);
  const [lista, setLista] = useState<string | null>(null); // a lista aberta no menu de cima: "publicos" ou "conteudo"
  const [listaMovel, setListaMovel] = useState<string | null>(null); // a mesma coisa no menu sanduíche
  const caixa = useRef<HTMLDivElement>(null);
  const pagina = usePathname();
  const { t } = useIdioma();
  const publicos = [
    ["/student", t("Alunos", "Students")],
    ["/teachers", t("Professores", "Teachers")],
    ["/institutions", t("Instituições", "Institutions")],
  ] as const;
  const comoFunciona = ["/#how-it-works", t("Como funciona", "How it works")] as const;
  const listas = [
    { id: "publicos", nome: t("Para quem", "Who it's for"), itens: publicos },
    { id: "conteudo", nome: t("Conteúdo", "Resources"), itens: [["/perks", t("Benefícios", "Perks")], ["/blog", "Blog"]] },
  ] as const;
  // as páginas com formulário próprio levam à lista delas, com o perfil já marcado
  const espera = `${publicos.some(([h]) => h === pagina) ? pagina : "/"}#lista`;

  // A lista fecha com Esc ou com um clique fora dela.
  useEffect(() => {
    if (!lista) return;
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setLista(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setLista(null); };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", fora); document.removeEventListener("keydown", esc); };
  }, [lista]);

  // Na página inicial, a marca leva de volta ao topo sem recarregar.
  const inicio = (e: MouseEvent) => {
    setAberto(false);
    if (pagina !== "/") return;
    e.preventDefault();
    history.replaceState(null, "", "/");
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  const fecha = () => { setAberto(false); setListaMovel(null); setLista(null); };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label={t("Principal", "Main")} className="vidro-noite mx-auto max-w-[1080px] rounded-[28px] text-velino">
        <div className="flex h-14 items-center justify-between pr-1.5 pl-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" onClick={inicio} className="flex h-full items-center justify-self-start" aria-label={t("Rubrika, voltar ao início", "Rubrika, back to top")}><Logotipo /></Link>
          <div ref={caixa} className="hidden items-center gap-8 text-[15px] lg:flex">
            <Link href={comoFunciona[0]} className="py-2 whitespace-nowrap"><Tinta tipo="sublinhado" passar grosso={4} seed={1}>{comoFunciona[1]}</Tinta></Link>
            {listas.map(({ id, nome, itens }, n) => (
              <div key={id} className="relative">
                <button type="button" aria-expanded={lista === id} aria-controls={id} onClick={() => setLista(lista === id ? null : id)} className="flex items-center gap-1.5 py-2 whitespace-nowrap">
                  <Tinta tipo="sublinhado" passar grosso={4} seed={n + 2}>{nome}</Tinta><Seta aberto={lista === id} />
                </button>
                {lista === id && (
                  <ul id={id} className="vidro-noite cai absolute top-[calc(100%+14px)] left-1/2 min-w-[210px] -translate-x-1/2 rounded-[20px] p-1.5">
                    {itens.map(([h, x], i) => (
                      <li key={h}><Link href={h} onClick={fecha} aria-current={pagina === h ? "page" : undefined} className="block rounded-[14px] px-4 py-2.5 transition-colors hover:bg-white/10"><Tinta tipo="sublinhado" passar grosso={4} seed={i + 4}>{x}</Tinta></Link></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 justify-self-end lg:gap-1.5">
            <SeletorIdioma className="mr-1 max-lg:hidden" />
            <Link href={espera} className="btn btn-claro !min-h-11 !px-5 max-lg:!hidden">{t("Lista de espera", "Join the waitlist")}</Link>
            <Link href={espera} onClick={fecha} aria-label={t("Participar da lista de espera", "Join the waitlist")} className={`btn btn-p !min-h-9 !px-4 !text-[14px] lg:!hidden ${aberto ? "!hidden" : ""}`}>{t("Participar", "Join")}</Link>
            <button type="button" className="grid size-11 place-items-center rounded-full lg:hidden" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? t("Fechar menu", "Close menu") : t("Abrir menu", "Open menu")} onClick={() => setAberto(!aberto)}>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                <path d={aberto ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
              </svg>
            </button>
          </div>
        </div>
        {aberto && (
          <div id="menu" className="flex flex-col px-5 pb-5 text-xl lg:hidden">
            <Link href={comoFunciona[0]} className="w-fit py-2.5" onClick={fecha}><Tinta tipo="sublinhado" passar grosso={4.5} seed={11}>{comoFunciona[1]}</Tinta></Link>
            {listas.map(({ id, nome, itens }, n) => (
              <div key={id}>
                <button type="button" aria-expanded={listaMovel === id} aria-controls={`${id}-movel`} onClick={() => setListaMovel(listaMovel === id ? null : id)} className="flex w-full items-center gap-2 py-2.5 text-left">
                  <Tinta tipo="sublinhado" passar grosso={4.5} seed={12 + n}>{nome}</Tinta><Seta aberto={listaMovel === id} />
                </button>
                {listaMovel === id && (
                  <div id={`${id}-movel`} className="cai mb-1 flex flex-col items-start border-l border-white/20 pl-4 text-[18px]">
                    {itens.map(([h, x], i) => <Link key={h} href={h} aria-current={pagina === h ? "page" : undefined} className="py-2 text-white/85" onClick={fecha}><Tinta tipo="sublinhado" passar grosso={4} seed={14 + i}>{x}</Tinta></Link>)}
                  </div>
                )}
              </div>
            ))}
            <Link href={espera} onClick={fecha} className="btn btn-claro mt-4 mb-2 w-full">{t("Entrar na lista de espera", "Join the waitlist")}</Link>
            <IdiomaDiscreto />
          </div>
        )}
      </nav>
    </header>
  );
}
