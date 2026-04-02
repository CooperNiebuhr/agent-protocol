/**
 * Shared structured log types for the Operator brokered runtime.
 *
 * All services emit LogEntry objects as single-line JSON to stdout.
 * The log collector ingests these for correlated cross-service tracing.
 */

/** Severity level for a log entry. */
export type LogLevel = "info" | "warn" | "error";

/** Base structured log entry emitted by every service. */
export type LogEntry = {
  /** ISO-8601 timestamp. */
  ts: string;
  /** Service name (e.g., "broker", "ai-proxy", "mock-email", "log-collector"). */
  service: string;
  /** Event identifier (e.g., "request", "denied", "ok", "startup"). */
  event: string;
  /** Severity — defaults to "info" if omitted. */
  level?: LogLevel;
  /** Cross-service correlation ID for request tracing. */
  correlationId?: string;
  /** Request duration in milliseconds (for timed events). */
  durationMs?: number;
  /** Arbitrary additional fields. */
  [key: string]: unknown;
};
