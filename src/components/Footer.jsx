import React from "react";
import { Link } from "react-router-dom";
import { FESTIVALS } from "../seo/data.js";
import { SUPPORT_URL, PORTFOLIO_URL } from "../config.js";
// Burgundy footer, identical in every season. Every link points to a page that exists. Buy Me a Coffee appears only when its address is configured.
export default function Footer() {
  return (
    <footer className="site-ftr">
      <div className="ftr-in">
        <div className="ftr-grid">
          <nav aria-label="Explore">
            <h2 className="ftr-h">Explore</h2>
            <ul className="ftr-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/daily">Daily</Link>
              </li>
              <li>
                <Link to="/festivals">Wishes</Link>
              </li>
              <li>
                <Link to="/create">Create a Greeting</Link>
              </li>
              <li>
                <Link to="/saved">Saved</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Celebrations">
            <h2 className="ftr-h">Celebrations</h2>
            <ul className="ftr-list">
              {FESTIVALS.map((f) => (
                <li key={f.slug}>
                  <Link to={"/" + f.slug}>{f.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Get in touch">
            <h2 className="ftr-h">Get in Touch</h2>
            <ul className="ftr-list">
              <li>
                <Link to="/feedback">Feedback</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
            </ul>
          </nav>
          {SUPPORT_URL && (
            <div>
              <h2 className="ftr-h">Support</h2>
              <ul className="ftr-list">
                <li>
                  <a
                    href={SUPPORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buy Me a Coffee
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
        <div className="ftr-bar">
          <p className="m-0">
            A product of{" "}
            {PORTFOLIO_URL ? (
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
                BuildWithAbdul
              </a>
            ) : (
              "Abdulsalam Olamoyegun"
            )}
          </p>
          <p className="m-0">
            © {new Date().getFullYear()} Festiva. Celebrate Every Moment.
          </p>
        </div>
      </div>
    </footer>
  );
}
