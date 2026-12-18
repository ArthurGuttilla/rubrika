export type Idioma = "pt" | "en";
export const COOKIE_IDIOMA = "idioma";

/** Sem escolha salva, segue a primeira língua do navegador: português fica em português, o resto vai para inglês. */
export const doNavegador = (aceita?: string | null): Idioma => (/^\s*pt\b/i.test((aceita ?? "").split(",")[0]) ? "pt" : "en");
export const valido = (v?: string | null): v is Idioma => v === "pt" || v === "en";
export const tr = <T,>(l: Idioma, pt: T, en: T): T => (l === "en" ? en : pt);
