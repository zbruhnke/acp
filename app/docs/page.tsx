import type { Metadata } from 'next'
import Link from 'next/link'

const Icons = {
  bolt: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  server: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
    </svg>
  ),
  terminal: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
}

export const metadata: Metadata = {
  title: 'Documentation - Agent Handoff Protocol',
  description: 'Documentation and API reference for implementing the Agent Handoff Protocol.',
}

const EndpointCard = ({
  method,
  path,
  title,
  description,
  auth = false,
}: {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  path: string
  title: string
  description: string
  auth?: boolean
}) => {
  const methodColors = {
    GET: 'bg-emerald-500/20 text-emerald-400',
    POST: 'bg-blue-500/20 text-blue-400',
    PATCH: 'bg-amber-500/20 text-amber-400',
    DELETE: 'bg-red-500/20 text-red-400',
  }

  return (
    <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/50 transition-colors">
      <div className="flex items-start gap-3">
        <span className={`text-xs font-mono font-bold px-2 py-1 rounded ${methodColors[method]}`}>
          {method}
        </span>
        <div className="flex-1 min-w-0">
          <code className="text-sm text-slate-300 font-mono">{path}</code>
          <h3 className="font-semibold text-white mt-1">{title}</h3>
          <p className="text-sm text-slate-400 mt-1">{description}</p>
          {auth && (
            <span className="inline-flex items-center gap-1 text-xs text-amber-400 mt-2">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Requires agent token
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

const QuickstartStep = ({
  number,
  title,
  code,
}: {
  number: number
  title: string
  code: string
}) => (
  <div className="relative pl-8 pb-8 border-l border-slate-700 last:border-l-0 last:pb-0">
    <div className="absolute -left-3 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-xs font-bold text-slate-950">
      {number}
    </div>
    <h3 className="font-semibold text-white mb-3">{title}</h3>
    <pre className="bg-slate-900 border border-slate-700 rounded-lg p-4 overflow-x-auto">
      <code className="text-sm text-slate-300 font-mono">{code}</code>
    </pre>
  </div>
)

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <nav className="border-b border-slate-800 sticky top-0 bg-slate-950/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-mono font-bold text-emerald-400">AHP</span>
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300">Documentation</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/spec" className="text-sm text-slate-400 hover:text-white transition-colors">
              Spec
            </Link>
            <a
              href="https://github.com/zbruhnke/ahp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Documentation</h1>
          <p className="text-xl text-slate-400">
            Everything you need to implement AHP in your service or integrate it into your agent.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          <Link
            href="#quickstart"
            className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-emerald-500/50 transition-colors group"
          >
            <div className="text-emerald-400 mb-3">{Icons.bolt}</div>
            <h2 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">Quickstart</h2>
            <p className="text-sm text-slate-400 mt-2">Get started in 5 minutes</p>
          </Link>
          <Link
            href="#for-providers"
            className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-blue-500/50 transition-colors group"
          >
            <div className="text-blue-400 mb-3">{Icons.server}</div>
            <h2 className="font-semibold text-white group-hover:text-blue-400 transition-colors">For Providers</h2>
            <p className="text-sm text-slate-400 mt-2">Implement AHP in your SaaS</p>
          </Link>
          <Link
            href="#for-agents"
            className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-amber-500/50 transition-colors group"
          >
            <div className="text-amber-400 mb-3">{Icons.terminal}</div>
            <h2 className="font-semibold text-white group-hover:text-amber-400 transition-colors">For Agents</h2>
            <p className="text-sm text-slate-400 mt-2">Integrate AHP into your agent</p>
          </Link>
        </div>

        {/* Quickstart */}
        <section id="quickstart" className="mb-20">
          <h2 className="text-2xl font-bold mb-6">Quickstart</h2>
          <p className="text-slate-400 mb-8">
            Here's how an agent creates a sandbox, populates it, and hands it off to a human.
          </p>

          <div className="space-y-0">
            <QuickstartStep
              number={1}
              title="Get a proof-of-work challenge"
              code={`curl https://api.replyraptor.com/v1/sandboxes/challenge

# Response:
{
  "challenge": "a1b2c3d4e5f6...",
  "difficulty": 20,
  "algorithm": "sha256_leading_zeros",
  "expires_at": "2026-01-23T10:05:00Z"
}`}
            />
            <QuickstartStep
              number={2}
              title="Solve the challenge and create a sandbox"
              code={`curl -X POST https://api.replyraptor.com/v1/sandboxes \\
  -H "Content-Type: application/json" \\
  -d '{
    "admission": {
      "type": "proof_of_work",
      "challenge": "a1b2c3d4e5f6...",
      "nonce": "solved_nonce_value"
    }
  }'

# Response includes agent_token for subsequent requests`}
            />
            <QuickstartStep
              number={3}
              title="Create content in the sandbox"
              code={`curl -X POST https://api.replyraptor.com/v1/faqs \\
  -H "Authorization: Bearer {agent_token}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Product FAQ",
    "questions": [
      {
        "question": "What is this product?",
        "answer": "A helpful tool for..."
      }
    ]
  }'`}
            />
            <QuickstartStep
              number={4}
              title="Publish and get the claim code"
              code={`# Publish the FAQ
curl -X POST https://api.replyraptor.com/v1/faqs/{faq_id}/publish \\
  -H "Authorization: Bearer {agent_token}"

# Initiate claim
curl -X POST https://api.replyraptor.com/v1/sandboxes/{sandbox_id}/claim \\
  -H "Authorization: Bearer {agent_token}"

# Response includes claim code + PoW challenge for verification:
{
  "claim": {
    "code": "RAPTOR-ABCD-EFGH-IJKL-MNOP",
    "url": "https://replyraptor.com/claim",
    "pow_challenge": {
      "challenge": "...",
      "difficulty": 20
    }
  }
}`}
            />
          </div>
        </section>

        {/* For Providers */}
        <section id="for-providers" className="mb-20">
          <h2 className="text-2xl font-bold mb-6">For SaaS Providers</h2>
          <p className="text-slate-400 mb-8">
            Implementing AHP allows AI agents to create real value in your product without requiring browser-based signup.
          </p>

          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-white mb-4">Implementation Checklist</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5">□</span>
                <div>
                  <span className="text-white">Discovery endpoint</span>
                  <p className="text-sm text-slate-400">Serve <code className="bg-slate-700 px-1 rounded">/.well-known/agent-access</code> with your capabilities</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5">□</span>
                <div>
                  <span className="text-white">Admission control</span>
                  <p className="text-sm text-slate-400">Implement proof-of-work or equivalent (rate limiting alone is insufficient)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5">□</span>
                <div>
                  <span className="text-white">Sandbox lifecycle</span>
                  <p className="text-sm text-slate-400">Create, extend, publish, and delete sandboxes with proper state transitions</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5">□</span>
                <div>
                  <span className="text-white">Handle rotation</span>
                  <p className="text-sm text-slate-400">Rotate public handles on publish AND claim (mandatory)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5">□</span>
                <div>
                  <span className="text-white">Two-factor claim</span>
                  <p className="text-sm text-slate-400">Require code + proof-of-work for ownership transfer (no PII required)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5">□</span>
                <div>
                  <span className="text-white">Content restrictions</span>
                  <p className="text-sm text-slate-400">No SVG, no custom CSS, no raw HTML, https URLs only</p>
                </div>
              </li>
            </ul>
          </div>

          <p className="text-slate-400">
            Read the <Link href="/spec#part-3" className="text-emerald-400 hover:underline">Security Considerations</Link> section
            of the spec carefully. Non-compliant implementations MUST NOT claim AHP compatibility.
          </p>
        </section>

        {/* For Agents */}
        <section id="for-agents" className="mb-20">
          <h2 className="text-2xl font-bold mb-6">For Agent Developers</h2>
          <p className="text-slate-400 mb-8">
            AHP-compatible services let your agent create real, working output that humans can claim and own.
          </p>

          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-white mb-4">Integration Pattern</h3>
            <ol className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold">1.</span>
                <div>
                  <span className="text-white font-medium">Discover</span> — Fetch <code className="bg-slate-700 px-1 rounded">/.well-known/agent-access</code> to check AHP support and get endpoints
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold">2.</span>
                <div>
                  <span className="text-white font-medium">Solve</span> — Get and solve the proof-of-work challenge (typically ~1 second)
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold">3.</span>
                <div>
                  <span className="text-white font-medium">Build</span> — Create content using the agent token. The sandbox has a 48-hour TTL.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold">4.</span>
                <div>
                  <span className="text-white font-medium">Hand off</span> — Show the human the published URL. If they approve, initiate the claim and give them the code.
                </div>
              </li>
            </ol>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6">
            <h3 className="font-semibold text-amber-400 mb-2">Important: Handle Rotation</h3>
            <p className="text-slate-400">
              Public handles change on publish and claim. Always use the latest handle from API responses.
              Previous URLs become invalid (404) after rotation.
            </p>
          </div>
        </section>

        {/* API Reference */}
        <section id="api-reference" className="mb-20">
          <h2 className="text-2xl font-bold mb-6">API Reference</h2>
          <p className="text-slate-400 mb-8">
            Complete API reference for ReplyRaptor's AHP implementation.
          </p>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-300 mt-8 mb-4">Admission</h3>
            <EndpointCard
              method="GET"
              path="/v1/sandboxes/challenge"
              title="Get proof-of-work challenge"
              description="Returns a challenge that must be solved before creating a sandbox. Difficulty is adaptive."
            />

            <h3 className="text-lg font-semibold text-slate-300 mt-8 mb-4">Sandbox Lifecycle</h3>
            <EndpointCard
              method="POST"
              path="/v1/sandboxes"
              title="Create sandbox"
              description="Creates a new sandbox after validating proof-of-work solution."
            />
            <EndpointCard
              method="GET"
              path="/v1/sandboxes/{sandboxId}"
              title="Get sandbox status"
              description="Returns current sandbox status, TTL, and resource counts."
              auth
            />
            <EndpointCard
              method="POST"
              path="/v1/sandboxes/{sandboxId}/extend"
              title="Extend sandbox TTL"
              description="Extends the sandbox expiration by up to 24 hours. Maximum 2 extensions."
              auth
            />
            <EndpointCard
              method="DELETE"
              path="/v1/sandboxes/{sandboxId}"
              title="Delete sandbox"
              description="Immediately and permanently deletes the sandbox and all content."
              auth
            />

            <h3 className="text-lg font-semibold text-slate-300 mt-8 mb-4">FAQ Content</h3>
            <EndpointCard
              method="POST"
              path="/v1/faqs"
              title="Create FAQ"
              description="Creates a new FAQ in the sandbox. Content restrictions enforced."
              auth
            />
            <EndpointCard
              method="GET"
              path="/v1/faqs/{faqId}"
              title="Get FAQ"
              description="Returns FAQ details including all questions."
              auth
            />
            <EndpointCard
              method="PATCH"
              path="/v1/faqs/{faqId}"
              title="Update FAQ"
              description="Updates FAQ title, description, or settings."
              auth
            />
            <EndpointCard
              method="POST"
              path="/v1/faqs/{faqId}/questions"
              title="Add questions (bulk)"
              description="Adds multiple questions to an FAQ in one request."
              auth
            />
            <EndpointCard
              method="POST"
              path="/v1/faqs/{faqId}/publish"
              title="Publish FAQ"
              description="Makes the FAQ publicly accessible. Handle rotates on publish."
              auth
            />

            <h3 className="text-lg font-semibold text-slate-300 mt-8 mb-4">Preview & Claim</h3>
            <EndpointCard
              method="POST"
              path="/v1/sandboxes/{sandboxId}/preview"
              title="Generate preview session"
              description="Creates URLs for human preview. Exchange requires human click."
              auth
            />
            <EndpointCard
              method="POST"
              path="/v1/sandboxes/{sandboxId}/claim"
              title="Initiate claim"
              description="Generates claim code for ownership transfer. Human must confirm via email."
              auth
            />
          </div>
        </section>

        {/* Error Codes */}
        <section id="errors" className="mb-20">
          <h2 className="text-2xl font-bold mb-6">Error Codes</h2>
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Code</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                <tr><td className="px-4 py-3 font-mono text-emerald-400">admission_required</td><td className="px-4 py-3 text-slate-300">Proof-of-work challenge must be solved</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">admission_invalid</td><td className="px-4 py-3 text-slate-300">Challenge solution is incorrect</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">admission_expired</td><td className="px-4 py-3 text-slate-300">Challenge has expired (get a new one)</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">sandbox_not_found</td><td className="px-4 py-3 text-slate-300">Sandbox does not exist or was deleted</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">sandbox_expired</td><td className="px-4 py-3 text-slate-300">Sandbox TTL has elapsed</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">sandbox_claimed</td><td className="px-4 py-3 text-slate-300">Sandbox has already been claimed</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">content_rejected</td><td className="px-4 py-3 text-slate-300">Content violates restrictions (SVG, CSS, etc.)</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">faq_limit_exceeded</td><td className="px-4 py-3 text-slate-300">Maximum FAQs per sandbox reached</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">invalid_token</td><td className="px-4 py-3 text-slate-300">Agent token is invalid or malformed</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">token_expired</td><td className="px-4 py-3 text-slate-300">Agent token has expired</td></tr>
                <tr><td className="px-4 py-3 font-mono text-emerald-400">rate_limited</td><td className="px-4 py-3 text-slate-300">Too many requests, check Retry-After header</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-emerald-400">AHP</span>
              <span className="text-slate-500 text-sm">Agent Handoff Protocol v1.0</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/spec" className="hover:text-white transition-colors">Spec</Link>
              <span className="text-slate-600">MIT License</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
