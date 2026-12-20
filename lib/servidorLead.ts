import { tr, type Idioma } from "./idioma";

const DESCARTAVEIS = new Set(["mailinator.com", "10minutemail.com", "guerrillamail.com", "tempmail.com", "temp-mail.org", "yopmail.com", "trashmail.com", "sharklasers.com"]);

// Limite por instância; em produção com várias instâncias, trocar por um armazenamento compartilhado.
const JANELA = 10 * 60_000;
const tentativas = new Map<string, number[]>();
export function excedeu(chave: string, maximo = 12) {
  const agora = Date.now();
  if (tentativas.size > 5000) tentativas.clear();
  const t = (tentativas.get(chave) ?? []).filter((x) => agora - x < JANELA);
  t.push(agora);
  tentativas.set(chave, t);
  return t.length > maximo;
}

// Consulta o MX por DNS sobre HTTPS, que funciona igual no Node e no Worker da Cloudflare.
async function dominioRecebeEmail(dominio: string) {
  try {
    const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(dominio)}&type=MX`, { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(3000) });
    if (!r.ok) return true;
    const d = (await r.json()) as { Status: number; Answer?: { type: number }[] };
    if (d.Status === 3) return false; // NXDOMAIN: o domínio não existe
    return d.Status !== 0 || (d.Answer ?? []).some((a) => a.type === 15);
  } catch {
    return true; // falha de rede não pune a pessoa
  }
}

export const erro = (status: number, mensagem: string, campo?: string) => Response.json({ ok: false, mensagem, campo }, { status });
export const ipDe = (req: Request) => req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";

/** Devolve a resposta de erro do e-mail, ou null se o endereço pode receber mensagens. */
export async function confereEmail(email: string, l: Idioma) {
  const dominio = email.split("@")[1];
  if (DESCARTAVEIS.has(dominio)) return erro(422, tr(l, "Use um e-mail permanente, por favor.", "Please use a permanent email address."), "email");
  if (!(await dominioRecebeEmail(dominio))) return erro(422, tr(l, `O domínio ${dominio} não recebe e-mails. Confira o endereço.`, `The domain ${dominio} doesn't receive email. Check the address.`), "email");
  return null;
}

export async function lerCorpo(req: Request): Promise<Record<string, unknown> | null> {
  const corpo: unknown = await req.json().catch(() => null);
  return corpo && typeof corpo === "object" ? (corpo as Record<string, unknown>) : null;
}
