"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AsYouType, type CountryCode } from "libphonenumber-js/mobile";
import { criaLeadSchema, PAISES, pedeResponsavel, sugestaoEmail, type Lead, type LeadEntrada } from "@/lib/lead";
import { esqueceMeuConvite, guardaMeuConvite, meuConvite, quemConvidou } from "@/lib/convidar";
import { mede } from "@/lib/medicao";
import { Convite } from "./Convite";
import { useIdioma } from "./Idioma";
import { Lacre } from "./Marca";
import { Esperando } from "./Sinais";

const PERFIS = {
  pt: [["estudante", "Estudante"], ["professor", "Professor(a)"], ["gestor", "Gestor(a)"], ["outro", "Outro"]],
  en: [["estudante", "Student"], ["professor", "Teacher"], ["gestor", "School leader"], ["outro", "Other"]],
} as const;
const FOCO = "outline-none focus:border-rubrika-700 focus:ring-3 focus:ring-rubrika-300";

const entrada = (erro = false, ok = false) =>
  `h-[52px] w-full min-w-0 rounded-md bg-velino px-4 text-base transition-[border-color,box-shadow] ${FOCO} ${erro ? "treme border-2 border-rubrika-700" : ok ? "border border-malaquita pr-11" : "border border-pergaminho-escuro"}`;

const Erro = ({ id, children }: { id: string; children?: string }) => (
  <p id={`${id}-erro`} aria-live="polite" className="text-[14px] leading-snug text-rubrika-700">{children && <span className="block pt-1.5">⚠ {children}</span>}</p>
);

function Campo({ id, rotulo, opcional, erro, ok, children, abaixo }: { id: string; rotulo: string; opcional?: boolean; erro?: string; ok?: boolean; children: ReactNode; abaixo?: ReactNode }) {
  const { t } = useIdioma();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium">{rotulo}{opcional && <span className="font-normal text-sepia"> {t("(opcional)", "(optional)")}</span>}</label>
      <div className="relative">
        {children}
        {ok && <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-4 right-4 size-5 text-malaquita" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 13l4 4L19 7" /></svg>}
      </div>
      <Erro id={id}>{erro}</Erro>
      {abaixo}
    </div>
  );
}

export function FormularioLead({ aoEnviar, perfil }: { aoEnviar?: () => void; /** Já vem marcado nas páginas de cada público. */ perfil?: Lead["perfil"] }) {
  const [fim, setFim] = useState<null | { nome?: string; teste?: boolean; codigo?: string; inicial?: { posicao: number; convidados: number } }>(null);
  const comecou = useRef(false);
  // quem já se cadastrou neste navegador volta direto para o lugar na fila
  useEffect(() => { const c = meuConvite(); if (c) setFim({ codigo: c }); }, []);
  const sumiu = useCallback(() => { esqueceMeuConvite(); setFim(null); }, []);
  const [geral, setGeral] = useState("");
  const { l, t } = useIdioma();
  const esquema = useMemo(() => criaLeadSchema(l), [l]);
  const { register, handleSubmit, watch, setValue, setError, trigger, formState: { errors, touchedFields, isSubmitting } } = useForm<LeadEntrada, unknown, Lead>({
    resolver: zodResolver(esquema),
    mode: "onBlur",
    reValidateMode: "onBlur",
    defaultValues: { perfil, nome: "", email: "", pais: l === "en" ? "US" : "BR", telefone: "", nivel: "", instituicao: "", responsavel: false, privacidade: false, novidades: false, site: "" },
  });
  const v = watch();
  const sugestao = touchedFields.email ? sugestaoEmail(v.email) : null;
  const ok = (c: "nome" | "email" | "telefone") => Boolean(touchedFields[c] && !errors[c] && v[c]);
  const aria = (c: keyof LeadEntrada) => ({ id: c, "aria-invalid": Boolean(errors[c]), "aria-describedby": `${c}-erro` });
  const revalida = (c: keyof LeadEntrada) => ({ onChange: () => { if (errors[c]) void trigger(c); } });

  const enviar = handleSubmit(async (d) => {
    setGeral("");
    try {
      const res = await fetch("/api/lista-de-espera", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...d, convite: quemConvidou() }) });
      const j = (await res.json()) as { ok: boolean; teste?: boolean; codigo?: string; posicao?: number; convidados?: number; mensagem?: string; campo?: keyof LeadEntrada };
      if (j.ok) {
        if (j.codigo) guardaMeuConvite(j.codigo);
        mede("cadastro_enviado", { lista: "espera", perfil: d.perfil, por_convite: Boolean(quemConvidou()) });
        setFim({ nome: d.nome.split(" ")[0], teste: Boolean(j.teste), codigo: j.codigo, inicial: j.posicao ? { posicao: j.posicao, convidados: j.convidados ?? 0 } : undefined });
        aoEnviar?.();
      }
      else if (j.campo) setError(j.campo, { message: j.mensagem }, { shouldFocus: true });
      else setGeral(j.mensagem ?? t("Algo deu errado. Tente de novo.", "Something went wrong. Try again."));
    } catch {
      setGeral(t("Sem conexão com o servidor. Confira sua internet e tente de novo.", "Couldn't reach the server. Check your connection and try again."));
    }
  }, (erros) => Object.keys(erros).forEach((campo) => mede("formulario_erro", { lista: "espera", campo })));

  if (fim)
    return (
      <div role="status" className="grid min-h-[420px] bg-white place-content-center justify-items-center gap-5 rounded-xl p-6 text-center sm:p-10 shadow-3">
        <Lacre className="carimbo" tamanho={132} />
        <p className="h3">{fim.nome ? `${t("Pronto", "Done")}, ${fim.nome}.` : t("Você está na lista.", "You're on the list.")}</p>
        <p className="max-w-[36ch] text-sepia">
          {fim.teste ? t("Os dados passaram na validação, mas este é o modo de teste: nada foi salvo.", "Your details passed validation, but this is test mode: nothing was saved.") : t("Você está na lista de espera. Avisamos quando a Rubrika abrir.", "You're on the waitlist. We'll let you know when Rubrika opens.")}
        </p>
        {fim.codigo && <Convite codigo={fim.codigo} inicial={fim.inicial} aoSumir={sumiu} />}
        {fim.codigo && <button type="button" onClick={sumiu} className="text-[14px] text-sepia underline">{t("Cadastrar outra pessoa", "Sign up someone else")}</button>}
      </div>
    );

  const caixa = "mt-px size-5 shrink-0 rounded-[6px] accent-rubrika-700";
  const { onChange: aoTelefone, ...telefone } = register("telefone");

  return (
    <form onSubmit={enviar} onFocus={() => { if (!comecou.current) { comecou.current = true; mede("formulario_iniciado", { lista: "espera" }); } }} noValidate className="relative flex flex-col gap-5 rounded-xl bg-white p-5 shadow-3 sm:p-9">
      <Campo id="nome" rotulo={t("Nome completo", "Full name")} erro={errors.nome?.message} ok={ok("nome")}>
        <input {...register("nome")} {...aria("nome")} autoComplete="name" className={entrada(!!errors.nome, ok("nome"))} />
      </Campo>

      <Campo id="email" rotulo={t("E-mail", "Email")} erro={errors.email?.message} ok={ok("email") && !sugestao}
        abaixo={sugestao && (
          <p className="pt-1.5 text-[14px] text-sepia">{t("Você quis dizer", "Did you mean")}{" "}
            <button type="button" className="font-medium text-rubrika-700 underline" onClick={() => setValue("email", sugestao.email, { shouldValidate: true, shouldTouch: true })}>@{sugestao.dominio}</button>?
          </p>
        )}>
        <input {...register("email")} {...aria("email")} type="email" autoComplete="email" className={entrada(!!errors.email, ok("email") && !sugestao)} />
      </Campo>

      <Campo id="telefone" rotulo={t("Celular", "Mobile phone")} erro={errors.telefone?.message} ok={ok("telefone")}>
        <div className="flex gap-2">
          <select {...register("pais", { onChange: () => { if (v.telefone) void trigger("telefone"); } })} aria-label={t("País do telefone", "Phone country")} className={`h-[52px] shrink-0 rounded-md border border-pergaminho-escuro bg-white/70 px-3 ${FOCO}`}>
            {PAISES.map(([c, , d, pt, en]) => <option key={c} value={c} aria-label={`${t(pt, en)} ${d}`}>{c} {d}</option>)}
          </select>
          <input {...telefone} {...aria("telefone")} type="tel" autoComplete="tel-national" placeholder={v.pais === "BR" ? "(11) 91234-5678" : undefined}
            onChange={(e) => {
              if (e.target.value.length > v.telefone.length) e.target.value = new AsYouType(v.pais as CountryCode).input(e.target.value);
              return aoTelefone(e);
            }}
            className={`${entrada(!!errors.telefone, ok("telefone"))} placeholder:text-sepia/80`} />
        </div>
      </Campo>

      <fieldset>
        <legend className="mb-1.5 text-[14px] font-medium">{t("Você é", "You are a")}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PERFIS[l].map(([val, nome]) => (
            <label key={val} className="relative grid min-h-12 cursor-pointer place-items-center rounded-full border border-pergaminho-escuro bg-white/70 px-2 text-[15px] transition-colors hover:border-rubrika-500 has-checked:border-rubrika-700 has-checked:bg-rubrika-700 has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-rubrika-300">
              <input type="radio" value={val} {...register("perfil", revalida("perfil"))} aria-describedby="perfil-erro" className="sr-only" />{nome}
            </label>
          ))}
        </div>
        <Erro id="perfil">{errors.perfil?.message}</Erro>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id="nivel" rotulo={t("Nível de ensino", "Education level")} opcional>
          <select {...register("nivel")} id="nivel" className={entrada()}>
            <option value="">{t("Selecionar", "Select")}</option><option value="fundamental">{t("Fundamental", "Middle school")}</option><option value="medio">{t("Médio", "High school")}</option><option value="superior">{t("Superior", "College")}</option><option value="pos">{t("Pós", "Graduate")}</option>
          </select>
        </Campo>
        <Campo id="instituicao" rotulo={t("Escola / instituição", "School / institution")} opcional erro={errors.instituicao?.message}>
          <input {...register("instituicao")} {...aria("instituicao")} autoComplete="organization" maxLength={120} className={entrada(!!errors.instituicao)} />
        </Campo>
      </div>

      <div className="flex flex-col gap-3 text-[14px] leading-snug text-sepia">
        {pedeResponsavel(v.perfil, v.nivel) && (
          <div className="rounded-md bg-rubrika-100 p-4 text-tinta">
            <label className="flex gap-3"><input type="checkbox" {...register("responsavel", revalida("responsavel"))} aria-describedby="responsavel-erro" className={caixa} />{t("Se você é menor de idade: tenho 12 anos ou mais e autorização do meu responsável para fazer este cadastro.", "If you're under 18: I'm 12 or older and my parent or guardian allowed me to sign up.")}</label>
            <Erro id="responsavel">{errors.responsavel?.message}</Erro>
          </div>
        )}
        <div>
          <label className="flex gap-3"><input type="checkbox" {...register("privacidade", revalida("privacidade"))} aria-describedby="privacidade-erro" className={caixa} />
            <span>{t("Li e aceito a ", "I have read and accept the ")}<a href="/privacidade" target="_blank" className="text-rubrika-700 underline">{t("Política de Privacidade", "Privacy Policy")}</a>.</span></label>
          <Erro id="privacidade">{errors.privacidade?.message}</Erro>
        </div>
        <label className="flex gap-3"><input type="checkbox" {...register("novidades")} className={caixa} />{t("Quero receber novidades por e-mail e WhatsApp.", "Send me news by email and WhatsApp.")}</label>
      </div>

      <div aria-hidden className="absolute size-0 overflow-hidden"><input {...register("site")} tabIndex={-1} autoComplete="off" /></div>

      <button type="submit" disabled={isSubmitting} className="btn btn-p mt-1 w-full">{isSubmitting ? <>{t("Enviando", "Sending")} <Esperando /></> : t("Entrar na lista de espera", "Join the waitlist")}</button>
      <p role="alert" className="text-[14px] text-rubrika-700 empty:hidden">{geral && `⚠ ${geral}`}</p>
    </form>
  );
}
