import Link from "next/link";
import { Simbolo } from "./Marca";

export function Colofao() {
  return (
    <footer className="sobre-vinho bg-rubrika-900 text-velino">
      <div className="folio flex flex-col gap-14 py-16 lg:py-20">
        <p className="max-w-[24ch] font-display text-[clamp(26px,3vw,40px)] leading-[1.2] italic">
          Aqui termina esta página, escrita em tinta vermelha e código, no ano de 2026.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-white/20 pt-6 text-[15px]">
          <span className="flex items-center gap-2 font-display text-xl">
            <Simbolo className="h-6 w-auto" />
            <span>Rubrika<span className="font-mono text-[13px]">.AI</span></span>
          </span>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <Link href="/#lista" className="hover:underline">Lista de espera</Link>
            <Link href="/beneficios" className="hover:underline">Benefícios</Link>
            <Link href="/privacidade" className="hover:underline">Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
