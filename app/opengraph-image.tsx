import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'ACP - Agent Claim Protocol'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  const jetbrainsMonoData = await fetch(
    new URL('https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Regular.ttf')
  ).then((res) => res.arrayBuffer())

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
          fontFamily: 'JetBrains Mono',
        }}
      >
        {/* ASCII Logo */}
        <pre
          style={{
            color: '#10b981',
            fontSize: 32,
            lineHeight: 1.15,
            margin: 0,
            fontFamily: 'JetBrains Mono',
            whiteSpace: 'pre',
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
            fontFamily: 'JetBrains Mono',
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
            fontFamily: 'JetBrains Mono',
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
            fontFamily: 'JetBrains Mono',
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
              fontFamily: 'JetBrains Mono',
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
              fontFamily: 'JetBrains Mono',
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
              fontFamily: 'JetBrains Mono',
            }}
          >
            MIT License
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'JetBrains Mono',
          data: jetbrainsMonoData,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  )
}
