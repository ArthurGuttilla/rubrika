"use client";
import Link from "next/link";
import { useIdioma } from "./Idioma";

export function Colofao() {
  const { t } = useIdioma();
  return (
    <footer className="noite overflow-clip">
      <div className="folio pt-14 lg:pt-20">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-5 text-[15px]">
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <Link href="/#lista" className="hover:underline">{t("Lista de espera", "Waitlist")}</Link>
            <Link href="/beneficios" className="hover:underline">{t("Benefícios", "Perks")}</Link>
            <Link href="/privacidade" className="hover:underline">{t("Privacidade", "Privacy")}</Link>
          </div>
        </div>
        <p aria-hidden className="mt-10 -mb-[0.24em] text-center font-logo text-[clamp(90px,25vw,430px)] leading-none tracking-[-0.05em] text-rubrika-500">Rubrika</p>
      </div>
    </footer>
  );
}
