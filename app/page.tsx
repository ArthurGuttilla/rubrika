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
      <div data-secao="abertura"><Hero /></div>
      <div data-secao="mundo_mudou"><MundoMudou /></div>
      <div data-secao="ate_agora"><AteAgora /></div>
      <div data-secao="formatos"><Formatos /></div>
      <div data-secao="aula_ao_vivo"><AulaAoVivo /></div>
      <div data-secao="depois_do_sinal"><DepoisDoSinal /></div>
      <div data-secao="para_quem"><ParaQuem /></div>
      <div data-secao="principios"><Confianca /></div>
      <div data-secao="beneficios"><ChamadaBeneficios /></div>
      <div data-secao="lista_de_espera"><ListaDeEspera /></div>
    </>
  );
}
