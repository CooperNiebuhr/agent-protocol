# Agent Protocol

Shared wire-format types for the Operator brokered runtime. Published as `agent-runtime-types`.

This package defines the protocol contracts between Operator, Broker, integration services, and the Log Collector. It is intentionally minimal — types, constants, and one utility function.

## Exports

### Status and error codes
- `BrokerStatus` — `"ok" | "denied" | "needs_approval" | "error"`
- `BrokerErrorCode` — machine-readable error codes (`unknown_capability`, `policy_denied`, `invalid_params`, etc.)
- `BROKER_STATUSES` — readonly set for runtime validation

### Request/response envelopes
- `BrokerCapabilityRequest` — `{ capability, params, correlationId }`
- `BrokerCapabilityResponse` — `{ status, data?, error?, errorCode?, correlationId }`
- `BrokerApprovalRequest` — `{ correlationId, decision: "approve" | "deny" }`
- `PendingApprovalSummary` — `{ correlationId, capability, createdAt }`

### Manifest schema types
- `ManifestParamSchema` — discriminated union: `string | number | boolean | enum | array | object`
- `CapabilityActionManifest` — action definition with `id`, `inputSchema`, `requiresApproval`, `readOnly`
- `CapabilityFamilyManifest` — family definition with versioned list of actions

### Discovery types
- `DiscoveredCapability` — policy-filtered capability with `toolName` and schema
- `DiscoveryResponse` — `{ capabilities, protocolVersion }`

### Structured logging
- `LogEntry` — `{ ts, service, event, level?, correlationId?, durationMs? }`
- `LogLevel` — `"info" | "warn" | "error"`
- `createLogShipper(config)` — batched, fire-and-forget log shipping to the collector

## Design constraints

The manifest schema types deliberately avoid JSON Schema features like `$ref`, `allOf`, `anyOf`, `oneOf`, and `patternProperties`. The closed 6-type union keeps validation and tool-schema generation simple, auditable, and safe at the security boundary.

## Dependents

- `agent-ai-proxy` — imports `LogEntry` and `createLogShipper`
- `agent-broker` — imports envelopes, manifest types, status codes, and `createLogShipper`
- `agent-log-collector` — imports `LogEntry` and `LogLevel`
- `mock-email` — imports `createLogShipper`

Operator intentionally avoids depending on this package to prevent circular coupling.

## Quick start

```bash
npm install
npm run build       # tsc → dist/
npm run typecheck   # tsc --noEmit
```

## Package info

- **Name**: `agent-runtime-types`
- **Version**: `0.1.0`
- **Module**: ESM (`"type": "module"`)
- **Target**: ES2023 / NodeNext
- **Runtime dependencies**: none
