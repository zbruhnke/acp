/**
 * ACP Core Types
 * Protocol-level types for sandbox lifecycle, tokens, and claims
 */

/**
 * Sandbox lifecycle states
 */
export type SandboxStatus =
  | 'created'    // Initial state after PoW admission
  | 'active'     // Has content, agent working
  | 'published'  // Content visible at public handle
  | 'claimed'    // Ownership transferred to human
  | 'expired'    // TTL exceeded
  | 'deleted';   // Explicitly deleted

/**
 * Valid state transitions
 */
export const SANDBOX_TRANSITIONS: Record<SandboxStatus, SandboxStatus[]> = {
  created: ['active', 'expired', 'deleted'],
  active: ['published', 'expired', 'deleted'],
  published: ['active', 'claimed', 'expired', 'deleted'], // Can unpublish back to active
  claimed: [], // Terminal state
  expired: ['deleted'], // Can only be cleaned up
  deleted: [], // Terminal state
};

/**
 * Agent metadata provided during sandbox creation
 */
export interface AgentMetadata {
  agent_name?: string;
  agent_version?: string;
  model?: string;
  capabilities?: string[];
  [key: string]: unknown;
}

/**
 * Sandbox record (database-agnostic)
 */
export interface Sandbox {
  id: string;
  sandboxId: string;
  publicHandle: string;
  status: SandboxStatus;
  expiresAt: Date;
  extensionsUsed: number;
  agentMetadata: AgentMetadata;
  createdAt: Date;
  publishedAt?: Date;
  claimedAt?: Date;
  deletedAt?: Date;
  deletionReason?: string;
  deletionFeedback?: string;
}

/**
 * Agent token scopes
 */
export type TokenScope =
  | 'sandbox:read'
  | 'sandbox:write'
  | 'sandbox:delete'
  | 'content:read'
  | 'content:write'
  | 'content:publish'
  | 'claim:initiate';

/**
 * Default scopes for new tokens
 */
export const DEFAULT_TOKEN_SCOPES: TokenScope[] = [
  'sandbox:read',
  'sandbox:write',
  'content:read',
  'content:write',
  'content:publish',
  'claim:initiate',
];

/**
 * Agent token record (database-agnostic)
 */
export interface AgentToken {
  id: string;
  sandboxId: string;
  tokenHash: string;
  tokenPrefix: string;
  scopes: TokenScope[];
  expiresAt: Date;
  revokedAt?: Date;
  createdAt: Date;
  lastUsedAt?: Date;
}

/**
 * PoW challenge record
 */
export interface Challenge {
  id: string;
  challenge: string;
  difficulty: number;
  expiresAt: Date;
  usedAt?: Date;
  usedBySandboxId?: string;
  clientIpHash?: string;
}

/**
 * Exchange code record (for preview admin access)
 */
export interface ExchangeCode {
  id: string;
  sandboxId: string;
  codeHash: string;
  codePrefix: string;
  expiresAt: Date;
  usedAt?: Date;
  createdAt: Date;
}

/**
 * Claim code record (for ownership transfer)
 */
export interface ClaimCode {
  id: string;
  sandboxId: string;
  codeHash: string;
  codeHint: string;
  notifyEmail?: string;
  emailSentAt?: Date;
  emailConfirmedAt?: Date;
  emailConfirmToken?: string;
  expiresAt: Date;
  usedAt?: Date;
  failedAttempts: number;
  lockedUntil?: Date;
}

/**
 * Handle history for tombstoning
 */
export interface HandleHistory {
  id: string;
  sandboxId: string;
  handle: string;
  usedFrom: Date;
  usedUntil: Date;
  rotatedFor: 'publish' | 'claim';
  tombstonedAt: Date;
}

/**
 * Preview session record
 */
export interface PreviewSession {
  id: string;
  sandboxId: string;
  sessionTokenHash: string;
  expiresAt: Date;
  createdAt: Date;
  lastAccessedAt?: Date;
  origin?: string;
}

/**
 * Sandbox creation request
 */
export interface CreateSandboxRequest {
  challenge: string;
  nonce: string;
  agent_metadata?: AgentMetadata;
  configuration?: Record<string, unknown>;
}

/**
 * Sandbox creation response
 */
export interface CreateSandboxResponse {
  sandbox_id: string;
  agent_token: string;
  expires_at: string;
  status: SandboxStatus;
  public_handle: string;
  preview_url: string;
}

/**
 * Challenge response
 */
export interface ChallengeResponse {
  challenge: string;
  difficulty: number;
  expires_at: string;
  algorithm: 'sha256_leading_zeros';
  note: string;
}

/**
 * Claim initiation response
 */
export interface ClaimInitiateResponse {
  claim_url: string;
  code_hint: string;
  claim_code?: string; // Only in dev mode
  expires_at: string;
}

/**
 * Discovery document structure
 */
export interface DiscoveryDocument {
  schema_version: string;
  provider: {
    name: string;
    description: string;
    homepage?: string;
  };
  protocol: {
    name: 'acp';
    version: string;
    admission: {
      method: 'pow';
      endpoint: string;
    };
    sandbox: {
      create: string;
      base_path: string;
    };
    claim: {
      method: 'code';
      endpoint: string;
    };
  };
  features?: Record<string, {
    endpoint: string;
    description: string;
    [key: string]: unknown;
  }>;
  rate_limits?: {
    sandbox_creation: string;
    requests_per_minute: number;
  };
}
