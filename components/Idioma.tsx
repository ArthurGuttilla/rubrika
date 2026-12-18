"use client";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { COOKIE_IDIOMA, tr, type Idioma } from "@/lib/idioma";

const Ctx = createContext<{ l: Idioma; muda: (l: Idioma) => void }>({ l: "pt", muda: () => {} });

export function IdiomaProvider({ inicial, children }: { inicial: Idioma; children: ReactNode }) {
  const [l, setL] = useState(inicial);
  const router = useRouter();
  useEffect(() => setL(inicial), [inicial]);
  const muda = (novo: Idioma) => {
    if (novo === l) return;
    document.cookie = `${COOKIE_IDIOMA}=${novo};path=/;max-age=31536000;samesite=lax`;
    document.documentElement.lang = novo === "en" ? "en" : "pt-BR";
    setL(novo);
    router.refresh(); // partes geradas no servidor (títulos, metadados) acompanham
  };
  return <Ctx.Provider value={{ l, muda }}>{children}</Ctx.Provider>;
}

/** `t("texto em português", "text in English")` devolve o do idioma atual. */
export function useIdioma() {
  const { l, muda } = useContext(Ctx);
  return { l, muda, t: <T,>(pt: T, en: T) => tr(l, pt, en) };
}

export function SeletorIdioma({ className = "" }: { className?: string }) {
  const { l, muda } = useIdioma();
  const opcoes = [["pt", "PT", "Português"], ["en", "EN", "English"]] as const;
  return (
    <div role="group" aria-label={l === "en" ? "Language" : "Idioma"} className={`relative grid h-9 grid-cols-2 rounded-full bg-white/10 p-0.5 text-[13px] font-medium ${className}`}>
      <span aria-hidden className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-viva transition-transform duration-300 ease-[var(--ease-papel)]" style={{ transform: l === "en" ? "translateX(100%)" : "none" }} />
      {opcoes.map(([v, curto, nome]) => (
        <button key={v} type="button" lang={v} aria-pressed={l === v} aria-label={nome} onClick={() => muda(v)}
          className={`relative z-10 min-w-10 rounded-full px-2.5 transition-colors ${l === v ? "text-white" : "text-white/65 hover:text-white"}`}>{curto}</button>
      ))}
    </div>
  );
}
