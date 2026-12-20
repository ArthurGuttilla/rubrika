import type { PostHog } from "posthog-js";
import { GOOGLE_ANALYTICS, POSTHOG } from "./site";

/*
 * Medição de acessos. Nada é baixado nem enviado antes do "sim" da pessoa.
 * Nunca passe nome, e-mail, telefone ou código de convite nas propriedades.
 */
const CHAVE = "rubrika:medicao";
type Props = Record<string, string | number | boolean>;
type Janela = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } & Record<`ga-disable-${string}`, boolean>;

export type Escolha = "sim" | "nao" | null;
export const escolhaAtual = (): Escolha => { const v = localStorage.getItem(CHAVE); return v === "sim" || v === "nao" ? v : null; };

let ph: PostHog | null = null;
let ligada = false;
let carregando = false; // enquanto o PostHog baixa, os eventos esperam
let espera: [string, Props][] = [];

function envia(evento: string, props: Props) {
  if (evento === "$pageview") {
    ph?.capture(evento);
    (window as unknown as Janela).gtag?.("event", "page_view", { page_location: location.href, page_title: document.title });
    return;
  }
  ph?.capture(evento, props);
  // "generate_lead" é o nome que o Google Analytics reconhece como conversão
  (window as unknown as Janela).gtag?.("event", evento === "cadastro_enviado" ? "generate_lead" : evento, props);
}

export function mede(evento: string, props: Props = {}) {
  if (!ligada) return;
  if (carregando) espera.push([evento, props]);
  else envia(evento, props);
}

export async function ligaMedicao() {
  if (ligada) return;
  ligada = true;
  const w = window as unknown as Janela;
  if (GOOGLE_ANALYTICS) {
    w[`ga-disable-${GOOGLE_ANALYTICS}`] = false;
    if (!w.gtag) {
      w.dataLayer = [];
      w.gtag = function () { w.dataLayer!.push(arguments); }; // o gtag.js espera o objeto arguments, não um array
      w.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
      w.gtag("js", new Date());
      w.gtag("config", GOOGLE_ANALYTICS, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS}`;
      document.head.appendChild(s);
    }
  }
  if (POSTHOG.chave && !ph) {
    carregando = true;
    try {
      const { default: posthog } = await import("posthog-js");
      posthog.init(POSTHOG.chave, {
        api_host: POSTHOG.host,
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: true,
        disable_session_recording: true,
        disable_surveys: true,
        advanced_disable_flags: true,
        person_profiles: "identified_only",
        persistence: "localStorage",
      });
      ph = posthog;
    } catch { /* bloqueador de anúncios: segue sem o PostHog */ }
    carregando = false;
  }
  ph?.opt_in_capturing({ captureEventName: false });
  if (!ligada) return void ph?.opt_out_capturing(); // desistiu enquanto carregava
  const fila = espera;
  espera = [];
  fila.forEach(([e, p]) => envia(e, p));
}

function desligaMedicao() {
  ligada = false;
  espera = [];
  ph?.opt_out_capturing();
  if (!GOOGLE_ANALYTICS) return;
  (window as unknown as Janela)[`ga-disable-${GOOGLE_ANALYTICS}`] = true;
  const dominio = location.hostname.split(".").slice(-2).join(".");
  for (const c of document.cookie.split("; ").map((x) => x.split("=")[0]).filter((n) => n.startsWith("_ga")))
    for (const d of ["", `;domain=.${dominio}`]) document.cookie = `${c}=;path=/;max-age=0${d}`;
}

export function escolhe(sim: boolean) {
  localStorage.setItem(CHAVE, sim ? "sim" : "nao");
  if (sim) void ligaMedicao(); else desligaMedicao();
}
