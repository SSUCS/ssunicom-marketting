import { SeverityNumber } from '@opentelemetry/api-logs'
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs'

const token = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim()
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, '')
const hasPostHogLogsConfig = Boolean(token && host)

export const loggerProvider = new LoggerProvider({
  resource: resourceFromAttributes({ 'service.name': 'ssunicom-marketing' }),
  processors: hasPostHogLogsConfig
    ? [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }),
        }),
      ]
    : [],
})

// Keep this logger separate so only logs added for PostHog are exported.
export const posthogLogger = loggerProvider.getLogger('ssunicom-marketing.posthog')

export const posthogLogSeverity = SeverityNumber
