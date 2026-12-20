import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const config: NextConfig = {
  turbopack: { root: __dirname },
  // a página de benefícios já foi /beneficios: links antigos continuam funcionando
  redirects: async () => [{ source: "/beneficios", destination: "/perks", permanent: true }],
};

export default config;

// No `next dev`, expõe o D1 local (wrangler) para getCloudflareContext.
initOpenNextCloudflareForDev();
