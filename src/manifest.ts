/**
 * Capability manifest schema types.
 *
 * These define the format of broker-owned manifest files (one per integration).
 * The manifest is the single source of truth: broker validation and Operator
 * tool schemas are both derived from it.
 *
 * Parameter types are a deliberately constrained subset of JSON Schema —
 * no $ref, no allOf/anyOf/oneOf, no patternProperties. This keeps validation
 * and tool-schema generation simple and auditable.
 */

// ---------------------------------------------------------------------------
// Parameter schema types (discriminated union on `type`)
// ---------------------------------------------------------------------------

export type ManifestStringSchema = {
  type: "string";
  description?: string;
  minLength?: number;
  maxLength?: number;
  /** Regex pattern. Broker validates; Operator does not enforce. */
  pattern?: string;
};

export type ManifestNumberSchema = {
  type: "number";
  description?: string;
  minimum?: number;
  maximum?: number;
  /** If true, value must be an integer. */
  integer?: boolean;
};

export type ManifestBooleanSchema = {
  type: "boolean";
  description?: string;
};

export type ManifestEnumSchema = {
  type: "enum";
  values: readonly string[];
  description?: string;
};

export type ManifestArraySchema = {
  type: "array";
  items: ManifestParamSchema;
  description?: string;
  minItems?: number;
  maxItems?: number;
};

export type ManifestObjectSchema = {
  type: "object";
  properties: Record<string, ManifestParamSchema>;
  required?: readonly string[];
  description?: string;
  /** Reject unknown properties. Default: true (fail-closed). */
  additionalProperties?: false;
};

/**
 * Closed union of all supported parameter types.
 * Adding a new type here requires updating both the broker validator
 * and the Operator's manifestSchemaToTypeBox converter.
 */
export type ManifestParamSchema =
  | ManifestStringSchema
  | ManifestNumberSchema
  | ManifestBooleanSchema
  | ManifestEnumSchema
  | ManifestArraySchema
  | ManifestObjectSchema;

// ---------------------------------------------------------------------------
// Action and family manifest types
// ---------------------------------------------------------------------------

/** A single capability action within a family. */
export type CapabilityActionManifest = {
  /** Dotted action ID, e.g. "email.list_inbox". Must be globally unique. */
  id: string;
  /** Human-readable name for display, e.g. "List Inbox". */
  label: string;
  /** Description shown to the model. */
  description: string;
  /** Parameter schema. Top level is always an object. */
  inputSchema: ManifestObjectSchema;
  /** Whether this action requires approval before execution. */
  requiresApproval?: boolean;
  /** Whether this action is read-only (informational for policy). */
  readOnly?: boolean;
};

/** A capability family manifest. One per integration (e.g., email, calendar). */
export type CapabilityFamilyManifest = {
  /** Family ID, e.g. "email". */
  family: string;
  /** Semver version of this manifest. */
  version: string;
  /** Human-readable family description. */
  description: string;
  /** All actions in this family. */
  actions: readonly CapabilityActionManifest[];
};
