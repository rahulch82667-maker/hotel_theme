"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Sparkles, ArrowDown } from "lucide-react";

export default function AboutHero() {
  const scrollToStory = () => {
    const el = document.getElementById("about-story");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="about-hero-section">
      <Navbar />

      <div className="about-hero-content">
        <div className="about-hero-breadcrumbs">
          <Link href="/" className="about-breadcrumb-link">HOME</Link>
          <span className="about-breadcrumb-sep">/</span>
          <span className="about-breadcrumb-current">ABOUT US</span>
        </div>

        <div className="about-hero-tag">
          <Sparkles size={13} className="sparkle-icon" />
          <span>OUR PHILOSOPHY &amp; HERITAGE</span>
        </div>

        <h1 className="about-hero-title">
          Where Bohemian Soul <br />
          <em>Meets Mediterranean Luxury</em>
        </h1>

        <p className="about-hero-subtitle">
          Casa Cook was founded on a simple belief: luxury isn&rsquo;t about excess &mdash;
          it&rsquo;s about atmosphere, soul, and reconnecting with what matters most.
          Discover our story of unhurried elegance, earthy architecture, and mindful hospitality.
        </p>

        <div className="about-hero-actions">
          <button onClick={scrollToStory} className="about-btn-primary">
            DISCOVER OUR STORY
          </button>
          <Link href="/rooms" className="about-btn-outline">
            EXPLORE SANCTUARIES
          </Link>
        </div>
      </div>

      <button
        onClick={scrollToStory}
        className="about-scroll-indicator"
        aria-label="Scroll down to story"
      >
        <span className="about-scroll-text">SCROLL</span>
        <ArrowDown size={14} className="about-scroll-arrow" />
      </button>
    </header>
  );
}
