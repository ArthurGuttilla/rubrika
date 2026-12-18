import type { Metadata } from "next";
import Link from "next/link";
import { Tinta } from "@/components/Tinta";

export const metadata: Metadata = { title: "Perks & Benefícios", robots: { index: false } };

export default function Beneficios() {
  return (
    <section className="grid bg-pergaminho min-h-[86svh] content-center pt-36 pb-24">
      <div className="folio">
        <h1 className="h1 max-w-[16ch]">Tudo o que a educação <Tinta tipo="circulo" grosso={8}>te dá de graça.</Tinta> Num lugar só.</h1>
        <p className="corpo-l mt-7 max-w-[50ch]">A vitrine está em preparação: cada programa será conferido na fonte oficial antes de ser publicado aqui.</p>
        <Link href="/#lista" className="btn btn-p mt-10">Entrar na lista de espera</Link>
      </div>
    </section>
  );
}
