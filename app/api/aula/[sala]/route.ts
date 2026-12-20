import { getCloudflareContext } from "@opennextjs/cloudflare";
import { eventoValido, type EventoAula } from "@/lib/aula";
import { codigoValido } from "@/lib/codigo";
import { excedeu, ipDe } from "@/lib/servidorLead";

type Ctx = { params: Promise<{ sala: string }> };
const LIMITE = 400; // toques por sala
const nao = (status: number) => Response.json({ ok: false }, { status });

/** A tela pergunta o que chegou depois do último toque que ela já viu. */
export async function GET(req: Request, { params }: Ctx) {
  const { sala } = await params;
  const depois = Number(new URL(req.url).searchParams.get("depois") ?? 0);
  if (!codigoValido(sala) || !Number.isSafeInteger(depois) || depois < 0) return nao(400);
  try {
    const { env } = await getCloudflareContext({ async: true });
    const { results } = await env.DB.prepare("SELECT id, tipo, valor FROM aula_eventos WHERE sala = ? AND id > ? ORDER BY id LIMIT 30").bind(sala, depois).all<EventoAula>();
    return Response.json({ ok: true, eventos: results }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.error("aula GET", e);
    return nao(503);
  }
}

/** O celular manda um toque. A sala não precisa existir antes: ela é só o código do QR. */
export async function POST(req: Request, { params }: Ctx) {
  const { sala } = await params;
  if (!codigoValido(sala)) return nao(400);
  if (excedeu(`aula:${ipDe(req)}`, 600)) return nao(429);
  const b = (await req.json().catch(() => null)) as { tipo?: unknown; valor?: unknown } | null;
  const valor = b?.valor ?? 0;
  if (!b || !eventoValido(b.tipo, valor)) return nao(422);
  try {
    const { env } = await getCloudflareContext({ async: true });
    const [, r] = await env.DB.batch([
      env.DB.prepare("DELETE FROM aula_eventos WHERE criado_em < unixepoch() - 3600"),
      env.DB.prepare("INSERT INTO aula_eventos (sala, tipo, valor) SELECT ?1, ?2, ?3 WHERE (SELECT COUNT(*) FROM aula_eventos WHERE sala = ?1) < ?4").bind(sala, b.tipo, valor, LIMITE),
    ]);
    return r.meta.changes ? Response.json({ ok: true }) : nao(429);
  } catch (e) {
    console.error("aula POST", e);
    return nao(503);
  }
}
