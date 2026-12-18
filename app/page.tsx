import { AteAgora } from "@/components/secoes/AteAgora";
import { AulaAoVivo } from "@/components/secoes/AulaAoVivo";
import { ChamadaBeneficios, Confianca, DepoisDoSinal } from "@/components/secoes/Estaticas";
import { Formatos } from "@/components/secoes/Formatos";
import { Hero } from "@/components/secoes/Hero";
import { ListaDeEspera } from "@/components/secoes/ListaDeEspera";
import { ParaQuem } from "@/components/secoes/ParaQuem";
import { MundoMudou } from "@/components/secoes/MundoMudou";

export default function Pagina() {
  return (
    <>
      <Hero />
      <MundoMudou />
      <AteAgora />
      <Formatos />
      <AulaAoVivo />
      <DepoisDoSinal />
      <ParaQuem />
      <Confianca />
      <ChamadaBeneficios />
      <ListaDeEspera />
    </>
  );
}
