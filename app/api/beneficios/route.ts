import { leadBeneficiosSchema, telefoneE164, VERSAO_POLITICA } from "@/lib/lead";
import { salvarLead } from "@/lib/salvarLead";
import { confereEmail, erro, excedeu, ipDe, lerCorpo } from "@/lib/servidorLead";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = ipDe(req);
  if (excedeu(ip)) return erro(429, "Muitas tentativas. Espere alguns minutos e tente de novo.");

  const corpo = await lerCorpo(req);
  if (!corpo) return erro(400, "Não foi possível ler os dados enviados.");
  const r = leadBeneficiosSchema.safeParse(corpo);
  if (!r.success) {
    const i = r.error.issues[0];
    return erro(422, i.message, i.path.length ? String(i.path[0]) : undefined);
  }
  const { site, pais, telefone, nome, email } = r.data;
  if (site) return erro(400, "Não foi possível enviar. Recarregue a página e tente de novo.");
  const ruim = await confereEmail(email);
  if (ruim) return ruim;

  const salvo = await salvarLead({
    nome,
    email,
    telefone_e164: telefoneE164(telefone, pais)!,
    consentimento_privacidade: { data: new Date().toISOString(), versao: VERSAO_POLITICA, ip, forma: "aviso" },
    consentimento_marketing: null,
    origem: "/beneficios",
    status: "pendente",
  });
  if (salvo) return Response.json({ ok: true });
  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, teste: true });
  return erro(503, "A vitrine completa ainda não está aberta. Volte em breve.");
}
