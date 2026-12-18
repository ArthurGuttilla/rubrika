export type LeadRegistro = {
  nome: string;
  email: string;
  telefone_e164: string;
  perfil?: string;
  nivel?: string;
  instituicao?: string;
  responsavel?: boolean;
  /** Na lista de espera é o aceite marcado; nos benefícios, o aviso exibido junto do botão. */
  consentimento_privacidade: { data: string; versao: string; ip: string; forma: "caixa" | "aviso" };
  consentimento_marketing: string | null;
  origem: "/" | "/beneficios";
  status: "pendente";
};

/**
 * Ponto único de persistência. Ainda não há banco escolhido: enquanto devolver false,
 * as rotas recusam cadastros em produção e, em desenvolvimento, avisam que nada foi salvo.
 * Para ligar (ex.: Supabase): deduplicar por email e telefone_e164, gravar e devolver true.
 */
export async function salvarLead(registro: LeadRegistro): Promise<boolean> {
  void registro;
  return false;
}
