import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const config: NextConfig = { turbopack: { root: __dirname } };

export default config;

// No `next dev`, expõe o D1 local (wrangler) para getCloudflareContext.
initOpenNextCloudflareForDev();
