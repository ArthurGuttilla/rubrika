/** Protocolo da demonstração: o celular só envia tipos e números desta lista, nunca texto livre. */
export const EMOJIS = ["😮", "💡", "🤔", "❤️", "👏"];
export const TIPOS = { entrou: 0, reacao: EMOJIS.length - 1, duvida: 0, slide: 2 } as const;
export type TipoEvento = keyof typeof TIPOS;
export type EventoAula = { id: number; tipo: TipoEvento; valor: number };

export const eventoValido = (tipo: unknown, valor: unknown): tipo is TipoEvento =>
  typeof tipo === "string" && Object.hasOwn(TIPOS, tipo) && Number.isInteger(valor) && (valor as number) >= 0 && (valor as number) <= TIPOS[tipo as TipoEvento];
