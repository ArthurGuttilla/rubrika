import { codigoValido } from "@/lib/codigo";
import { situacaoDoConvite } from "@/lib/convite";
import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";
import { criaLeadSchema, telefoneE164, VERSAO_POLITICA } from "@/lib/lead";
import { salvarLead } from "@/lib/salvarLead";
import { confereEmail, erro, excedeu, ipDe, lerCorpo } from "@/lib/servidorLead";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const l = await idioma();
  const ip = ipDe(req);
  if (excedeu(ip)) return erro(429, tr(l, "Muitas tentativas. Espere alguns minutos e tente de novo.", "Too many attempts. Wait a few minutes and try again."));

  const corpo = await lerCorpo(req);
  if (!corpo) return erro(400, tr(l, "Não foi possível ler os dados enviados.", "We couldn't read the data sent."));
  const r = criaLeadSchema(l).safeParse(corpo);
  if (!r.success) {
    const i = r.error.issues[0];
    return erro(422, i.message, i.path.length ? String(i.path[0]) : undefined);
  }
  const { site, pais, telefone, privacidade: _aceita, novidades, ...d } = r.data;
  if (site) return erro(400, tr(l, "Não foi possível enviar. Recarregue a página e tente de novo.", "We couldn't send this. Reload the page and try again."));
  const ruim = await confereEmail(d.email, l);
  if (ruim) return ruim;

  const agora = new Date().toISOString();
  const salvo = await salvarLead({
    ...d,
    telefone_e164: telefoneE164(telefone, pais)!,
    consentimento_privacidade: { data: agora, versao: VERSAO_POLITICA, ip, forma: "caixa" },
    consentimento_marketing: novidades ? agora : null,
    origem: "/",
    status: "pendente",
    convite: codigoValido(corpo.convite) ? corpo.convite : undefined,
  });
  if (salvo) {
    const situacao = salvo.codigo ? await situacaoDoConvite(salvo.codigo).catch(() => null) : null;
    return Response.json({ ok: true, codigo: salvo.codigo, ...situacao });
  }
  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, teste: true });
  return erro(503, tr(l, "A lista de espera ainda não está aberta. Volte em breve.", "The waitlist isn't open yet. Please come back soon."));
}
