/**
 * @operator/protocol — shared wire-format types for the Operator brokered runtime.
 *
 * This package is intentionally minimal: just types and constants for the
 * protocol between Operator, Broker, and integration services.
 */

// Status and error codes
export type { BrokerStatus, BrokerErrorCode } from "./status.js";
export { BROKER_STATUSES } from "./status.js";

// Request/response envelopes
export type {
  BrokerCapabilityRequest,
  BrokerCapabilityResponse,
  BrokerApprovalRequest,
  PendingApprovalSummary,
} from "./envelope.js";

// Manifest schema types
export type {
  ManifestParamSchema,
  ManifestStringSchema,
  ManifestNumberSchema,
  ManifestBooleanSchema,
  ManifestEnumSchema,
  ManifestArraySchema,
  ManifestObjectSchema,
  CapabilityActionManifest,
  CapabilityFamilyManifest,
} from "./manifest.js";

// Discovery types
export type {
  DiscoveredCapability,
  DiscoveryResponse,
} from "./discovery.js";

// Structured logging
export type { LogEntry, LogLevel } from "./log.js";
export { createLogShipper } from "./log-shipper.js";
export type { LogShipper, LogShipperConfig } from "./log-shipper.js";
