import type { Metadata } from 'next'
import Link from 'next/link'
import fs from 'fs'
import path from 'path'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export const metadata: Metadata = {
  title: 'AHP Specification v1.0 - Agent Handoff Protocol',
  description: 'The complete Agent Handoff Protocol specification for agent-to-human ownership transfer.',
}

function getSpecContent() {
  const filePath = path.join(process.cwd(), 'agent-handoff-protocol-v1-rc1')
  const content = fs.readFileSync(filePath, 'utf8')
  return content
}

const SectionLink = ({ id, title }: { id: string; title: string }) => (
  <a href={`#${id}`} className="block text-slate-400 hover:text-emerald-400 transition-colors py-1 text-sm">
    {title}
  </a>
)

export default function SpecPage() {
  const specContent = getSpecContent()

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <nav className="border-b border-slate-800 sticky top-0 bg-slate-950/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-mono font-bold text-emerald-400">AHP</span>
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-300">Specification</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/docs" className="text-sm text-slate-400 hover:text-white transition-colors">
              Docs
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

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                Contents
              </h3>
              <nav className="space-y-1">
                <div className="mb-3">
                  <span className="text-xs text-slate-500 uppercase">Protocol Core</span>
                  <SectionLink id="1-abstract" title="1. Abstract" />
                  <SectionLink id="2-terminology" title="2. Terminology" />
                  <SectionLink id="3-protocol-goals" title="3. Protocol Goals" />
                  <SectionLink id="4-protocol-non-goals" title="4. Non-Goals" />
                  <SectionLink id="5-sandbox-state-machine" title="5. State Machine" />
                </div>
                <div className="mb-3">
                  <span className="text-xs text-slate-500 uppercase">API Specification</span>
                  <SectionLink id="6-discovery" title="6. Discovery" />
                  <SectionLink id="7-sandbox-lifecycle" title="7. Sandbox Lifecycle" />
                </div>
                <div className="mb-3">
                  <span className="text-xs text-slate-500 uppercase">Security</span>
                  <SectionLink id="8-threat-model" title="8. Threat Model" />
                  <SectionLink id="9-security-invariants" title="9. Invariants" />
                  <SectionLink id="11-admission-control" title="11. Admission" />
                  <SectionLink id="15-handle-rotation" title="15. Handle Rotation" />
                  <SectionLink id="19-claim-flow-security" title="19. Claim Security" />
                </div>
                <div className="mb-3">
                  <span className="text-xs text-slate-500 uppercase">Implementation</span>
                  <SectionLink id="part-4-implementation-profile-replyraptor" title="ReplyRaptor Profile" />
                </div>
                <div className="mb-3">
                  <span className="text-xs text-slate-500 uppercase">Appendices</span>
                  <SectionLink id="appendix-a-example-flow" title="A: Example Flow" />
                  <SectionLink id="appendix-b-security-checklist" title="B: Checklist" />
                </div>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main>
            {/* Header */}
            <div className="mb-8 pb-8 border-b border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full">
                  v1.0.0-rc1
                </span>
                <span className="bg-amber-500/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full">
                  Release Candidate
                </span>
              </div>
              <p className="text-slate-400">
                The standard mechanism for AI agents to provision, populate, and hand off temporary workspaces to humans.
              </p>
            </div>

            {/* Markdown Content */}
            <article className="prose prose-invert prose-slate max-w-none
              prose-headings:scroll-mt-24
              prose-h1:text-3xl prose-h1:font-bold prose-h1:border-b prose-h1:border-slate-800 prose-h1:pb-4 prose-h1:mb-6
              prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-emerald-400
              prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
              prose-h4:text-lg prose-h4:font-semibold prose-h4:mt-6 prose-h4:mb-2
              prose-p:text-slate-300 prose-p:leading-relaxed
              prose-strong:text-white prose-strong:font-semibold
              prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-emerald-400 prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-700 prose-pre:rounded-lg prose-pre:overflow-x-auto
              prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:underline
              prose-ul:text-slate-300 prose-ol:text-slate-300
              prose-li:text-slate-300 prose-li:marker:text-slate-500
              prose-table:border-collapse prose-table:w-full prose-table:text-sm
              prose-thead:bg-slate-800/50
              prose-th:border prose-th:border-slate-700 prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:text-slate-200 prose-th:font-semibold
              prose-td:border prose-td:border-slate-700 prose-td:px-4 prose-td:py-2 prose-td:text-slate-300
              prose-tr:border-b prose-tr:border-slate-700
              prose-blockquote:border-l-emerald-500 prose-blockquote:bg-slate-800/30 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r
              prose-hr:border-slate-700
            ">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  // Add IDs to headings for anchor links
                  h1: ({ children, ...props }) => {
                    const id = children?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    return <h1 id={id} {...props}>{children}</h1>
                  },
                  h2: ({ children, ...props }) => {
                    const id = children?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    return <h2 id={id} {...props}>{children}</h2>
                  },
                  h3: ({ children, ...props }) => {
                    const id = children?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    return <h3 id={id} {...props}>{children}</h3>
                  },
                  h4: ({ children, ...props }) => {
                    const id = children?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    return <h4 id={id} {...props}>{children}</h4>
                  },
                }}
              >
                {specContent}
              </ReactMarkdown>
            </article>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-emerald-400">AHP</span>
              <span className="text-slate-500 text-sm">Agent Handoff Protocol v1.0</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
              <span className="text-slate-600">MIT License</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
