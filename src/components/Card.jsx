import React, { forwardRef } from "react";
import { nyYear } from "../lib/season.js";
import { asset } from "../lib/assets.js";
import Signature from "./Signature.jsx";
import Signature from "./Signature.jsx";
const santaUrl = asset("santa") || asset("santa-default");
const T = {
  "elegant-christmas": {
    a: "#6e0d1c",
    b: "#c1121f",
    ink: "#4a0f19",
    paper: "#fff8ec",
    gold: "#f6cd62",
    art: "santa",
    head: "Merry Christmas",
  },
  "christmas-celebration": {
    a: "#08392b",
    b: "#14805b",
    ink: "#0b2e24",
    paper: "#fff8ec",
    gold: "#f6cd62",
    art: "santa",
    head: "Merry Christmas",
  },
  "minimal-christmas": {
    a: "#efe3d2",
    b: "#d9c3a5",
    ink: "#2d2420",
    paper: "#fffdf8",
    gold: "#b8893a",
    art: "santa",
    head: "Merry Christmas",
  },
  "elegant-newyear": {
    a: "#070720",
    b: "#2a0f4a",
    ink: "#1b1030",
    paper: "#fff8ec",
    gold: "#ffcf5c",
    art: "fw",
    head: "Happy New Year",
  },
  "celebration-newyear": {
    a: "#3a0f5e",
    b: "#e0307a",
    ink: "#3a0f3e",
    paper: "#fff8ec",
    gold: "#ffe08a",
    art: "fw",
    head: "Happy New Year",
  },
  "halloween-night": {
    a: "#1a0a2e",
    b: "#ff7a18",
    ink: "#2a1235",
    paper: "#fff3e0",
    gold: "#ffb347",
    art: "pumpkin",
    head: "Happy Halloween",
  },
  "ramadan-kareem": {
    a: "#04201f",
    b: "#14806f",
    ink: "#06302c",
    paper: "#fff9e8",
    gold: "#f6cd62",
    art: "moon",
    head: "Ramadan Kareem",
  },
  "everyday-stars": {
    a: "#0a0c24",
    b: "#4b3cff",
    ink: "#1b1442",
    paper: "#fff8ec",
    gold: "#ffcf5c",
    art: "stars",
    head: "Thinking of You",
  },
  "valentine-love": {
    a: "#4a0d2c",
    b: "#ff4d8d",
    ink: "#5a0f33",
    paper: "#fff5f8",
    gold: "#ffd1e2",
    art: "heart",
    head: "Be Mine",
  },
};
const dots = Array.from({ length: 34 }, (_, i) => [
  (i * 71) % 400,
  (i * 53) % 330,
  1 + (i % 4) * 0.8,
]);
const Burst = ({ x, y, c }) => (
  <g stroke={c} strokeWidth="2.2" strokeLinecap="round">
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * 6.283;
      return (
        <line
          key={i}
          x1={x + Math.cos(a) * 8}
          y1={y + Math.sin(a) * 8}
          x2={x + Math.cos(a) * 26}
          y2={y + Math.sin(a) * 26}
        />
      );
    })}
    <circle cx={x} cy={y} r="3" fill={c} stroke="none" />
  </g>
);
const Heart = ({ x, y, s = 1, c }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -6C-12 -22 -26 -4 0 14C26 -4 12 -22 0 -6Z"
    fill={c}
  />
);
function Art({ k, t }) {
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      {dots.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="#fff"
          opacity={k === "santa" ? 0.75 : 0.35}
        />
      ))}
      {k === "santa" && (
        <>
          <path
            d="M0 450Q120 405 220 440T400 425V500H0Z"
            fill="#fff"
            opacity=".95"
          />
          <path d="M0 478Q150 440 400 470V500H0Z" fill="#e7eefc" />
          <image
            href={santaUrl}
            x="112"
            y="338"
            width="176"
            height="164"
            preserveAspectRatio="xMidYMax meet"
          />
          <path
            d="M18 70l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z"
            fill={t.gold}
          />
          <path
            d="M372 392l3 7 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1z"
            fill={t.gold}
          />
        </>
      )}
      {k === "fw" && (
        <>
          <Burst x={64} y={410} c={t.gold} />
          <Burst x={336} y={398} c="#ff7ac0" />
          <Burst x={200} y={452} c="#7fd6ff" />
          <Burst x={110} y={470} c="#ffffff" />
          <Burst x={300} y={474} c={t.gold} />
          <text
            x="200"
            y="448"
            textAnchor="middle"
            fontFamily="Fraunces,serif"
            fontWeight="800"
            fontSize="58"
            fill={t.gold}
          >
            {nyYear()}
          </text>
        </>
      )}
      {k === "pumpkin" && (
        <>
          <circle cx="318" cy="396" r="34" fill="#ffb347" opacity=".95" />
          <path
            d="M60 410q8-14 18 0q8-14 18 0q-14 6-18 20q-4-14-18-20zM300 440q8-14 18 0q8-14 18 0q-14 6-18 20q-4-14-18-20z"
            fill="#07030c"
          />
          <path d="M0 470Q200 440 400 468V500H0Z" fill="#07030c" />
          {[
            [90, 458, 1],
            [200, 466, 1.35],
            [312, 460, 0.9],
          ].map(([x, y, sc]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${sc})`}>
              <ellipse rx="30" ry="24" fill="#ff7a18" />
              <path
                d="M0 -22c-1-8 5-11 10-9"
                stroke="#3b8f3b"
                strokeWidth="5"
                fill="none"
              />
              <path
                d="M-16 -6l8-9 7 9zM2 -6l7-9 9 9zM-15 6q15 12 30 0z"
                fill="#ffe14d"
              />
            </g>
          ))}
        </>
      )}
      {k === "moon" && (
        <>
          <path
            d="M338 372a34 34 0 1 0 18 52 27 27 0 0 1-18-52z"
            fill={t.gold}
          />
          <g fill="#031412">
            <path d="M0 500V450a60 60 0 0 1 120 0v50zM160 500v-64a40 40 0 0 1 80 0v64zM280 500v-40a50 50 0 0 1 100 0v40z" />
            <rect x="144" y="400" width="10" height="100" />
            <rect x="246" y="408" width="10" height="92" />
            <rect x="0" y="470" width="400" height="30" />
          </g>
          <path
            d="M60 392l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z"
            fill="#fff3c4"
          />
        </>
      )}
      {k === "stars" && (
        <>
          <path d="M0 478Q200 436 400 470V500H0Z" fill="#14185a" />
          {[
            [70, 420, 1.2],
            [200, 440, 1.8],
            [330, 410, 1.1],
            [130, 462, 0.7],
            [280, 468, 0.8],
          ].map(([x, y, sc]) => (
            <path
              key={x}
              transform={`translate(${x} ${y}) scale(${sc})`}
              d="M0 -14Q2 -2 14 0Q2 2 0 14Q-2 2 -14 0Q-2 -2 0 -14Z"
              fill={t.gold}
            />
          ))}
        </>
      )}
      {k === "heart" && (
        <>
          <Heart x={200} y={430} s={3.2} c="#ff2e75" />
          <Heart x={92} y={450} s={1.6} c={t.gold} />
          <Heart x={312} y={440} s={2} c="#ff9fc3" />
          <Heart x={52} y={400} s={0.9} c="#fff" />
          <Heart x={352} y={394} s={1.1} c={t.gold} />
        </>
      )}
    </svg>
  );
}
const Card = forwardRef(({ g, template }, ref) => {
  const t = T[template] || T["elegant-christmas"];
  return (
    <div
      ref={ref}
      style={{
        aspectRatio: "4/5",
        width: "100%",
        maxWidth: 400,
        background: `radial-gradient(circle at 20% 0%,${t.b},${t.a} 70%)`,
        borderRadius: 22,
        position: "relative",
        overflow: "hidden",
        containerType: "inline-size",
        boxShadow: "0 25px 60px #0007",
      }}
    >
      <Art k={t.art} t={t} />
      <div
        style={{
          position: "absolute",
          inset: 9,
          border: `2px solid ${t.gold}`,
          borderRadius: 15,
          boxShadow: `inset 0 0 0 4px ${t.a}, inset 0 0 0 5px ${t.gold}88`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "7% 8% 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "Fraunces,serif",
            fontStyle: "italic",
            color: t.gold,
            fontSize: "clamp(28px,9vw,38px)",
            lineHeight: 1,
            margin: "2% 0 5%",
            textShadow: "0 2px 12px #0006",
          }}
        >
          {t.head}
        </p>
        <div
          style={{
            background: t.paper,
            color: t.ink,
            borderRadius: 16,
            padding: "5% 6%",
            width: "100%",
            boxShadow: `0 10px 30px #0005, 0 0 0 3px ${t.gold}66`,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -9,
              left: "50%",
              transform: "translateX(-50%)",
              background: t.gold,
              color: t.a,
              fontSize: 9,
              letterSpacing: ".25em",
              fontWeight: 700,
              padding: "3px 12px",
              borderRadius: 99,
            }}
          >
            FESTIVA
          </div>
          <p
            style={{
              fontFamily: "Fraunces,serif",
              fontWeight: 800,
              fontSize: 21,
              margin: "6px 0",
            }}
          >
            Dear {g.recipient},
          </p>
          <p
            style={{
              whiteSpace: "pre-line",
              fontSize: 13.5,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            {g.message}
          </p>
          <p
            style={{
              fontFamily: "Fraunces,serif",
              fontStyle: "italic",
              fontSize: 17,
              marginTop: 10,
            }}
          >
            With love, {g.sender}
          </p>
        </div>
      </div>
      <Signature
        tone={t.art === "santa" ? "light" : "dark"}
        inset={11}
        bottom={7}
      />
    </div>
  );
});
export default Card;
