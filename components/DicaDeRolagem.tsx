"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { traco } from "@/lib/tinta";
import { useIdioma } from "./Idioma";
import { Tracos } from "./Tinta";

const SETA = [
  traco([[11, 2], [8, 14], [13, 27], [10, 42]], { grosso: 3, fino: 1.2, seed: 3 }),
  traco([[3, 32], [6, 38], [10, 43], [14, 36], [19, 31]], { grosso: 3, fino: 1.2, seed: 5 }),
];

/**
 * Nota de margem ao lado da barra de tinta: só aparece enquanto uma cena está presa na tela,
 * quando rolar troca a etapa em vez de mover a página. Some um pouco antes de a cena se soltar.
 */
export function DicaDeRolagem() {
  const { t } = useIdioma();
  const pagina = usePathname();
  const [visivel, setVisivel] = useState(false);
  const [escuro, setEscuro] = useState(true);
  const [foto, setFoto] = useState(true);

  useEffect(() => {
    let pedido = 0;
    const confere = () => {
      pedido = 0;
      const cena = [...document.querySelectorAll<HTMLElement>(".cena")].find((c) => {
        const palco = c.querySelector(".palco");
        const { top, bottom, height } = c.getBoundingClientRect();
        // no celular e com movimento reduzido algumas cenas não ficam presas: ali a página rola normalmente
        return palco && getComputedStyle(palco).position === "sticky" && top <= 1 && bottom - innerHeight > (height - innerHeight) * 0.08;
      });
      setVisivel(!!cena);
      if (!cena) return;
      setEscuro(cena.classList.contains("noite"));
      setFoto(!!cena.querySelector(".foto"));
    };
    const agenda = () => { if (!pedido) pedido = requestAnimationFrame(confere); };
    agenda();
    addEventListener("scroll", agenda, { passive: true });
    addEventListener("resize", agenda);
    return () => { removeEventListener("scroll", agenda); removeEventListener("resize", agenda); cancelAnimationFrame(pedido); };
  }, [pagina]);

  return (
    <div aria-hidden className={`dica-rolagem pointer-events-none fixed top-[92px] right-[22px] z-40 flex xl:top-1/2 xl:-translate-y-1/2 flex-col items-center gap-2 transition-opacity duration-500 lg:right-[25px] ${visivel ? "opacity-100" : "opacity-0"} ${foto ? "dica-sombra" : ""}`} style={{ color: escuro ? "#ff4a66" : "#c8152f" }}>
      <span className="font-mao text-[20px] leading-none font-bold whitespace-nowrap [writing-mode:vertical-rl] lg:text-[25px]">{t("continue rolando", "keep scrolling")}</span>
      <svg viewBox="0 0 22 46" className="dica-seta h-9 w-[17px] overflow-visible"><Tracos tracos={SETA} cor="currentColor" /></svg>
    </div>
  );
}
