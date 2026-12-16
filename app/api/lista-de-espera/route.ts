import { resolveMx } from "node:dns/promises";
import { leadSchema, telefoneE164, VERSAO_POLITICA } from "@/lib/lead";
import { salvarLead } from "@/lib/salvarLead";

export const runtime = "nodejs";

const DESCARTAVEIS = new Set(["mailinator.com", "10minutemail.com", "guerrillamail.com", "tempmail.com", "temp-mail.org", "yopmail.com", "trashmail.com", "sharklasers.com"]);

// Limite por instância; em produção com várias instâncias, trocar por um armazenamento compartilhado.
const JANELA = 10 * 60_000;
const tentativas = new Map<string, number[]>();
function excedeu(chave: string) {
  const agora = Date.now();
  if (tentativas.size > 5000) tentativas.clear();
  const t = (tentativas.get(chave) ?? []).filter((x) => agora - x < JANELA);
  t.push(agora);
  tentativas.set(chave, t);
  return t.length > 12;
}

async function dominioRecebeEmail(dominio: string) {
  try {
    const prazo = new Promise<never>((_, rej) => setTimeout(() => rej(new Error("prazo")), 3000));
    return (await Promise.race([resolveMx(dominio), prazo])).some((m) => m.exchange);
  } catch (e) {
    const cod = (e as NodeJS.ErrnoException).code;
    return cod !== "ENOTFOUND" && cod !== "ENODATA"; // falha de rede não pune a pessoa
  }
}

const erro = (status: number, mensagem: string, campo?: string) => Response.json({ ok: false, mensagem, campo }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";
  if (excedeu(ip)) return erro(429, "Muitas tentativas. Espere alguns minutos e tente de novo.");

  const corpo: unknown = await req.json().catch(() => null);
  if (!corpo || typeof corpo !== "object") return erro(400, "Não foi possível ler os dados enviados.");
  const r = leadSchema.safeParse(corpo);
  if (!r.success) {
    const i = r.error.issues[0];
    return erro(422, i.message, i.path.length ? String(i.path[0]) : undefined);
  }
  const { site, pais, telefone, privacidade: _aceita, novidades, ...d } = r.data;
  if (site) return erro(400, "Não foi possível enviar. Recarregue a página e tente de novo.");

  const dominio = d.email.split("@")[1];
  if (DESCARTAVEIS.has(dominio)) return erro(422, "Use um e-mail permanente, por favor.", "email");
  if (!(await dominioRecebeEmail(dominio))) return erro(422, `O domínio ${dominio} não recebe e-mails. Confira o endereço.`, "email");

  const agora = new Date().toISOString();
  const salvo = await salvarLead({
    ...d,
    telefone_e164: telefoneE164(telefone, pais)!,
    consentimento_privacidade: { data: agora, versao: VERSAO_POLITICA, ip },
    consentimento_marketing: novidades ? agora : null,
    origem: "/",
    status: "pendente",
  });
  if (salvo) return Response.json({ ok: true });
  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, teste: true });
  return erro(503, "A lista de espera ainda não está aberta. Volte em breve.");
}
