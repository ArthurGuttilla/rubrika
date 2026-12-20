import { getCloudflareContext } from "@opennextjs/cloudflare";
import { novoCodigo } from "./codigo";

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
  /** Rótulo da lista no banco, usado pelas visões do D1. Não muda com o endereço da página (hoje /perks). */
  origem: "/" | "/beneficios";
  status: "pendente";
  /** Código de quem convidou. Só é guardado se existir. */
  convite?: string;
};

/**
 * Grava o cadastro no D1 (binding DB, ver wrangler.jsonc) e devolve o código de convite.
 * Quem já está na mesma lista, pelo e-mail ou pelo telefone, não é gravado de novo. O código antigo
 * só volta para quem informa o mesmo e-mail e o mesmo telefone; nos outros casos a resposta é um "ok" sem código.
 */
export async function salvarLead(r: LeadRegistro): Promise<{ codigo?: string } | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const email = r.email.toLowerCase();
    const codigo = r.origem === "/" ? novoCodigo() : null;
    const { meta } = await env.DB.prepare(
      `INSERT OR IGNORE INTO leads (origem, nome, email, telefone_e164, perfil, nivel, instituicao, responsavel, consentimento_privacidade, consentimento_marketing, status, codigo, indicado_por)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT codigo FROM leads WHERE codigo = ?))`,
    )
      .bind(r.origem, r.nome, email, r.telefone_e164, r.perfil ?? null, r.nivel ?? null, r.instituicao ?? null, r.responsavel == null ? null : Number(r.responsavel), JSON.stringify(r.consentimento_privacidade), r.consentimento_marketing, r.status, codigo, r.convite ?? null)
      .run();
    if (!codigo) return {};
    if (meta.changes) return { codigo };
    const antigo = await env.DB.prepare("SELECT codigo FROM leads WHERE origem = ? AND email = ? AND telefone_e164 = ?").bind(r.origem, email, r.telefone_e164).first<{ codigo: string | null }>();
    return { codigo: antigo?.codigo ?? undefined };
  } catch (e) {
    console.error("salvarLead", e);
    return null;
  }
}
