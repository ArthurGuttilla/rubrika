"use client";
import Link from "next/link";
import { useState } from "react";
import { SeletorIdioma, useIdioma } from "./Idioma";
import { Logotipo } from "./Marca";
import { Tinta } from "./Tinta";

export function Nav() {
  const [aberto, setAberto] = useState(false);
  const { t } = useIdioma();
  const links = [
    ["/#formas", t("Como funciona", "How it works")],
    ["/#alunos", t("Alunos", "Students")],
    ["/#professores", t("Professores", "Teachers")],
    ["/#instituicoes", t("Instituições", "Institutions")],
    ["/beneficios", t("Benefícios", "Perks")],
  ] as const;
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label={t("Principal", "Main")} className="vidro-noite mx-auto max-w-[1080px] rounded-[28px] text-velino">
        <div className="flex h-14 items-center justify-between pr-1.5 pl-4 sm:pl-5">
          <Link href="/" aria-label={t("Rubrika.AI, início", "Rubrika.AI, home")}><Logotipo /></Link>
          <div className="hidden items-center gap-8 text-[15px] lg:flex">
            {links.map(([h, x], i) => <Link key={h} href={h} className="py-2 whitespace-nowrap"><Tinta tipo="sublinhado" passar grosso={4} seed={i + 1}>{x}</Tinta></Link>)}
          </div>
          <div className="flex items-center gap-1.5">
            <SeletorIdioma className="mr-1 max-sm:hidden" />
            <Link href="/#lista" className="btn btn-claro !min-h-11 !px-5 max-sm:!px-3.5 max-sm:!text-[13px]">{t("Lista de espera", "Join the waitlist")}</Link>
            <button type="button" className="grid size-11 place-items-center rounded-full lg:hidden" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? t("Fechar menu", "Close menu") : t("Abrir menu", "Open menu")} onClick={() => setAberto(!aberto)}>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                <path d={aberto ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
              </svg>
            </button>
          </div>
        </div>
        {aberto && (
          <div id="menu" className="flex flex-col px-6 pb-5 text-xl lg:hidden">
            {links.map(([h, x]) => <Link key={h} href={h} className="py-2.5" onClick={() => setAberto(false)}>{x}</Link>)}
            <SeletorIdioma className="mt-3 w-fit sm:hidden" />
          </div>
        )}
      </nav>
    </header>
  );
}
