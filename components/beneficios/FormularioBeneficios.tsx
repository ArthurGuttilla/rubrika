"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AsYouType, type CountryCode } from "libphonenumber-js/mobile";
import { useState } from "react";
import { leadBeneficiosSchema, PAISES, sugestaoEmail, type LeadBeneficios, type LeadBeneficiosEntrada } from "@/lib/lead";

const FOCO = "outline-none focus:border-rubrika-700 focus:ring-3 focus:ring-rubrika-300";
const entrada = (erro: boolean) => `h-[52px] w-full min-w-0 rounded-md bg-velino px-4 text-base transition-[border-color,box-shadow] ${FOCO} ${erro ? "treme border-2 border-rubrika-700" : "border border-pergaminho-escuro"}`;
const Erro = ({ id, children }: { id: string; children?: string }) => (
  <p id={`${id}-erro`} aria-live="polite" className="text-[14px] leading-snug text-rubrika-700">{children && <span className="block pt-1.5">⚠ {children}</span>}</p>
);

export function FormularioBeneficios({ aoLiberar }: { aoLiberar: (teste: boolean) => void }) {
  const [geral, setGeral] = useState("");
  const { register, handleSubmit, watch, setValue, setError, trigger, formState: { errors, touchedFields, isSubmitting } } = useForm<LeadBeneficiosEntrada, unknown, LeadBeneficios>({
    resolver: zodResolver(leadBeneficiosSchema),
    mode: "onBlur",
    reValidateMode: "onBlur",
    defaultValues: { nome: "", email: "", pais: "BR", telefone: "", site: "" },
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
      if (j.ok) aoLiberar(Boolean(j.teste));
      else if (j.campo) setError(j.campo, { message: j.mensagem }, { shouldFocus: true });
      else setGeral(j.mensagem ?? "Algo deu errado. Tente de novo.");
    } catch {
      setGeral("Sem conexão com o servidor. Confira sua internet e tente de novo.");
    }
  });

  return (
    <form onSubmit={enviar} noValidate className="relative flex flex-col gap-4">
      <div>
        <label htmlFor="b-nome" className="mb-1.5 block text-[14px] font-medium">Nome completo</label>
        <input {...register("nome")} {...aria("nome")} autoComplete="name" className={entrada(!!errors.nome)} />
        <Erro id="b-nome">{errors.nome?.message}</Erro>
      </div>
      <div>
        <label htmlFor="b-email" className="mb-1.5 block text-[14px] font-medium">E-mail</label>
        <input {...register("email")} {...aria("email")} type="email" autoComplete="email" className={entrada(!!errors.email)} />
        <Erro id="b-email">{errors.email?.message}</Erro>
        {sugestao && (
          <p className="pt-1.5 text-[14px] text-sepia">Você quis dizer{" "}
            <button type="button" className="font-medium text-rubrika-700 underline" onClick={() => setValue("email", sugestao.email, { shouldValidate: true, shouldTouch: true })}>@{sugestao.dominio}</button>?
          </p>
        )}
      </div>
      <div>
        <label htmlFor="b-telefone" className="mb-1.5 block text-[14px] font-medium">Celular</label>
        <div className="flex gap-2">
          <select {...register("pais", { onChange: () => { if (v.telefone) void trigger("telefone"); } })} aria-label="País do telefone" className={`h-[52px] shrink-0 rounded-md border border-pergaminho-escuro bg-velino px-3 ${FOCO}`}>
            {PAISES.map(([c, , d, n]) => <option key={c} value={c} aria-label={`${n} ${d}`}>{c} {d}</option>)}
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
      <button type="submit" disabled={isSubmitting} className="btn btn-p mt-1 w-full">{isSubmitting ? "Liberando…" : "Ver todos os benefícios"}</button>
      <p className="text-[13px] leading-snug text-sepia">
        Ao continuar, você concorda com a <a href="/privacidade" target="_blank" className="text-rubrika-700 underline">Política de Privacidade</a>. Usamos seu contato para falar sobre a Rubrika.
      </p>
      <p role="alert" className="text-[14px] text-rubrika-700 empty:hidden">{geral && `⚠ ${geral}`}</p>
    </form>
  );
}
