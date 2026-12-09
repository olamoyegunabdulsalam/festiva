import React from "react";
import { siteHost } from "../lib/brand.js";
// Baked into the card itself, so it appears in every downloaded/shared PNG. Needs the parent to set containerType: 'inline-size'.
const INK = {
  light: { word: "#1F2A5A", url: "#4A5578", line: "#1F2A5A" },
  dark: { word: "#FFD43B", url: "#FFFFFF", line: "#FFD43B" },
};
const u = (v) => `${v / 4}cqw`;
export default function Signature({ tone = "dark", bottom = 11, inset = 0 }) {
  const c = INK[tone] || INK.dark,
    dark = tone === "dark";
  const halo = dark
    ? "0 1px 6px rgba(10,5,30,.8)"
    : "0 1px 4px rgba(255,255,255,.6)";
  const rule = (dir) => (
    <span
      aria-hidden="true"
      style={{
        display: "block",
        width: u(26),
        height: 1,
        opacity: 0.55,
        background: `linear-gradient(${dir},transparent,${c.line})`,
      }}
    />
  );
  return (
    <div
      aria-label="Made with Festiva"
      style={{
        position: "absolute",
        left: u(inset),
        right: u(inset),
        bottom: u(inset),
        paddingTop: u(18),
        paddingBottom: u(bottom),
        borderRadius: inset ? `0 0 ${u(13)} ${u(13)}` : 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: u(1.5),
        pointerEvents: "none",
        background: dark
          ? "linear-gradient(to top, rgba(8,4,24,.7) 0%, rgba(8,4,24,.5) 55%, rgba(8,4,24,0) 100%)"
          : "none",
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
          opacity: dark ? 1 : 0.85,
          textShadow: halo,
        }}
      >
        {siteHost()}
      </span>
    </div>
  );
}
