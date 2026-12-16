import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Perks & Benefícios", robots: { index: false } };

export default function Beneficios() {
  return (
    <section className="pergaminho grid min-h-[86svh] content-center pt-36 pb-24">
      <div className="folio">
        <p className="eyebrow mb-5">¶ Perks & Benefícios</p>
        <h1 className="h1 max-w-[16ch]">Tudo o que a educação <em className="text-rubrika-700">te dá de graça.</em> Num lugar só.</h1>
        <p className="corpo-l mt-7 max-w-[50ch]">A vitrine está em preparação: cada programa será conferido na fonte oficial antes de ser publicado aqui.</p>
        <Link href="/#lista" className="btn btn-p mt-10">Entrar na lista de espera</Link>
      </div>
    </section>
  );
}
