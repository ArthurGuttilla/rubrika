import { z } from "zod";
import parsePhone, { type CountryCode } from "libphonenumber-js/mobile";

export const VERSAO_POLITICA = "rascunho-2026-12";

export const PAISES = [
  ["BR", "🇧🇷", "+55", "Brasil"],
  ["PT", "🇵🇹", "+351", "Portugal"],
  ["AO", "🇦🇴", "+244", "Angola"],
  ["MZ", "🇲🇿", "+258", "Moçambique"],
  ["AR", "🇦🇷", "+54", "Argentina"],
  ["US", "🇺🇸", "+1", "Estados Unidos"],
] as const;

const NOMES_DE_TESTE = /^(teste?|asdf\w*|qwerty|aaa+|xxx+)(\s|$)/i;

export const telefoneE164 = (numero: string, pais: string) => {
  const t = parsePhone(numero, pais as CountryCode);
  return t?.isValid() ? t.number : null;
};

export const pedeResponsavel = (perfil?: string | null, nivel?: string) => perfil === "estudante" && (nivel === "fundamental" || nivel === "medio");

const nome = z
  .string()
  .transform((s) => s.trim().replace(/\s+/g, " "))
  .refine((v) => v.length >= 3 && v.length <= 80 && /^[\p{L}'’-]+(?: [\p{L}'’-]+)+$/u.test(v) && !NOMES_DE_TESTE.test(v), "Conta pra gente seu nome e sobrenome.");
const email = z.string().trim().toLowerCase().max(254).pipe(z.email("Esse e-mail parece incompleto."));
const pais = z.enum(["BR", "PT", "AO", "MZ", "AR", "US"]);

const erroTelefone = (telefone: string, p: string) =>
  p === "BR" && telefone.replace(/\D/g, "").length === 10 ? "Esse número não parece ser de celular." : p === "BR" ? "Confira o DDD e o número, com o 9 na frente." : "Confira o número do celular.";
const temTelefone = { when: ({ value }: { value: unknown }) => typeof value === "object" && value !== null && typeof (value as Record<string, unknown>).telefone === "string" };

/** O mesmo esquema valida no navegador e no servidor. */
export const leadSchema = z
  .object({
    nome,
    email,
    pais,
    telefone: z.string().max(30),
    perfil: z.enum(["estudante", "professor", "gestor", "outro"], { error: "Escolha o perfil que mais combina com você." }),
    nivel: z.enum(["", "fundamental", "medio", "superior", "pos"]),
    instituicao: z.string().trim().max(120, "Use até 120 caracteres."),
    responsavel: z.boolean(),
    privacidade: z.boolean().refine(Boolean, "Para entrar na lista, é preciso aceitar a Política de Privacidade."),
    novidades: z.boolean(),
    site: z.string(), // campo-armadilha: pessoas não veem
  })
  .check(
    z.superRefine((d, ctx) => {
      if (!telefoneE164(d.telefone, d.pais)) ctx.addIssue({ code: "custom", path: ["telefone"], message: erroTelefone(d.telefone, d.pais) });
      if (pedeResponsavel(d.perfil, d.nivel) && !d.responsavel)
        ctx.addIssue({ code: "custom", path: ["responsavel"], message: "Precisamos da autorização do seu responsável." });
    }, temTelefone),
  );

export type LeadEntrada = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** Formulário curto da página de benefícios: só nome, e-mail e celular. */
export const leadBeneficiosSchema = z
  .object({ nome, email, pais, telefone: z.string().max(30), site: z.string() })
  .check(z.superRefine((d, ctx) => {
    if (!telefoneE164(d.telefone, d.pais)) ctx.addIssue({ code: "custom", path: ["telefone"], message: erroTelefone(d.telefone, d.pais) });
  }, temTelefone));

export type LeadBeneficiosEntrada = z.input<typeof leadBeneficiosSchema>;
export type LeadBeneficios = z.output<typeof leadBeneficiosSchema>;

const DOMINIOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.com.br": "gmail.com", "gnail.com": "gmail.com", "gamil.com": "gmail.com", "gmail.con": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "outlook.con": "outlook.com", "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com", "iclod.com": "icloud.com",
};
export const sugestaoEmail = (email: string) => {
  const [u, d] = email.trim().toLowerCase().split("@");
  return d && DOMINIOS[d] ? { email: `${u}@${DOMINIOS[d]}`, dominio: DOMINIOS[d] } : null;
};
