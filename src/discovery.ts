/**
 * Discovery response types for GET /v1/capabilities/manifest.
 *
 * The discovery endpoint returns only capabilities the requesting Operator
 * is authorized to use (policy-filtered). Operator uses this to build
 * its tool catalog dynamically at startup.
 */
import type { ManifestObjectSchema } from "./manifest.js";

/** A single discovered capability, ready for tool generation. */
export type DiscoveredCapability = {
  /** Dotted capability ID (e.g. "email.list_inbox"). */
  id: string;
  /** Tool name for the model (e.g. "email_list_inbox"). Derived from id. */
  toolName: string;
  /** Display label. */
  label: string;
  /** Model-facing description. */
  description: string;
  /** Parameter schema. */
  inputSchema: ManifestObjectSchema;
  /** Whether this action requires approval. */
  requiresApproval: boolean;
};

/** GET /v1/capabilities/manifest response shape. */
export type DiscoveryResponse = {
  /** All capabilities this Operator is authorized to use. */
  capabilities: readonly DiscoveredCapability[];
  /** Broker protocol version for forward compatibility. */
  protocolVersion: string;
};
