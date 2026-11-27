import { ImageResponse } from "next/og";

export const dynamic = "force-static";

const PAD = "#e5edd9";
const INK = "#1d2326";
const SOFT = "#435046";
const RED = "#b42d1a";
const GRID = "rgba(88,132,66,0.22)";

function Cell({ label, value, grow = 1 }: { label: string; value: string; grow?: number }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flexGrow: grow,
        padding: "12px 18px",
        borderRight: `2px solid ${INK}`,
      }}
    >
      <span style={{ fontSize: 15, letterSpacing: 3, color: SOFT }}>{label}</span>
      <span style={{ fontSize: 24, fontWeight: 700, marginTop: 4 }}>{value}</span>
    </div>
  );
}

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "48px 60px",
        background: PAD,
        backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
        color: INK,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", border: `3px solid ${INK}`, background: PAD }}>
        <Cell label="ENGINEER" value="YUBO ZHAO" grow={2} />
        <Cell label="PROGRAM" value="SOFTWARE ENG · WATERLOO" grow={3} />
        <Cell label="SHEET" value="01 OF 08" />
      </div>
      <div style={{ display: "flex", fontSize: 132, fontWeight: 800, letterSpacing: -3, marginTop: 36 }}>
        YUBO ZHAO
      </div>
      <div style={{ display: "flex", fontSize: 32, marginTop: 6, maxWidth: 900 }}>
        Software and ML systems that prove their own work before anyone has to trust it.
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", marginTop: "auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 22, color: SOFT, letterSpacing: 2 }}>IOAI 2025 · TEAM CANADA</span>
          <span style={{ fontSize: 22, color: SOFT, letterSpacing: 2 }}>FTC WORLDS · 2ND GLOBALLY, 2024</span>
        </div>
        <span
          style={{
            display: "flex",
            marginLeft: "auto",
            padding: "6px 18px",
            border: `4px solid ${RED}`,
            color: RED,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 4,
            transform: "rotate(-6deg)",
          }}
        >
          BLOCKED
        </span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
