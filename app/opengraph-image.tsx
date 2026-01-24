import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "AHP - Agent Handoff Protocol";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Load font at build time
const fontPath = new URL("./JetBrainsMono-Regular.ttf", import.meta.url);
const fontData = fetch(fontPath).then((res) => res.arrayBuffer());

export default async function Image() {
  const font = await fontData;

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#020617",
        }}
      >
        {/* ASCII Logo */}
        <pre
          style={{
            color: "#34d399",
            fontSize: "32px",
            lineHeight: 1.1,
            fontFamily: "JetBrains Mono",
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
            color: "white",
          }}
        >
          Agent Handoff Protocol
        </div>

        {/* Subtitle */}
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            color: "#94a3b8",
          }}
        >
          The open protocol for agent-to-human ownership transfer.
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 12,
            fontSize: 24,
            color: "white",
          }}
        >
          Agents build. Humans claim. No signup.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "JetBrains Mono",
          data: font,
          style: "normal",
        },
      ],
    }
  );
}
