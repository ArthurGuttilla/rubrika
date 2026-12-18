import Link from "next/link";

export function Colofao() {
  return (
    <footer className="noite overflow-clip">
      <div className="folio pt-24 lg:pt-32">
        <p className="h3 max-w-[30ch]">Aqui termina esta página, escrita em tinta vermelha e código, no ano de 2026.</p>
        <div className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-5 border-t border-white/15 pt-6 text-[15px]">
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <Link href="/#lista" className="hover:underline">Lista de espera</Link>
            <Link href="/beneficios" className="hover:underline">Benefícios</Link>
            <Link href="/privacidade" className="hover:underline">Privacidade</Link>
          </div>
          <p className="max-w-[62ch] text-[13px] text-white/60">Imagens: Laurentius de Voltolina; Jan Steen, National Gallery of Ireland; Frances B. Johnston, Library of Congress; U.S. National Archives; Unsplash.</p>
        </div>
        <p aria-hidden className="mt-10 -mb-[0.24em] text-center font-logo text-[clamp(90px,25vw,430px)] leading-none tracking-[-0.05em] text-rubrika-500">Rubrika</p>
      </div>
    </footer>
  );
}
