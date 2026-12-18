import { resolveMx } from "node:dns/promises";
import { tr, type Idioma } from "./idioma";

const DESCARTAVEIS = new Set(["mailinator.com", "10minutemail.com", "guerrillamail.com", "tempmail.com", "temp-mail.org", "yopmail.com", "trashmail.com", "sharklasers.com"]);

// Limite por instância; em produção com várias instâncias, trocar por um armazenamento compartilhado.
const JANELA = 10 * 60_000;
const tentativas = new Map<string, number[]>();
export function excedeu(chave: string) {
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

export const erro = (status: number, mensagem: string, campo?: string) => Response.json({ ok: false, mensagem, campo }, { status });
export const ipDe = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";

/** Devolve a resposta de erro do e-mail, ou null se o endereço pode receber mensagens. */
export async function confereEmail(email: string, l: Idioma) {
  const dominio = email.split("@")[1];
  if (DESCARTAVEIS.has(dominio)) return erro(422, tr(l, "Use um e-mail permanente, por favor.", "Please use a permanent email address."), "email");
  if (!(await dominioRecebeEmail(dominio))) return erro(422, tr(l, `O domínio ${dominio} não recebe e-mails. Confira o endereço.`, `The domain ${dominio} doesn't receive email. Check the address.`), "email");
  return null;
}

export async function lerCorpo(req: Request): Promise<object | null> {
  const corpo: unknown = await req.json().catch(() => null);
  return corpo && typeof corpo === "object" ? corpo : null;
}
