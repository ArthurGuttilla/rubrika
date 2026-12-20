import { tr } from "@/lib/idioma";
import { idioma } from "@/lib/idiomaServidor";
import { criaLeadBeneficiosSchema, telefoneE164, VERSAO_POLITICA } from "@/lib/lead";
import { logPosthog } from "@/lib/posthogLogs";
import { salvarLead } from "@/lib/salvarLead";
import { confereEmail, erro, excedeu, ipDe, lerCorpo } from "@/lib/servidorLead";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const l = await idioma();
  const ip = ipDe(req);
  if (excedeu(ip)) return erro(429, tr(l, "Muitas tentativas. Espere alguns minutos e tente de novo.", "Too many attempts. Wait a few minutes and try again."));

  const corpo = await lerCorpo(req);
  if (!corpo) return erro(400, tr(l, "Não foi possível ler os dados enviados.", "We couldn't read the data sent."));
  const r = criaLeadBeneficiosSchema(l).safeParse(corpo);
  if (!r.success) {
    const i = r.error.issues[0];
    return erro(422, i.message, i.path.length ? String(i.path[0]) : undefined);
  }
  const { site, pais, telefone, nome, email } = r.data;
  if (site) return erro(400, tr(l, "Não foi possível enviar. Recarregue a página e tente de novo.", "We couldn't send this. Reload the page and try again."));
  const ruim = await confereEmail(email, l);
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
  if (salvo) {
    logPosthog("info", "benefits lead saved", { endpoint: "/api/beneficios" });
    return Response.json({ ok: true });
  }
  logPosthog("warn", "benefits lead not saved: storage unavailable", { endpoint: "/api/beneficios" });
  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, teste: true });
  return erro(503, tr(l, "A vitrine completa ainda não está aberta. Volte em breve.", "The full list isn't open yet. Please come back soon."));
}
