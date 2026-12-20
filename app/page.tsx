import { AteAgora } from "@/components/secoes/AteAgora";
import { AulaAoVivo } from "@/components/secoes/AulaAoVivo";
import { Formatos } from "@/components/secoes/Formatos";
import { Hero } from "@/components/secoes/Hero";
import { ListaDeEspera } from "@/components/secoes/ListaDeEspera";
import { ParaQuem } from "@/components/secoes/ParaQuem";
import { MundoMudou } from "@/components/secoes/MundoMudou";

export default function Pagina() {
  return (
    <>
      <div data-secao="abertura"><Hero /></div>
      <div data-secao="mundo_mudou"><MundoMudou /></div>
      <div data-secao="ate_agora"><AteAgora /></div>
      <div data-secao="formatos"><Formatos /></div>
      <div data-secao="aula_ao_vivo"><AulaAoVivo /></div>
      <div data-secao="para_quem"><ParaQuem /></div>
      <div data-secao="lista_de_espera"><ListaDeEspera /></div>
    </>
  );
}
