import { codigoValido } from "@/lib/codigo";
import { situacaoDoConvite } from "@/lib/convite";
import { excedeu, ipDe } from "@/lib/servidorLead";

export async function GET(req: Request) {
  const codigo = new URL(req.url).searchParams.get("c");
  if (!codigoValido(codigo)) return Response.json({ ok: false }, { status: 400 });
  if (excedeu(`convite:${ipDe(req)}`, 60)) return Response.json({ ok: false }, { status: 429 });
  try {
    const s = await situacaoDoConvite(codigo);
    return s ? Response.json({ ok: true, ...s }, { headers: { "cache-control": "no-store" } }) : Response.json({ ok: false }, { status: 404 });
  } catch (e) {
    console.error("convite", e);
    return Response.json({ ok: false }, { status: 503 });
  }
}
