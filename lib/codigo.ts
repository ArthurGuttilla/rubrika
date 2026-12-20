/** Sem 0/O, 1/I/L: o código pode ser lido em voz alta e digitado. */
const LETRAS = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const VALIDO = /^[2-9A-HJKMNP-Z]{8}$/;

export function novoCodigo() {
  const out: string[] = [];
  while (out.length < 8) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && out.length < 8) out.push(LETRAS[b % 31]);
  return out.join("");
}
export const codigoValido = (v: unknown): v is string => typeof v === "string" && VALIDO.test(v);
