"use client";
import Link from "next/link";
import { useIdioma } from "./Idioma";
import { Letreiro } from "./Marca";
import { MudarMedicao } from "./Medicao";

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
            <MudarMedicao className="hover:underline" />
          </div>
        </div>
        <p className="mt-10 -mb-[0.13em] text-center text-[clamp(90px,25vw,430px)] leading-none text-rubrika-500"><Letreiro /></p>
      </div>
    </footer>
  );
}
