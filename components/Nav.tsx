"use client";
import Link from "next/link";
import { useState } from "react";
import { Logotipo } from "./Marca";
import { Tinta } from "./Tinta";

const LINKS = [
  ["/#formas", "Como funciona"],
  ["/#professores", "Para professores"],
  ["/#alunos", "Para alunos"],
  ["/beneficios", "Benefícios"],
] as const;

export function Nav() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label="Principal" className="vidro-noite mx-auto max-w-[1080px] rounded-[28px] text-velino">
        <div className="flex h-14 items-center justify-between pr-1.5 pl-4 sm:pl-5">
          <Link href="/" aria-label="Rubrika.AI, início"><Logotipo /></Link>
          <div className="hidden items-center gap-8 text-[15px] lg:flex">
            {LINKS.map(([h, t], i) => <Link key={h} href={h} className="py-2 whitespace-nowrap"><Tinta tipo="sublinhado" passar grosso={4} seed={i + 1}>{t}</Tinta></Link>)}
          </div>
          <div className="flex items-center gap-1">
            <Link href="/#lista" className="btn btn-claro !min-h-11 !px-5 max-sm:!px-3.5 max-sm:!text-[13px]">Lista de espera</Link>
            <button type="button" className="grid size-11 place-items-center rounded-full lg:hidden" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                <path d={aberto ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
              </svg>
            </button>
          </div>
        </div>
        {aberto && (
          <div id="menu" className="flex flex-col px-6 pb-5 text-xl lg:hidden">
            {LINKS.map(([h, t]) => <Link key={h} href={h} className="py-2.5" onClick={() => setAberto(false)}>{t}</Link>)}
          </div>
        )}
      </nav>
    </header>
  );
}
