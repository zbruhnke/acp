import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET() {
  // Load JetBrains Mono font for ASCII art
  const fontData = await fetch(
    new URL('https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPVmUsaaDhw.woff2')
  ).then((res) => res.arrayBuffer())

  // Pad all lines to same length for consistent rendering
  const lines = [
    " █████╗ ██╗  ██╗██████╗",
    "██╔══██╗██║  ██║██╔══██╗",
    "███████║███████║██████╔╝",
    "██╔══██║██╔══██║██╔═══╝",
    "██║  ██║██║  ██║██║",
    "╚═╝  ╚═╝╚═╝  ╚═╝╚═╝",
  ];
  const maxLen = Math.max(...lines.map((l) => l.length));
  const asciiArt = lines.map((l) => l.padEnd(maxLen)).join("\n");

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
            color: '#34d399',
            fontSize: '32px',
            lineHeight: 1.1,
            fontFamily: 'JetBrains Mono',
            letterSpacing: '-0.05em',
            margin: 0,
          }}
        >
          {asciiArt}
        </pre>

        {/* Title */}
        <div
          style={{
            marginTop: 40,
            fontSize: 64,
            fontWeight: 700,
            color: 'white',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          Agent Handoff Protocol
        </div>

        {/* Subtitle */}
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            color: '#94a3b8',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          The open protocol for agent-to-human ownership transfer.
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 12,
            fontSize: 24,
            color: 'white',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          Agents build. Humans claim. No signup.
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'JetBrains Mono',
          data: fontData,
          style: 'normal',
        },
      ],
    }
  )
}
