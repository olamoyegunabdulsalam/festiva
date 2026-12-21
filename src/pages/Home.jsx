import { FestivalLinks } from './Festival.jsx'
import React from "react";
import { Link } from "react-router-dom";
import Countdown from "../components/Countdown.jsx";
import Reflection from "../components/Reflection.jsx";
import { Challenge } from "../components/Challenge.jsx";
import Card from "../components/Card.jsx";
import { lagosNow } from "../lib/season.js";
import { compose } from "../lib/greeting.js";
const WISH = [
  "Peace",
  "Joy",
  "Love",
  "Laughter",
  "Family",
  "Gratitude",
  "Hope",
  "Togetherness",
];
export default function Home({ season }) {
  const today = lagosNow().iso,
    sample = {
      recipient: "Mama",
      sender: "Ade",
      message: compose(season.occasion, "heartfelt", ""),
    };
  return (
    <div className="space-y-12">
      {/* CHANGED: grid-cols-1 + min-w-0 on both children */}
      <section className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 items-center py-6">
        <div className="min-w-0">
          <h1 className="font-serif font-extrabold text-4xl sm:text-7xl leading-[1.02] break-words">
            {season.hero.title.split(" ").map((w, i) => (
              <span
                key={i}
                className="inline-block mr-3"
                style={{
                  animation: `pop .7s ${0.15 * i}s cubic-bezier(.3,1.4,.5,1) both`,
                  color: i % 2 ? "var(--accent)" : "inherit",
                }}
              >
                {w}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-lg text-lg opacity-85">{season.hero.sub}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link className="btn btn-p" to="/create">
              {season.hero.cta}
            </Link>
            <Link className="btn" to="/daily">
              Today’s Reflection
            </Link>
          </div>
        </div>
        <div
          className="floaty justify-self-center w-full max-w-[340px] min-w-0"
          style={{ "--r": "3deg" }}
        >
          <Card g={sample} template={season.templates[0]} />
        </div>
      </section>

      <div
        className="overflow-hidden -mx-4 py-3 border-y border-[color-mix(in_srgb,var(--fg)_15%,transparent)]"
        aria-hidden="true"
      >
        <div className="marq font-serif italic text-3xl text-[var(--gold-text)]">
          {[...WISH, ...WISH].map((w, i) => (
            <span key={i}>{w} ✦</span>
          ))}
        </div>
      </div>

      <Countdown season={season} />

      {/* CHANGED: grid-cols-1 + min-w-0 on both children */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="min-w-0">
          <h2 className="font-serif text-2xl mb-3">Daily Season Reflection</h2>
          <Reflection date={today} />
        </div>
        <div className="min-w-0 pt-0 md:pt-11">
          <Challenge date={today} />
        </div>
      </section>

      <section className="card"><FestivalLinks label="Greeting cards and wishes for every celebration" /></section>

      <section className="card text-center py-10">
        <div className="text-5xl floaty mb-2">
          {season.key === "valentine" ? "💌" : "🎁"}
        </div>
        <h2 className="font-serif text-3xl">Make someone’s day</h2>
        <p className="my-3 opacity-85">
          Create a personalised card in a minute, then download it or share a
          link.
        </p>
        <Link className="btn btn-p" to="/create">
          Create a Greeting
        </Link>{" "}
        <Link className="btn" to="/daily">
          Previous reflections
        </Link>
      </section>
    </div>
  );
}
