# @ahp/core

Core library for the Agent Handoff Protocol (AHP) v1.0-rc1.

This library provides type definitions, cryptographic utilities, and validation helpers for implementing AHP-compliant services. It is a toolkit—not a complete server implementation.

## Installation

```bash
npm install @ahp/core
```

## Spec Compliance

This library aligns with [AHP v1.0-rc1](../../agent-handoff-protocol-v1-rc1). All types, state transitions, and security helpers match the spec.

### What This Library Provides

| Capability | Module | Spec Reference |
|------------|--------|----------------|
| Sandbox state machine | `state/sandbox-state` | §5 |
| PoW challenge/verification | `crypto/pow` | §11, §19.2 |
| High-entropy identifiers | `crypto/identifiers` | §12 |
| Constant-time token comparison | `crypto/tokens` | §10 |
| Timing normalization | `crypto/timing` | §10 |
| Claim code generation | `claim/code-generator` | §19.1 |
| Claim verification (with PoW) | `claim/verification` | §19 |
| Handle rotation utilities | `handles/rotation` | §15 |

### What Adopters Must Implement

| Responsibility | Spec Reference | Notes |
|----------------|----------------|-------|
| Rate limiting | §11.1 | Per-IP and behavioral throttling |
| Storage layer | - | Database operations for sandboxes, tokens, etc. |
| HTTP endpoints | §6, §7 | REST API matching spec shapes |
| Content rendering/sanitization | §14 | Markdown, SVG prohibition, CSS stripping |
| Preview admin isolation | §16 | Separate origin, read-only enforcement |
| Cleanup/garbage collection | - | Delete expired sandboxes (outside protocol) |

## Types

All request/response types match the spec's JSON shapes:

```typescript
import {
  // Discovery (§6.1)
  DiscoveryDocument,

  // Sandbox lifecycle (§7)
  CreateSandboxRequest,
  CreateSandboxResponse,
  ChallengeResponse,

  // State machine (§5)
  SandboxStatus,
  SANDBOX_TRANSITIONS,

  // Claim flow (§19)
  ClaimCode,
  ClaimInitiateResponse,
} from '@ahp/core';
```

### DiscoveryDocument

Matches the well-known endpoint response (§6.1):

```typescript
interface DiscoveryDocument {
  ahp_version: string;
  provider: {
    name: string;
    docs: string;
  };
  sandbox: {
    enabled: boolean;
    admission: ('proof_of_work' | 'external_token' | 'reputation')[];
    challenge_endpoint: string;
    create_endpoint: string;
    ttl_hours: number;
  };
  security: {
    handle_rotation_on_claim: boolean;
    handle_rotation_on_publish: boolean;
    adaptive_pow: boolean;
  };
  content_types: string[];
  claim: {
    method: string; // 'code_plus_pow'
  };
}
```

### State Machine

Protocol-compliant state transitions (§5):

```typescript
import { isValidTransition, getValidNextStates } from '@ahp/core';

isValidTransition('created', 'active');    // true
isValidTransition('created', 'expired');   // false (not protocol-valid)
isValidTransition('published', 'active');  // true (un-publish)
isValidTransition('expired', 'deleted');   // false (terminal state)
```

**Note:** `expired` is a terminal state in the protocol. Cleanup (deleting expired records) is a storage concern handled by adopters outside the protocol layer.

## Cryptographic Utilities

### Proof of Work

```typescript
import { generateChallenge, solvePoW, verifyPoW } from '@ahp/core';

// Server: generate challenge
const challenge = generateChallenge(20); // difficulty 20

// Client: solve challenge
const { nonce, hash } = await solvePoW(challenge.challenge, challenge.difficulty);

// Server: verify solution
const valid = verifyPoW(challenge.challenge, nonce, challenge.difficulty);
```

**Browser Warning:** `solvePoW` is CPU-intensive and will block the event loop. Consider using a Web Worker.

### Identifiers

High-entropy identifiers for handles and tokens (§12):

```typescript
import { generatePublicHandle, generateAgentToken } from '@ahp/core';

const handle = generatePublicHandle();  // 128+ bits entropy
const token = generateAgentToken();     // 256 bits entropy
```

### Timing Normalization

Prevent timing oracles (§10):

```typescript
import { normalizeResponseTime, constantTimeCompare } from '@ahp/core';

// Ensure all responses take the same time
await normalizeResponseTime(async () => {
  return await lookupClaimCode(code);
}, 100); // minimum 100ms

// Constant-time string comparison
const match = constantTimeCompare(providedToken, storedHash);
```

## Claim Verification

Two-factor claim verification with PoW (§19.2):

```typescript
import { verifyClaimWithPoW } from '@ahp/core';

const result = await verifyClaimWithPoW(
  {
    code: 'RAPTOR-XXXX-XXXX-XXXX-XXXX',
    pow: {
      challenge: '...',
      nonce: '...',
      difficulty: 20,
    },
  },
  lookupClaimCode,  // your storage lookup function
  verifyPoW,        // PoW verifier
);

if (result.success) {
  // Transfer ownership
} else {
  // All failures return identical error shape (no oracle)
}
```

**Security:** All claim failures return `not_found` regardless of whether the code was malformed, expired, already used, or never existed. This prevents oracle attacks (§10).

## Error Handling

Errors are designed to be indistinguishable to callers:

```typescript
import { Errors } from '@ahp/core';

// These return identical shapes to prevent oracles
Errors.notFound();           // Code doesn't exist
Errors.notFound();           // Code malformed (same response)
Errors.notFound();           // Code expired (same response)
```

## Node.js Requirements

- Node.js 18+ (uses `node:crypto`)
- ESM or CommonJS supported

## License

MIT
