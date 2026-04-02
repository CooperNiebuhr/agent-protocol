import type { LogEntry } from "./log.js";

export type LogShipperConfig = {
  /** URL of the log collector (e.g., "http://log-collector:4300"). */
  collectorUrl: string;
  /** Bearer token for authenticating with the collector. */
  token: string;
  /** Max entries to buffer before flushing. Default: 20. */
  batchSize?: number;
  /** Max time (ms) to hold entries before flushing. Default: 1000. */
  flushIntervalMs?: number;
};

/**
 * Fire-and-forget log shipper that batches entries and POSTs to the collector.
 *
 * - Non-blocking: never throws, never awaits in the critical path.
 * - Passive: silently drops entries if the collector is unreachable.
 * - Batching: accumulates entries and flushes on size or time threshold.
 *
 * Usage:
 *   const shipper = createLogShipper({ collectorUrl, token });
 *   shipper.ship(entry);        // queue an entry
 *   await shipper.shutdown();   // flush remaining + stop timer
 */
export type LogShipper = {
  /** Queue a log entry for shipping. */
  ship(entry: LogEntry): void;
  /** Flush remaining entries and stop the timer. */
  shutdown(): Promise<void>;
};

export function createLogShipper(config: LogShipperConfig): LogShipper {
  const batchSize = config.batchSize ?? 20;
  const flushIntervalMs = config.flushIntervalMs ?? 1000;
  const endpoint = `${config.collectorUrl}/v1/ingest`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${config.token}`,
  };

  let buffer: LogEntry[] = [];
  let timer: ReturnType<typeof setInterval> | null = null;

  function flush(): void {
    if (buffer.length === 0) return;
    const batch = buffer;
    buffer = [];

    // Fire-and-forget: no await, catch all errors silently
    fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(batch),
      signal: AbortSignal.timeout(5000),
    }).catch(() => {
      // Collector unavailable — silently drop. Logs are still on stdout.
    });
  }

  // Start periodic flush timer
  timer = setInterval(flush, flushIntervalMs);
  // Allow the process to exit even if the timer is running
  if (timer && typeof timer === "object" && "unref" in timer) {
    timer.unref();
  }

  return {
    ship(entry: LogEntry): void {
      buffer.push(entry);
      if (buffer.length >= batchSize) {
        flush();
      }
    },

    async shutdown(): Promise<void> {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      flush();
      // Give the last flush a moment to fire
      await new Promise((r) => setTimeout(r, 100));
    },
  };
}
