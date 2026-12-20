import { getCloudflareContext } from "@opennextjs/cloudflare";
import { LUGARES_POR_CONVITE } from "./regras";

export type Situacao = { posicao: number; convidados: number };

/** Lugar na fila: a ordem de chegada, adiantada pelos convites aceitos. */
export async function situacaoDoConvite(codigo: string): Promise<Situacao | null> {
  const { env } = await getCloudflareContext({ async: true });
  return env.DB.prepare(
    `WITH fila AS (
       SELECT l.id, l.codigo, COUNT(c.id) AS n, l.id - ${LUGARES_POR_CONVITE} * COUNT(c.id) AS ordem
       FROM leads l LEFT JOIN leads c ON c.indicado_por = l.codigo AND c.origem = '/'
       WHERE l.origem = '/' GROUP BY l.id
     )
     SELECT eu.n AS convidados, 1 + (SELECT COUNT(*) FROM fila o WHERE o.ordem < eu.ordem OR (o.ordem = eu.ordem AND o.id < eu.id)) AS posicao
     FROM fila eu WHERE eu.codigo = ?`,
  ).bind(codigo).first<Situacao>();
}
