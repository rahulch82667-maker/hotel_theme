"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Sparkles, ArrowDown, ShieldCheck, Gift, CalendarCheck } from "lucide-react";

export default function OffersHero() {
  const scrollToOffers = () => {
    const el = document.getElementById("offers-catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="offers-hero-section">
      <Navbar />

      <div className="offers-hero-content">
        <div className="offers-hero-breadcrumbs">
          <Link href="/" className="offers-breadcrumb-link">HOME</Link>
          <span className="offers-breadcrumb-sep">/</span>
          <span className="offers-breadcrumb-current">OFFERS &amp; PACKAGES</span>
        </div>

        <div className="offers-hero-tag">
          <Sparkles size={13} className="sparkle-icon" />
          <span>CURATED PRIVILEGES &amp; ESCAPES</span>
        </div>

        <h1 className="offers-hero-title">
          Exclusive Offers <br />
          <em>&amp; Tailored Sanctuaries</em>
        </h1>

        <p className="offers-hero-subtitle">
          Unlock seasonal privileges, complimentary wellness journeys, and extended stay savings
          across Casa Cook&rsquo;s boutique retreats. Direct booking rewards you with the best rates
          and bespoke hospitality.
        </p>

        <div className="offers-quick-highlights">
          <div className="quick-highlight-item">
            <ShieldCheck size={16} className="gold-icon" />
            <span>Best Rate Guaranteed</span>
          </div>
          <div className="quick-highlight-dot">&middot;</div>
          <div className="quick-highlight-item">
            <Gift size={16} className="gold-icon" />
            <span>Complimentary Welcome Gift</span>
          </div>
          <div className="quick-highlight-dot">&middot;</div>
          <div className="quick-highlight-item">
            <CalendarCheck size={16} className="gold-icon" />
            <span>Flexible Cancellation</span>
          </div>
        </div>

        <div className="offers-hero-actions">
          <button onClick={scrollToOffers} className="offers-btn-primary">
            VIEW ALL PACKAGES
          </button>
          <Link href="/rooms" className="offers-btn-outline">
            BROWSE ROOMS &amp; SUITES
          </Link>
        </div>
      </div>

      <button
        onClick={scrollToOffers}
        className="offers-scroll-indicator"
        aria-label="Scroll down to packages"
      >
        <span className="offers-scroll-text">DISCOVER PACKAGES</span>
        <ArrowDown size={14} className="offers-scroll-arrow" />
      </button>
    </header>
  );
}
