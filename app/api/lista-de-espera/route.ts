import { leadSchema, telefoneE164, VERSAO_POLITICA } from "@/lib/lead";
import { salvarLead } from "@/lib/salvarLead";
import { confereEmail, erro, excedeu, ipDe, lerCorpo } from "@/lib/servidorLead";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = ipDe(req);
  if (excedeu(ip)) return erro(429, "Muitas tentativas. Espere alguns minutos e tente de novo.");

  const corpo = await lerCorpo(req);
  if (!corpo) return erro(400, "Não foi possível ler os dados enviados.");
  const r = leadSchema.safeParse(corpo);
  if (!r.success) {
    const i = r.error.issues[0];
    return erro(422, i.message, i.path.length ? String(i.path[0]) : undefined);
  }
  const { site, pais, telefone, privacidade: _aceita, novidades, ...d } = r.data;
  if (site) return erro(400, "Não foi possível enviar. Recarregue a página e tente de novo.");
  const ruim = await confereEmail(d.email);
  if (ruim) return ruim;

  const agora = new Date().toISOString();
  const salvo = await salvarLead({
    ...d,
    telefone_e164: telefoneE164(telefone, pais)!,
    consentimento_privacidade: { data: agora, versao: VERSAO_POLITICA, ip, forma: "caixa" },
    consentimento_marketing: novidades ? agora : null,
    origem: "/",
    status: "pendente",
  });
  if (salvo) return Response.json({ ok: true });
  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, teste: true });
  return erro(503, "A lista de espera ainda não está aberta. Volte em breve.");
}
