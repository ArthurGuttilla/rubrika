"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logotipo } from "./Marca";

const LINKS = [
  ["/#formas", "Como funciona"],
  ["/#professores", "Para professores"],
  ["/#alunos", "Para alunos"],
] as const;

export function Nav() {
  const [aberto, setAberto] = useState(false);
  const barra = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const f = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (barra.current) barra.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const beneficios = (
    <Link href="/beneficios" className="inline-flex items-center gap-2 whitespace-nowrap hover:text-rubrika-700" onClick={() => setAberto(false)}>
      Benefícios
      <span className="rounded-full bg-rubrika-700 px-2 py-0.5 font-mono text-[10px] leading-4 text-white">novo</span>
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label="Principal" className="vidro relative mx-auto max-w-[1040px] rounded-xl shadow-2">
        <div className="flex h-16 items-center justify-between pr-2 pl-4 sm:pl-6">
          <Link href="/" aria-label="Rubrika.AI, início"><Logotipo /></Link>
          <div className="hidden items-center gap-7 text-[15px] lg:flex">
            {LINKS.map(([h, t]) => <Link key={h} href={h} className="whitespace-nowrap hover:text-rubrika-700">{t}</Link>)}
            {beneficios}
          </div>
          <div className="flex items-center">
            <Link href="/#lista" className="btn btn-p !min-h-12 !px-5 max-sm:!px-4 max-sm:!text-[14px]">Lista de espera</Link>
            <button type="button" className="grid size-11 place-items-center rounded-full lg:hidden" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                <path d={aberto ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} />
              </svg>
            </button>
          </div>
        </div>
        {aberto && (
          <div id="menu" className="flex flex-col px-6 pb-5 text-lg lg:hidden">
            {LINKS.map(([h, t]) => <Link key={h} href={h} className="py-2.5" onClick={() => setAberto(false)}>{t}</Link>)}
            <div className="py-2.5">{beneficios}</div>
          </div>
        )}
        <span className="pointer-events-none absolute inset-x-8 bottom-0 h-0.5 overflow-hidden rounded-full">
          <span ref={barra} className="block h-full origin-left bg-rubrika-500" style={{ transform: "scaleX(0)" }} />
        </span>
      </nav>
    </header>
  );
}
