"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, Crown, Mail, ArrowRight } from "lucide-react";

export default function OffersMemberClub() {
  const [email, setEmail] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().length > 3) {
      setIsJoined(true);
    }
  };

  return (
    <section className="offers-club-section">
      <div className="offers-container">
        <div className="offers-club-card">
          <div className="offers-club-badge">
            <Crown size={14} className="sparkle-icon" />
            <span>THE CASA COOK CIRCLE</span>
          </div>

          <h2 className="offers-club-title">
            Unlock Member-Only Privileges &amp; Private Rates
          </h2>

          <p className="offers-club-subtitle">
            Join our private circle of nomadic travelers and design enthusiasts. Enjoy an additional
            10% savings on every booking, secret seasonal sales, and complimentary arrival rituals.
          </p>

          <div className="offers-club-perks-row">
            <div className="club-perk-item">
              <CheckCircle2 size={16} className="gold-icon" />
              <span>Extra 10% Member Discount</span>
            </div>
            <div className="club-perk-item">
              <CheckCircle2 size={16} className="gold-icon" />
              <span>Early Access to Seasonal Sales</span>
            </div>
            <div className="club-perk-item">
              <CheckCircle2 size={16} className="gold-icon" />
              <span>Signature Botanical Welcome Gift</span>
            </div>
          </div>

          {isJoined ? (
            <div className="club-success-message">
              <CheckCircle2 size={22} className="gold-icon" />
              <div>
                <strong>Welcome to the Casa Cook Circle.</strong>
                <p>Check your inbox for your 10% welcome privilege code: <code>CIRCLE10</code></p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleJoin} className="offers-club-form">
              <div className="club-input-group">
                <Mail size={16} className="club-input-icon" />
                <input
                  type="email"
                  placeholder="Enter your email to unlock Circle benefits..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="offers-club-input"
                />
              </div>
              <button type="submit" className="offers-club-submit-btn">
                <span>JOIN THE CIRCLE</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
