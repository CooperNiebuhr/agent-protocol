/**
 * Broker response statuses and structured error codes.
 *
 * These types define the outcome space for every broker interaction.
 * Status is the coarse result; error code is the machine-readable reason.
 */

/** Exhaustive broker response statuses. */
export type BrokerStatus = "ok" | "denied" | "needs_approval" | "error";

/** All valid status values as a frozen set for runtime validation. */
export const BROKER_STATUSES: ReadonlySet<BrokerStatus> = new Set([
  "ok",
  "denied",
  "needs_approval",
  "error",
]);

/**
 * Structured error codes for programmatic handling and observability.
 * Never leak internal details — these are safe to return to Operator.
 */
export type BrokerErrorCode =
  | "unknown_capability"
  | "invalid_params"
  | "policy_denied"
  | "adapter_unavailable"
  | "adapter_error"
  | "auth_failed"
  | "rate_limited"
  | "payload_too_large"
  | "internal_error"
  | "approval_not_found"
  | "approval_expired"
  | "approval_already_resolved";
