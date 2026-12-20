import { codigoValido } from "./codigo";

const VEIO_DE = "rubrika:veio-de";
const MEU = "rubrika:convite";

/** Guarda quem convidou e tira o código do endereço, para ele não ser copiado nem medido por engano. */
export function guardaConviteDaUrl() {
  const u = new URL(location.href);
  const c = u.searchParams.get("c")?.toUpperCase();
  if (!c) return;
  if (codigoValido(c)) sessionStorage.setItem(VEIO_DE, c);
  u.searchParams.delete("c");
  history.replaceState(history.state, "", u);
}
export const quemConvidou = () => sessionStorage.getItem(VEIO_DE) ?? undefined;

export const meuConvite = () => { const c = localStorage.getItem(MEU); return codigoValido(c) ? c : null; };
export const guardaMeuConvite = (c: string) => localStorage.setItem(MEU, c);
export const esqueceMeuConvite = () => localStorage.removeItem(MEU);
export const linkDoConvite = (c: string) => `${location.origin}/?c=${c}`;
