import { SeverityNumber, type AnyValueMap } from "@opentelemetry/api-logs";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { after } from "next/server";

// Dedicated logger for PostHog Logs. Only lines emitted through `logPosthog` are exported;
// the app's existing console output is not routed here.
let provider: LoggerProvider | null | undefined;

function criaProvider(): LoggerProvider | null {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  const faltando = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : !host ? "NEXT_PUBLIC_POSTHOG_HOST" : null;
  if (faltando) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `${faltando} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${faltando} is configured`
      );
    }
    return null;
  }
  return new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "rubrika-site" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host!.replace(/\/$/, "")}/i/v1/logs`,
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        }),
      }),
    ],
  });
}

/** Emit a log line to PostHog Logs. Never throws and never waits on delivery; the flush runs after the response. */
export function logPosthog(severity: "info" | "warn" | "error", body: string, attributes: AnyValueMap = {}) {
  try {
    if (provider === undefined) provider = criaProvider();
    const p = provider;
    if (!p) return;
    p.getLogger("rubrika-site").emit({
      body,
      severityNumber:
        severity === "error" ? SeverityNumber.ERROR : severity === "warn" ? SeverityNumber.WARN : SeverityNumber.INFO,
      severityText: severity.toUpperCase(),
      attributes,
    });
    after(async () => {
      await p.forceFlush().catch(() => {});
    });
  } catch {
    // Logging must never break the request.
  }
}
