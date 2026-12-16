import type { Lead } from "./lead";

export type LeadRegistro = Omit<Lead, "site" | "pais" | "telefone" | "privacidade" | "novidades"> & {
  telefone_e164: string;
  consentimento_privacidade: { data: string; versao: string; ip: string };
  consentimento_marketing: string | null;
  origem: string;
  status: "pendente";
};

/**
 * Ponto único de persistência. Ainda não há banco escolhido: enquanto devolver false,
 * a rota recusa cadastros em produção e, em desenvolvimento, avisa que nada foi salvo.
 * Para ligar (ex.: Supabase): deduplicar por email e telefone_e164, gravar e devolver true.
 */
export async function salvarLead(registro: LeadRegistro): Promise<boolean> {
  void registro;
  return false;
}
