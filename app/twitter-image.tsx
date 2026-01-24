import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'ACP - Agent Claim Protocol'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#020617',
          fontFamily: 'monospace',
        }}
      >
        {/* ASCII Logo */}
        <pre
          style={{
            color: '#10b981',
            fontSize: 28,
            lineHeight: 1.1,
            margin: 0,
            fontFamily: 'monospace',
            letterSpacing: '-0.05em',
          }}
        >
{` █████╗  ██████╗██████╗
██╔══██╗██╔════╝██╔══██╗
███████║██║     ██████╔╝
██╔══██║██║     ██╔═══╝
██║  ██║╚██████╗██║
╚═╝  ╚═╝ ╚═════╝╚═╝     `}
        </pre>

        {/* Title */}
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            fontWeight: 700,
            color: 'white',
            marginTop: 40,
            letterSpacing: '-0.02em',
          }}
        >
          Agent Claim Protocol
        </div>

        {/* Tagline */}
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            color: '#94a3b8',
            marginTop: 20,
          }}
        >
          The open protocol for agent-to-human ownership transfer
        </div>

        {/* Subtagline */}
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            color: 'white',
            marginTop: 12,
          }}
        >
          Agents build. Humans claim. No signup.
        </div>

        {/* Version badge */}
        <div
          style={{
            display: 'flex',
            marginTop: 40,
            gap: 12,
          }}
        >
          <div
            style={{
              display: 'flex',
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              color: '#10b981',
              fontSize: 16,
              padding: '8px 16px',
              borderRadius: 20,
              border: '1px solid rgba(16, 185, 129, 0.3)',
            }}
          >
            v1.0.0-rc1
          </div>
          <div
            style={{
              display: 'flex',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              color: '#10b981',
              fontSize: 16,
              padding: '8px 16px',
              borderRadius: 20,
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}
          >
            Open Spec
          </div>
          <div
            style={{
              display: 'flex',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              color: '#10b981',
              fontSize: 16,
              padding: '8px 16px',
              borderRadius: 20,
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}
          >
            MIT License
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
