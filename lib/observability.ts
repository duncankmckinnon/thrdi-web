import { SpanStatusCode, trace, type Attributes } from "@opentelemetry/api";
import { metric } from "@vercel/functions";

const tracer = trace.getTracer("thrdi-web");

export function measure<T>(
  name: string,
  attributes: Attributes,
  operation: () => Promise<T>,
): Promise<T> {
  return tracer.startActiveSpan(name, { attributes }, async (span) => {
    try {
      return await operation();
    } catch (error) {
      if (error instanceof Error) {
        span.recordException(error);
      }
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

export function recordMetric(
  name: string,
  value: number,
  tags?: Record<string, string>,
): void {
  metric(name, value, tags);
}
