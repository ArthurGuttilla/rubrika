import { getCloudflareContext } from "@opennextjs/cloudflare";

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
 * Grava o cadastro no D1 (binding DB, ver wrangler.jsonc).
 * Quem já está na mesma lista, pelo e-mail ou pelo telefone, não é gravado de novo,
 * mas a resposta é a mesma, para não revelar quem já se cadastrou.
 */
export async function salvarLead(r: LeadRegistro): Promise<boolean> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    await env.DB.prepare(
      `INSERT OR IGNORE INTO leads (origem, nome, email, telefone_e164, perfil, nivel, instituicao, responsavel, consentimento_privacidade, consentimento_marketing, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(r.origem, r.nome, r.email.toLowerCase(), r.telefone_e164, r.perfil ?? null, r.nivel ?? null, r.instituicao ?? null, r.responsavel == null ? null : Number(r.responsavel), JSON.stringify(r.consentimento_privacidade), r.consentimento_marketing, r.status)
      .run();
    return true;
  } catch (e) {
    console.error("salvarLead", e);
    return false;
  }
}
