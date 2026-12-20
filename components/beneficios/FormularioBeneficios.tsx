"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import posthog from "posthog-js";
import { AsYouType, type CountryCode } from "libphonenumber-js/mobile";
import { useMemo, useState } from "react";
import { useIdioma } from "../Idioma";
import { criaLeadBeneficiosSchema, PAISES, sugestaoEmail, type LeadBeneficios, type LeadBeneficiosEntrada } from "@/lib/lead";

const FOCO = "outline-none focus:border-rubrika-700 focus:ring-3 focus:ring-rubrika-300";
const entrada = (erro: boolean) => `h-[52px] w-full min-w-0 rounded-md bg-velino px-4 text-base transition-[border-color,box-shadow] ${FOCO} ${erro ? "treme border-2 border-rubrika-700" : "border border-pergaminho-escuro"}`;
const Erro = ({ id, children }: { id: string; children?: string }) => (
  <p id={`${id}-erro`} aria-live="polite" className="text-[14px] leading-snug text-rubrika-700">{children && <span className="block pt-1.5">⚠ {children}</span>}</p>
);

export function FormularioBeneficios({ aoLiberar }: { aoLiberar: (teste: boolean) => void }) {
  const [geral, setGeral] = useState("");
  const { l, t } = useIdioma();
  const esquema = useMemo(() => criaLeadBeneficiosSchema(l), [l]);
  const { register, handleSubmit, watch, setValue, setError, trigger, formState: { errors, touchedFields, isSubmitting } } = useForm<LeadBeneficiosEntrada, unknown, LeadBeneficios>({
    resolver: zodResolver(esquema),
    mode: "onBlur",
    reValidateMode: "onBlur",
    defaultValues: { nome: "", email: "", pais: l === "en" ? "US" : "BR", telefone: "", site: "" },
  });
  const v = watch();
  const sugestao = touchedFields.email ? sugestaoEmail(v.email) : null;
  const aria = (c: "nome" | "email" | "telefone") => ({ id: `b-${c}`, "aria-invalid": Boolean(errors[c]), "aria-describedby": `b-${c}-erro` });
  const { onChange: aoTelefone, ...telefone } = register("telefone");

  const enviar = handleSubmit(async (d) => {
    setGeral("");
    try {
      const res = await fetch("/api/beneficios", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      const j = (await res.json()) as { ok: boolean; teste?: boolean; mensagem?: string; campo?: "nome" | "email" | "telefone" };
      if (j.ok) {
        posthog.capture("benefits_unlocked", { country: d.pais, test_mode: Boolean(j.teste), language: l });
        aoLiberar(Boolean(j.teste));
      } else {
        posthog.capture("benefits_unlock_failed", { field: j.campo ?? null, language: l });
        if (j.campo) setError(j.campo, { message: j.mensagem }, { shouldFocus: true });
        else setGeral(j.mensagem ?? t("Algo deu errado. Tente de novo.", "Something went wrong. Try again."));
      }
    } catch {
      posthog.capture("benefits_unlock_failed", { field: null, network_error: true, language: l });
      setGeral(t("Sem conexão com o servidor. Confira sua internet e tente de novo.", "Couldn't reach the server. Check your connection and try again."));
    }
  });

  return (
    <form onSubmit={enviar} noValidate className="relative flex flex-col gap-4">
      <div>
        <label htmlFor="b-nome" className="mb-1.5 block text-[14px] font-medium">{t("Nome completo", "Full name")}</label>
        <input {...register("nome")} {...aria("nome")} autoComplete="name" className={entrada(!!errors.nome)} />
        <Erro id="b-nome">{errors.nome?.message}</Erro>
      </div>
      <div>
        <label htmlFor="b-email" className="mb-1.5 block text-[14px] font-medium">{t("E-mail", "Email")}</label>
        <input {...register("email")} {...aria("email")} type="email" autoComplete="email" className={entrada(!!errors.email)} />
        <Erro id="b-email">{errors.email?.message}</Erro>
        {sugestao && (
          <p className="pt-1.5 text-[14px] text-sepia">{t("Você quis dizer", "Did you mean")}{" "}
            <button type="button" className="font-medium text-rubrika-700 underline" onClick={() => setValue("email", sugestao.email, { shouldValidate: true, shouldTouch: true })}>@{sugestao.dominio}</button>?
          </p>
        )}
      </div>
      <div>
        <label htmlFor="b-telefone" className="mb-1.5 block text-[14px] font-medium">{t("Celular", "Mobile phone")}</label>
        <div className="flex gap-2">
          <select {...register("pais", { onChange: () => { if (v.telefone) void trigger("telefone"); } })} aria-label={t("País do telefone", "Phone country")} className={`h-[52px] shrink-0 rounded-md border border-pergaminho-escuro bg-velino px-3 ${FOCO}`}>
            {PAISES.map(([c, , d, pt, en]) => <option key={c} value={c} aria-label={`${t(pt, en)} ${d}`}>{c} {d}</option>)}
          </select>
          <input {...telefone} {...aria("telefone")} type="tel" autoComplete="tel-national" placeholder={v.pais === "BR" ? "(11) 91234-5678" : undefined}
            onChange={(e) => {
              if (e.target.value.length > v.telefone.length) e.target.value = new AsYouType(v.pais as CountryCode).input(e.target.value);
              return aoTelefone(e);
            }}
            className={`${entrada(!!errors.telefone)} placeholder:text-sepia/80`} />
        </div>
        <Erro id="b-telefone">{errors.telefone?.message}</Erro>
      </div>
      <div aria-hidden className="absolute size-0 overflow-hidden"><input {...register("site")} tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={isSubmitting} className="btn btn-p mt-1 w-full">{isSubmitting ? t("Liberando…", "Unlocking…") : t("Ver todos os benefícios", "See all perks")}</button>
      <p className="text-[13px] leading-snug text-sepia">
        {t("Ao continuar, você concorda com a ", "By continuing, you agree to the ")}<a href="/privacidade" target="_blank" className="text-rubrika-700 underline">{t("Política de Privacidade", "Privacy Policy")}</a>{t(". Usamos seu contato para falar sobre a Rubrika.", ". We'll use your contact details to tell you about Rubrika.")}
      </p>
      <p role="alert" className="text-[14px] text-rubrika-700 empty:hidden">{geral && `⚠ ${geral}`}</p>
    </form>
  );
}
