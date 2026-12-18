import { cookies, headers } from "next/headers";
import { COOKIE_IDIOMA, doNavegador, valido, type Idioma } from "./idioma";

export async function idioma(): Promise<Idioma> {
  const salvo = (await cookies()).get(COOKIE_IDIOMA)?.value;
  if (valido(salvo)) return salvo;
  return doNavegador((await headers()).get("accept-language"));
}
