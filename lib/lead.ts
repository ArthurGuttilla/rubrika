import { z } from "zod";
import parsePhone, { type CountryCode } from "libphonenumber-js/mobile";
import { tr, type Idioma } from "./idioma";

export const VERSAO_POLITICA = "rascunho-2026-12";

/** [código, bandeira, DDI, nome em português, nome em inglês] */
export const PAISES = [
  ["BR", "🇧🇷", "+55", "Brasil", "Brazil"],
  ["PT", "🇵🇹", "+351", "Portugal", "Portugal"],
  ["AO", "🇦🇴", "+244", "Angola", "Angola"],
  ["MZ", "🇲🇿", "+258", "Moçambique", "Mozambique"],
  ["AR", "🇦🇷", "+54", "Argentina", "Argentina"],
  ["US", "🇺🇸", "+1", "Estados Unidos", "United States"],
] as const;

const NOMES_DE_TESTE = /^(teste?|asdf\w*|qwerty|aaa+|xxx+)(\s|$)/i;

export const telefoneE164 = (numero: string, pais: string) => {
  const t = parsePhone(numero, pais as CountryCode);
  return t?.isValid() ? t.number : null;
};

export const pedeResponsavel = (perfil?: string | null, nivel?: string) => perfil === "estudante" && (nivel === "fundamental" || nivel === "medio");

const base = (l: Idioma) => ({
  nome: z
    .string()
    .transform((s) => s.trim().replace(/\s+/g, " "))
    .refine((v) => v.length >= 3 && v.length <= 80 && /^[\p{L}'’-]+(?: [\p{L}'’-]+)+$/u.test(v) && !NOMES_DE_TESTE.test(v), tr(l, "Conta pra gente seu nome e sobrenome.", "Tell us your first and last name.")),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email(tr(l, "Esse e-mail parece incompleto.", "That email looks incomplete."))),
  pais: z.enum(["BR", "PT", "AO", "MZ", "AR", "US"]),
  telefone: z.string().max(30),
  site: z.string(), // campo-armadilha: pessoas não veem
});

const erroTelefone = (l: Idioma, telefone: string, p: string) =>
  p === "BR" && telefone.replace(/\D/g, "").length === 10 ? tr(l, "Esse número não parece ser de celular.", "That doesn't look like a mobile number.")
  : p === "BR" ? tr(l, "Confira o DDD e o número, com o 9 na frente.", "Check the area code and number, with the 9 in front.")
  : tr(l, "Confira o número do celular.", "Check the mobile number.");
const temTelefone = { when: ({ value }: { value: unknown }) => typeof value === "object" && value !== null && typeof (value as Record<string, unknown>).telefone === "string" };

/** O mesmo esquema valida no navegador e no servidor, com as mensagens no idioma da pessoa. */
export const criaLeadSchema = (l: Idioma) =>
  z
    .object({
      ...base(l),
      perfil: z.enum(["estudante", "professor", "gestor", "outro"], { error: tr(l, "Escolha o perfil que mais combina com você.", "Pick the profile that fits you best.") }),
      nivel: z.enum(["", "fundamental", "medio", "superior", "pos"]),
      instituicao: z.string().trim().max(120, tr(l, "Use até 120 caracteres.", "Use up to 120 characters.")),
      responsavel: z.boolean(),
      privacidade: z.boolean().refine(Boolean, tr(l, "Para entrar na lista, é preciso aceitar a Política de Privacidade.", "To join the list, please accept the Privacy Policy.")),
      novidades: z.boolean(),
    })
    .check(
      z.superRefine((d, ctx) => {
        if (!telefoneE164(d.telefone, d.pais)) ctx.addIssue({ code: "custom", path: ["telefone"], message: erroTelefone(l, d.telefone, d.pais) });
        if (pedeResponsavel(d.perfil, d.nivel) && !d.responsavel)
          ctx.addIssue({ code: "custom", path: ["responsavel"], message: tr(l, "Precisamos da autorização do seu responsável.", "We need your parent or guardian's permission.") });
      }, temTelefone),
    );

export type LeadEntrada = z.input<ReturnType<typeof criaLeadSchema>>;
export type Lead = z.output<ReturnType<typeof criaLeadSchema>>;

/** Formulário curto da página de benefícios: só nome, e-mail e celular. */
export const criaLeadBeneficiosSchema = (l: Idioma) =>
  z.object(base(l)).check(z.superRefine((d, ctx) => {
    if (!telefoneE164(d.telefone, d.pais)) ctx.addIssue({ code: "custom", path: ["telefone"], message: erroTelefone(l, d.telefone, d.pais) });
  }, temTelefone));

export type LeadBeneficiosEntrada = z.input<ReturnType<typeof criaLeadBeneficiosSchema>>;
export type LeadBeneficios = z.output<ReturnType<typeof criaLeadBeneficiosSchema>>;

const DOMINIOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.com.br": "gmail.com", "gnail.com": "gmail.com", "gamil.com": "gmail.com", "gmail.con": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "outlook.con": "outlook.com", "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com", "iclod.com": "icloud.com",
};
export const sugestaoEmail = (email: string) => {
  const [u, d] = email.trim().toLowerCase().split("@");
  return d && DOMINIOS[d] ? { email: `${u}@${DOMINIOS[d]}`, dominio: DOMINIOS[d] } : null;
};
