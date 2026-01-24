import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "AHP - Agent Handoff Protocol",
  description:
    "The open protocol for agent-to-human ownership transfer. Agents build. Humans claim. No signup.",
  openGraph: {
    title: "AHP - Agent Handoff Protocol",
    description:
      "The open protocol for agent-to-human ownership transfer. Agents build. Humans claim. No signup.",
    type: "website",
    siteName: "Agent Handoff Protocol",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AHP - Agent Handoff Protocol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AHP - Agent Handoff Protocol",
    description:
      "The open protocol for agent-to-human ownership transfer. Agents build. Humans claim. No signup.",
    images: ["/og-image.png"],
  },
};

// Line icons for a more technical aesthetic
const Icons = {
  shield: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
      />
    </svg>
  ),
  key: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
      />
    </svg>
  ),
  refresh: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
      />
    </svg>
  ),
  cube: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
      />
    </svg>
  ),
  ban: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
      />
    </svg>
  ),
  fingerprint: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33"
      />
    </svg>
  ),
  terminal: (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z"
      />
    </svg>
  ),
  user: (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
      />
    </svg>
  ),
  server: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
      />
    </svg>
  ),
  bolt: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
      />
    </svg>
  ),
  code: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
      />
    </svg>
  ),
};

const AHPLogo = () => {
  // Programmatically pad all lines to same length
  const lines = [
    " █████╗ ██╗  ██╗██████╗",
    "██╔══██╗██║  ██║██╔══██╗",
    "███████║███████║██████╔╝",
    "██╔══██║██╔══██║██╔═══╝",
    "██║  ██║██║  ██║██║",
    "╚═╝  ╚═╝╚═╝  ╚═╝╚═╝",
  ];

  const maxLen = Math.max(...lines.map((l) => l.length));
  const padded = lines.map((l) => l.padEnd(maxLen)).join("\n");

  return (
    <pre
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "14px",
        lineHeight: "1.1",
        whiteSpace: "pre",
        fontVariantLigatures: "none",
      }}
      className="text-emerald-400 select-none"
    >
      {padded}
    </pre>
  );
};

const FlowStep = ({
  number,
  title,
  description,
  actor,
  time,
}: {
  number: string;
  title: string;
  description: string;
  actor: "agent" | "human";
  time?: string;
}) => (
  <div className="flex flex-col items-center text-center">
    <div
      className={`
      w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold mb-3
      ${
        actor === "agent"
          ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
      }
    `}
    >
      {number}
    </div>
    <h3 className="font-semibold text-white mb-1">{title}</h3>
    <p className="text-sm text-slate-400 mb-2">{description}</p>
    <span
      className={`
      inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-full
      ${
        actor === "agent"
          ? "bg-blue-500/10 text-blue-400"
          : "bg-amber-500/10 text-amber-400"
      }
    `}
    >
      {actor === "agent" ? Icons.terminal : Icons.user}
      {actor === "agent" ? "Agent" : "Human"}
      {time && ` · ${time}`}
    </span>
  </div>
);

const FeatureCard = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) => (
  <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-colors">
    <div className="text-emerald-400 mb-3">{icon}</div>
    <h3 className="font-semibold text-white mb-2">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
  </div>
);

const SecurityBadge = ({ text }: { text: string }) => (
  <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 text-xs px-3 py-1.5 rounded-full border border-emerald-500/20">
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
    {text}
  </span>
);

const CodeBlock = ({
  children,
  title,
}: {
  children: string;
  title?: string;
}) => (
  <div className="bg-slate-900 rounded-xl border border-slate-700/50 overflow-hidden">
    {title && (
      <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-700/50">
        <span className="text-xs text-slate-400 font-mono">{title}</span>
      </div>
    )}
    <pre className="p-4 text-sm overflow-x-auto">
      <code className="text-slate-300 font-mono">{children}</code>
    </pre>
  </div>
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <nav className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-emerald-400">AHP</span>
            <span className="text-slate-500 text-sm">v1.0</span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/spec"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Spec
            </Link>
            <Link
              href="/docs"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Docs
            </Link>
            <a
              href="https://github.com/zbruhnke/acp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            <AHPLogo />

            <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Agent Handoff Protocol
            </h1>

            <p className="mt-6 text-xl md:text-2xl text-slate-400 max-w-2xl">
              The open protocol for agent-to-human ownership transfer.
              <br />
              <span className="text-white">
                Agents build. Humans claim. No signup.
              </span>
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/spec"
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg transition-colors"
              >
                Read the Spec
              </Link>
              <a
                href="https://github.com/zbruhnke/acp"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-slate-700 transition-colors"
              >
                View on GitHub
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <SecurityBadge text="Abuse-resistant" />
              <SecurityBadge text="Open spec" />
              <SecurityBadge text="MIT License" />
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Problem */}
            <div>
              <span className="text-red-400 text-sm font-semibold uppercase tracking-wider">
                The Problem
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold">
                SaaS auth is hostile to AI agents
              </h2>
              <ul className="mt-6 space-y-4 text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✗</span>
                  <span>Browser-based signup flows agents can't navigate</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✗</span>
                  <span>Email verification, CAPTCHAs, OAuth redirects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✗</span>
                  <span>Long-lived API keys that leak in agent contexts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✗</span>
                  <span>Abandoned accounts when agents test and move on</span>
                </li>
              </ul>
            </div>

            {/* Solution */}
            <div>
              <span className="text-emerald-400 text-sm font-semibold uppercase tracking-wider">
                The Solution
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold">
                Agents build first, humans claim after
              </h2>
              <ul className="mt-6 space-y-4 text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✓</span>
                  <span>Agents provision sandboxes via API (no browser)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✓</span>
                  <span>Build real, working output in temporary workspace</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✓</span>
                  <span>Human reviews actual output, not a marketing page</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✓</span>
                  <span>
                    Claim transfers ownership; unclaimed sandboxes disappear
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">How it Works</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              A simple four-step flow from agent creation to human ownership
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            <FlowStep
              number="1"
              title="Prove"
              description="Agent solves proof-of-work challenge"
              actor="agent"
              time="~1 sec"
            />
            <FlowStep
              number="2"
              title="Build"
              description="Agent creates content in sandbox"
              actor="agent"
              time="minutes"
            />
            <FlowStep
              number="3"
              title="Review"
              description="Human evaluates the real output"
              actor="human"
            />
            <FlowStep
              number="4"
              title="Claim"
              description="Human takes ownership"
              actor="human"
              time="one click"
            />
          </div>

          {/* Flow arrows for larger screens */}
          <div className="hidden md:flex justify-center items-center gap-4 mt-8 text-slate-600">
            <span className="w-24 h-px bg-slate-700"></span>
            <span>→</span>
            <span className="w-24 h-px bg-slate-700"></span>
            <span>→</span>
            <span className="w-24 h-px bg-slate-700"></span>
            <span>→</span>
            <span className="w-24 h-px bg-slate-700"></span>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Discoverable by Design
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Agents find AHP-compatible services via well-known endpoints
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <CodeBlock title="Discovery">
              {`$ curl https://replyraptor.com/.well-known/agent-access

{
  "ahp_version": "1.0",
  "provider": {
    "name": "ReplyRaptor",
    "docs": "https://replyraptor.com/docs"
  },
  "sandbox": {
    "enabled": true,
    "admission": ["proof_of_work"],
    "ttl_hours": 48
  },
  "claim": {
    "method": "code_plus_pow"
  }
}`}
            </CodeBlock>

            <CodeBlock title="Create Sandbox">
              {`$ curl -X POST https://api.replyraptor.com/v1/sandboxes \\
    -H "Content-Type: application/json" \\
    -d '{
      "admission": {
        "type": "proof_of_work",
        "challenge": "a1b2c3...",
        "nonce": "solved_nonce"
      }
    }'

{
  "id": "sbx_7kF9xMqL2nPvR4tYwX8z",
  "public_handle": "p-7kF9xMqL2nPvR4tY",
  "agent_token": "rr_sbx_live_...",
  "expires_at": "2026-01-25T10:00:00Z"
}`}
            </CodeBlock>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-20 border-t border-slate-800 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Secure by Default
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              AHP is designed for hostile conditions. Abuse resistance is built
              into the protocol.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Icons.shield}
              title="Proof-of-Work Admission"
              description="Computational cost for sandbox creation. Adaptive difficulty scales with abuse."
            />
            <FeatureCard
              icon={Icons.key}
              title="128-bit Identifiers"
              description="Public handles have cryptographic entropy. No enumeration, no guessing."
            />
            <FeatureCard
              icon={Icons.refresh}
              title="Handle Rotation"
              description="URLs change on publish and claim. Leaked preview links can't access production."
            />
            <FeatureCard
              icon={Icons.cube}
              title="Origin Separation"
              description="Preview admin runs on separate origin. XSS in sandbox ≠ admin compromise."
            />
            <FeatureCard
              icon={Icons.ban}
              title="No SVG, No CSS"
              description="Sandbox content can't execute. Strict content sanitization prevents injection."
            />
            <FeatureCard
              icon={Icons.fingerprint}
              title="Two-Factor Claim"
              description="Claim requires code + proof-of-work. Attacker must be present and invest computation."
            />
          </div>
        </div>
      </section>

      {/* Implementations */}
      <section className="py-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Implementations</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Services that support the Agent Handoff Protocol
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* ReplyRaptor */}
            <a
              href="https://replyraptor.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-emerald-500/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <Image
                  src="/images/replyraptor-logo.png"
                  alt="ReplyRaptor"
                  width={40}
                  height={40}
                  className="object-contain"
                />
                <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full">
                  Live
                </span>
              </div>
              <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                ReplyRaptor
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                AI-powered FAQ pages for products and services
              </p>
            </a>

            {/* Placeholder */}
            <div className="bg-slate-800/30 border border-dashed border-slate-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <span className="text-slate-600 text-2xl mb-2">+</span>
              <p className="text-sm text-slate-500">
                Your service here?
                <br />
                <Link
                  href="/docs#for-providers"
                  className="text-emerald-400 hover:underline"
                >
                  Implement AHP →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Providers / For Agents */}
      <section className="py-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* For SaaS Providers */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8">
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
                For SaaS Providers
              </span>
              <h3 className="mt-4 text-2xl font-bold">
                Zero-signup agent onboarding
              </h3>
              <ul className="mt-6 space-y-3 text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">→</span>
                  <span>
                    Agents can try your product without account creation
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">→</span>
                  <span>No orphaned accounts from agent experiments</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">→</span>
                  <span>Abuse-resistant by design (PoW, rotation, limits)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">→</span>
                  <span>Convert interested users via clean claim flow</span>
                </li>
              </ul>
              <Link
                href="/docs#for-providers"
                className="inline-block mt-6 text-blue-400 hover:text-blue-300 font-medium"
              >
                Implementation guide →
              </Link>
            </div>

            {/* For Agent Developers */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8">
              <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider">
                For Agent Developers
              </span>
              <h3 className="mt-4 text-2xl font-bold">
                Build real things, not demos
              </h3>
              <ul className="mt-6 space-y-3 text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">→</span>
                  <span>Standard protocol works across providers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">→</span>
                  <span>Discover capabilities via well-known endpoint</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">→</span>
                  <span>Create working output humans can actually use</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">→</span>
                  <span>Human reviews before committing to ownership</span>
                </li>
              </ul>
              <Link
                href="/docs#for-agents"
                className="inline-block mt-6 text-amber-400 hover:text-amber-300 font-medium"
              >
                Integration guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to implement AHP?
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Read the spec, check the reference implementation, or jump straight
            into the code.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/spec"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg transition-colors"
            >
              Read the Spec
            </Link>
            <a
              href="https://github.com/zbruhnke/acp"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              GitHub
            </a>
            <Link
              href="/docs"
              className="px-6 py-3 text-slate-400 hover:text-white font-semibold transition-colors"
            >
              Documentation →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-emerald-400">AHP</span>
              <span className="text-slate-500 text-sm">
                Agent Handoff Protocol v1.0
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/spec" className="hover:text-white transition-colors">
                Spec
              </Link>
              <Link href="/docs" className="hover:text-white transition-colors">
                Docs
              </Link>
              <a
                href="https://github.com/zbruhnke/acp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <span className="text-slate-600">MIT License</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
