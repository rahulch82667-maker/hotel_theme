"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";

export default function AboutCTA() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().length > 3) {
      setSubscribed(true);
    }
  };

  return (
    <section className="about-cta-section">
      <div className="about-container">
        <div className="about-cta-card">
          <div className="about-cta-badge">
            <Sparkles size={14} className="sparkle-icon" />
            <span>JOIN THE CASA COOK JOURNEY</span>
          </div>

          <h2 className="about-cta-title">
            Your Sanctuary Awaits Under the Sun
          </h2>

          <p className="about-cta-subtitle">
            Whether you seek sunrise meditation by Aegean waters or desert tranquility on the Red Sea,
            our doors are open for the modern seeker.
          </p>

          <div className="about-cta-buttons">
            <Link href="/rooms" className="about-cta-btn-primary">
              <span>EXPLORE ROOMS &amp; SUITES</span>
              <ArrowRight size={16} />
            </Link>
            <a href="mailto:concierge@casacook.com" className="about-cta-btn-secondary">
              CONTACT CONCIERGE
            </a>
          </div>

          {/* Newsletter Box */}
          <div className="about-cta-newsletter">
            <h4 className="newsletter-heading">
              <Mail size={16} className="gold-icon" />
              <span>Receive Private Sanctuary Invitations &amp; Cultural Notes</span>
            </h4>

            {subscribed ? (
              <div className="newsletter-success">
                <CheckCircle2 size={20} className="gold-icon" />
                <span>Thank you for joining our circle. Welcome to Casa Cook.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-input"
                />
                <button type="submit" className="newsletter-submit-btn">
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
