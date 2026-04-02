/**
 * Typed request/response envelopes for broker communication.
 *
 * These are the wire-format types for POST /v1/capabilities/invoke.
 * Backward-compatible with the existing types in broker-capability-tool.ts.
 */
import type { BrokerStatus, BrokerErrorCode } from "./status.js";

/** Typed broker request envelope. Sent by Operator to the broker. */
export type BrokerCapabilityRequest = {
  /** Dotted capability ID, e.g. "email.list_inbox". */
  capability: string;
  /** Parameters validated against the manifest schema. */
  params: Record<string, unknown>;
  /** Unique correlation ID for cross-service tracing. */
  correlationId: string;
  /** Operator session key (optional, for audit). */
  sessionKey?: string;
  /** Operator agent ID (optional, for policy scoping). */
  agentId?: string;
};

/** Typed broker response envelope. Returned by broker on invoke. */
export type BrokerCapabilityResponse = {
  /** Coarse outcome. */
  status: BrokerStatus;
  /** Present when status is "ok". Adapter-specific result data. */
  data?: unknown;
  /** Human-readable error message. Present on "denied" or "error". */
  error?: string;
  /** Machine-readable error code for programmatic handling. */
  errorCode?: BrokerErrorCode;
  /** Echoed correlation ID for tracing. */
  correlationId: string;
};

/** Approval request sent by Operator to broker to resolve a pending action. */
export type BrokerApprovalRequest = {
  /** The correlationId of the pending action to approve or deny. */
  correlationId: string;
  /** Approval decision. */
  decision: "approve" | "deny";
  /** Operator session key (optional, for audit). */
  sessionKey?: string;
  /** Operator agent ID (optional, for audit). */
  agentId?: string;
};

/** Summary of a pending approval returned by the broker. */
export type PendingApprovalSummary = {
  correlationId: string;
  capability: string;
  createdAt: number;
};
