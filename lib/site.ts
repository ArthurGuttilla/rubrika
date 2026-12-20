/*
 * Dados do site que aparecem no navegador. As duas chaves de medição são públicas por natureza
 * (vão no código da página). Vazias, nada é carregado e o aviso de medição nem aparece.
 */
export const POSTHOG = { chave: "phc_xiiSTAbjfe7uUa5qb6BrcoTCLhb9pS7QvxskeAGfsWJf", host: "https://us.i.posthog.com" };
/** Fora de uso por enquanto. Ao preencher, volte a citar o Google no aviso (Medicao.tsx) e na política. */
export const GOOGLE_ANALYTICS = "";
export const TEM_MEDICAO = Boolean(POSTHOG.chave || GOOGLE_ANALYTICS);

/** Quem responde pelos dados, mostrado na Política de Privacidade. */
export const CONTROLADOR = { nome: "", documento: "", email: "" };
