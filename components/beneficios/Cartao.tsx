import posthog from "posthog-js";
import { localiza, SITUACOES, type Beneficio } from "@/lib/beneficios";
import { useIdioma } from "../Idioma";

export function Logo({ b, tamanho = 48 }: { b: Beneficio; tamanho?: number }) {
  const caixa = { width: tamanho, height: tamanho };
  if (!b.logo)
    return (
      <span aria-hidden className="grid shrink-0 place-items-center rounded-[14px] font-medium text-white" style={{ ...caixa, background: b.cor, fontSize: tamanho * 0.46 }}>
        {b.empresa[0]}
      </span>
    );
  const url = `url(/logos/${b.logo}.svg)`;
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-[14px] border border-pergaminho-escuro bg-white" style={caixa}>
      <span style={{ width: tamanho * 0.54, height: tamanho * 0.54, background: b.cor, WebkitMask: `${url} center / contain no-repeat`, mask: `${url} center / contain no-repeat` }} />
    </span>
  );
}

const TOM: Record<Beneficio["situacao"], string> = {
  ativa: "bg-malaquita/15 text-[#2f4a32]",
  encerrada: "bg-tinta/10 text-sepia",
  instituicao: "bg-lazuli/12 text-lazuli",
  verificar: "bg-ouro/20 text-[#6b4e1c]",
};

export function Cartao({ b: original, grande }: { b: Beneficio; grande?: boolean }) {
  const { l, t } = useIdioma();
  const b = localiza(original, l);
  return (
    <article className={`flex h-full flex-col rounded-xl bg-white p-6 shadow-1 transition-shadow hover:shadow-2 ${grande ? "lg:p-8" : ""} ${b.situacao === "encerrada" ? "opacity-75" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <Logo b={b} tamanho={grande ? 56 : 48} />
        <span className={`rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap ${TOM[b.situacao]}`}>{SITUACOES[l][b.situacao]}</span>
      </div>
      <p className="mt-5 text-[14px] text-sepia">{b.empresa}</p>
      <h3 className={`mt-1 leading-tight font-medium tracking-tight ${grande ? "text-[clamp(24px,2.2vw,32px)]" : "text-[21px]"}`}>{b.programa}</h3>
      <p className={`mt-3 text-tinta/85 ${grande ? "text-[17px]" : "text-[15px]"} leading-snug`}>{b.descricao}</p>
      {b.nota && <p className="mt-3 text-[14px] leading-snug text-sepia">{b.nota}</p>}
      <dl className="mt-auto grid gap-1 border-t border-pergaminho-escuro pt-4 text-[14px] [&_dt]:shrink-0 [&_dt]:text-sepia max-lg:mt-6 lg:mt-6">
        <div className="flex gap-2"><dt>{t("Para", "For")}</dt><dd>{b.publico}</dd></div>
        <div className="flex gap-2"><dt>{t("No Brasil", "In Brazil")}</dt><dd>{b.brasil}</dd></div>
      </dl>
      {b.link && (
        <a href={b.link} target="_blank" rel="noopener noreferrer" onClick={() => posthog.capture("benefit_official_page_clicked", { benefit_id: b.id, company: b.empresa, status: b.situacao })} className="mt-4 inline-flex w-fit items-center gap-1 text-[14px] font-medium text-rubrika-700 hover:underline">
          {t("Página oficial", "Official page")} <span aria-hidden>↗</span><span className="sr-only">{t("(abre em nova aba)", "(opens in a new tab)")}</span>
        </a>
      )}
    </article>
  );
}

/** Versão sem conteúdo, para o trecho borrado: o texto real só chega a quem deixa o contato. */
export function CartaoFechado({ b: original }: { b: Beneficio }) {
  const { l } = useIdioma();
  const b = localiza(original, l);
  return (
    <div className="flex h-full flex-col rounded-xl bg-white p-6 shadow-1">
      <Logo b={b} />
      <p className="mt-5 text-[14px] text-sepia">{b.empresa}</p>
      <span className="mt-3 h-5 w-4/5 rounded bg-tinta/80" />
      <span className="mt-4 h-3 w-full rounded bg-pergaminho-escuro" />
      <span className="mt-2 h-3 w-11/12 rounded bg-pergaminho-escuro" />
      <span className="mt-2 h-3 w-2/3 rounded bg-pergaminho-escuro" />
      <span className="mt-8 h-3 w-1/2 rounded bg-pergaminho-escuro" />
    </div>
  );
}
