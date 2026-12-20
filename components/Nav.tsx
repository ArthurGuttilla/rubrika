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
  const [lista, setLista] = useState(false); // "Para quem" no menu de cima
  const [listaMovel, setListaMovel] = useState(false); // "Para quem" no menu sanduíche
  const caixa = useRef<HTMLDivElement>(null);
  const pagina = usePathname();
  const { t } = useIdioma();
  const publicos = [
    ["/#alunos", t("Alunos", "Students")],
    ["/#professores", t("Professores", "Teachers")],
    ["/#instituicoes", t("Instituições", "Institutions")],
  ] as const;
  const comoFunciona = ["/#formas", t("Como funciona", "How it works")] as const;
  const beneficios = ["/beneficios", t("Benefícios", "Perks")] as const;

  // A lista fecha com Esc ou com um clique fora dela.
  useEffect(() => {
    if (!lista) return;
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setLista(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setLista(false); };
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

  const fecha = () => { setAberto(false); setListaMovel(false); setLista(false); };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label={t("Principal", "Main")} className="vidro-noite mx-auto max-w-[1080px] rounded-[28px] text-velino">
        <div className="flex h-14 items-center justify-between pr-1.5 pl-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" onClick={inicio} className="flex h-full items-center justify-self-start" aria-label={t("Rubrika, voltar ao início", "Rubrika, back to top")}><Logotipo /></Link>
          <div className="hidden items-center gap-8 text-[15px] lg:flex">
            <Link href={comoFunciona[0]} className="py-2 whitespace-nowrap"><Tinta tipo="sublinhado" passar grosso={4} seed={1}>{comoFunciona[1]}</Tinta></Link>
            <div ref={caixa} className="relative">
              <button type="button" aria-expanded={lista} aria-controls="publicos" onClick={() => setLista(!lista)} className="flex items-center gap-1.5 py-2 whitespace-nowrap">
                <Tinta tipo="sublinhado" passar grosso={4} seed={2}>{t("Para quem", "Who it's for")}</Tinta><Seta aberto={lista} />
              </button>
              {lista && (
                <ul id="publicos" className="vidro-noite cai absolute top-[calc(100%+14px)] left-1/2 min-w-[210px] -translate-x-1/2 rounded-[20px] p-1.5">
                  {publicos.map(([h, x], i) => (
                    <li key={h}><Link href={h} onClick={fecha} className="block rounded-[14px] px-4 py-2.5 transition-colors hover:bg-white/10"><Tinta tipo="sublinhado" passar grosso={4} seed={i + 3}>{x}</Tinta></Link></li>
                  ))}
                </ul>
              )}
            </div>
            <Link href={beneficios[0]} className="py-2 whitespace-nowrap"><Tinta tipo="sublinhado" passar grosso={4} seed={6}>{beneficios[1]}</Tinta></Link>
          </div>
          <div className="flex items-center gap-1 justify-self-end lg:gap-1.5">
            <SeletorIdioma className="mr-1 max-lg:hidden" />
            <Link href="/#lista" className="btn btn-claro !min-h-11 !px-5 max-lg:!hidden">{t("Lista de espera", "Join the waitlist")}</Link>
            <Link href="/#lista" onClick={fecha} aria-label={t("Participar da lista de espera", "Join the waitlist")} className={`btn btn-p !min-h-9 !px-4 !text-[14px] lg:!hidden ${aberto ? "!hidden" : ""}`}>{t("Participar", "Join")}</Link>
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
            <button type="button" aria-expanded={listaMovel} aria-controls="publicos-movel" onClick={() => setListaMovel(!listaMovel)} className="flex items-center gap-2 py-2.5 text-left">
              <Tinta tipo="sublinhado" passar grosso={4.5} seed={12}>{t("Para quem", "Who it's for")}</Tinta><Seta aberto={listaMovel} />
            </button>
            {listaMovel && (
              <div id="publicos-movel" className="cai mb-1 flex flex-col items-start border-l border-white/20 pl-4 text-[18px]">
                {publicos.map(([h, x], i) => <Link key={h} href={h} className="py-2 text-white/85" onClick={fecha}><Tinta tipo="sublinhado" passar grosso={4} seed={13 + i}>{x}</Tinta></Link>)}
              </div>
            )}
            <Link href={beneficios[0]} className="w-fit py-2.5" onClick={fecha}><Tinta tipo="sublinhado" passar grosso={4.5} seed={17}>{beneficios[1]}</Tinta></Link>
            <Link href="/#lista" onClick={fecha} className="btn btn-claro mt-4 mb-2 w-full">{t("Entrar na lista de espera", "Join the waitlist")}</Link>
            <IdiomaDiscreto />
          </div>
        )}
      </nav>
    </header>
  );
}
