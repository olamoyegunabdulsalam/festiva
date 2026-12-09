import React from 'react'
// Festiva signature: a small designer's-mark footer that lives INSIDE the card, so it is baked into every
// downloaded / shared PNG. Everything is sized in cqw (container width), so it scales with any card size.
// The parent card must set `containerType: 'inline-size'`.
// tone 'light' = card bottom is light (deep purple ink); 'dark' = card bottom is dark/colourful (soft lavender ink).
const INK = {
  light: { word: "#1F2A5A", url: "#4A5578", line: "#1F2A5A" },
  dark: { word: "#FFD43B", url: "#FFFFFF", line: "#FFD43B" },
};
const u = v => `${v / 4}cqw` // design on a 400px canvas
export default function Signature({ tone = 'dark', bottom = 15 }) {
  const c = INK[tone] || INK.dark, halo = tone === 'dark' ? '0 1px 6px rgba(10,5,30,.55)' : '0 1px 4px rgba(255,255,255,.6)'
  const rule = dir => <span aria-hidden="true" style={{ display: 'block', width: u(26), height: 1, opacity: .55, background: `linear-gradient(${dir},transparent,${c.line})` }} />
  return (
    <div
      aria-label="Made with Festiva"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        paddingTop: u(12),
        paddingBottom: u(bottom),
        background:
          tone === "dark"
            ? "linear-gradient(to top, rgba(8,4,24,.7) 0%, rgba(8,4,24,.5) 55%, rgba(8,4,24,0) 100%)"
            : "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: u(1.5),
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: u(7) }}>
        {rule("to right")}
        <span
          style={{
            fontFamily: '"Playfair Display",Georgia,serif',
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: u(15),
            lineHeight: 1,
            letterSpacing: ".06em",
            color: c.word,
            textShadow: halo,
          }}
        >
          Festiva
        </span>
        {rule("to left")}
      </div>
      <span
        style={{
          fontFamily: '"Space Grotesk",system-ui,sans-serif',
          fontWeight: 500,
          fontSize: u(6.5),
          lineHeight: 1,
          letterSpacing: ".14em",
          color: c.url,
          opacity: tone === "dark" ? 0.8 : 0.72,
          textShadow: halo,
        }}
      >
        festiva-a.vercel.app
      </span>
    </div>
  );
}
