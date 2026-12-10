import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";

export { SeverityNumber };

// Dedicated logger for PostHog Logs. Only lines emitted through getPostHogLogger()
// are exported; the app's existing console/loggers are not attached to this exporter.
let loggerProvider: LoggerProvider | null = null;
let warnedMissingConfig = false;

function getLoggerProvider(): LoggerProvider | null {
  if (loggerProvider) return loggerProvider;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, "");
  if (!token || !host) {
    if (!warnedMissingConfig && process.env.NODE_ENV !== "production") {
      warnedMissingConfig = true;
      const missing = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : "NEXT_PUBLIC_POSTHOG_HOST";
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return null;
  }

  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "mintify-nextjs" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeoutMillis: 3000,
        }),
      }),
    ],
  });
  return loggerProvider;
}

// Returns null when PostHog is not configured so a missing token never breaks the server.
export function getPostHogLogger(): Logger | null {
  return getLoggerProvider()?.getLogger("mintify-nextjs") ?? null;
}

// Flush queued log lines. Call from after() so the response is never held up.
export async function flushPostHogLogs(): Promise<void> {
  try {
    await loggerProvider?.forceFlush();
  } catch {
    // Log delivery must never affect the app
  }
}
