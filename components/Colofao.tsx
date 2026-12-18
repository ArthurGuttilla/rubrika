"use client";
import Link from "next/link";
import { useIdioma } from "./Idioma";

export function Colofao() {
  const { t } = useIdioma();
  return (
    <footer className="noite overflow-clip">
      <div className="folio pt-24 lg:pt-32">
        <p className="h3 max-w-[30ch]">{t("Aqui termina esta página, escrita em tinta vermelha e código, no ano de 2026.", "Here ends this page, written in red ink and code, in the year 2026.")}</p>
        <div className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-5 border-t border-white/15 pt-6 text-[15px]">
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <Link href="/#lista" className="hover:underline">{t("Lista de espera", "Waitlist")}</Link>
            <Link href="/beneficios" className="hover:underline">{t("Benefícios", "Perks")}</Link>
            <Link href="/privacidade" className="hover:underline">{t("Privacidade", "Privacy")}</Link>
          </div>
          <p className="max-w-[62ch] text-[13px] text-white/60">{t("Imagens", "Images")}: Laurentius de Voltolina; Jan Steen, National Gallery of Ireland; Frances B. Johnston, Library of Congress; U.S. National Archives; Unsplash.</p>
        </div>
        <p aria-hidden className="mt-10 -mb-[0.24em] text-center font-logo text-[clamp(90px,25vw,430px)] leading-none tracking-[-0.05em] text-rubrika-500">Rubrika</p>
      </div>
    </footer>
  );
}
