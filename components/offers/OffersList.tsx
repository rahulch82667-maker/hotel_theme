"use client";

import { useState } from "react";
import Link from "next/link";
import { offersData, Offer } from "./offersData";
import {
  MapPin,
  Calendar,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Tag,
} from "lucide-react";

export default function OffersList() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const categories = [
    { id: "All", label: "All Offers" },
    { id: "Seasonal", label: "Seasonal Escapes" },
    { id: "Wellness", label: "Wellness & Spa" },
    { id: "Romance", label: "Honeymoon & Romance" },
    { id: "Extended", label: "Extended Stays" },
    { id: "EarlyBird", label: "Early Bird 2027" },
  ];

  const filteredOffers = offersData.filter((offer) => {
    if (selectedCategory === "All") return true;
    return offer.category === selectedCategory;
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
  };

  return (
    <section id="offers-catalog" className="offers-catalog-section">
      <div className="offers-container">
        {/* Category Filter Tabs */}
        <div className="offers-filter-bar">
          <div className="offers-filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`offers-filter-tab ${selectedCategory === cat.id ? "active" : ""}`}
              >
                <span>{cat.label}</span>
                {cat.id === "All" && (
                  <span className="offers-count-pill">{offersData.length}</span>
                )}
              </button>
            ))}
          </div>

          <div className="offers-active-count">
            Showing <span>{filteredOffers.length}</span> curated privileges
          </div>
        </div>

        {/* Offers Grid */}
        <div className="offers-grid">
          {filteredOffers.map((offer: Offer) => (
            <div
              className={`offer-card ${offer.featured ? "offer-card--featured" : ""}`}
              key={offer.id}
            >
              {/* Media with badges */}
              <div className="offer-card__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="offer-card__img"
                />
                <div className="offer-card__badge">
                  <Sparkles size={12} className="sparkle-icon" />
                  <span>{offer.badge}</span>
                </div>

                <div className="offer-card__discount-badge">
                  <span>{offer.discount}</span>
                </div>
              </div>

              {/* Body */}
              <div className="offer-card__body">
                <div className="offer-card__dest">
                  <MapPin size={13} className="gold-icon" />
                  <span>{offer.destination}</span>
                </div>

                <h3 className="offer-card__title">{offer.title}</h3>
                <p className="offer-card__tagline">{offer.tagline}</p>
                <p className="offer-card__desc">{offer.description}</p>

                {/* Inclusions */}
                <div className="offer-card__inclusions">
                  <h4 className="inclusions-title">Package Inclusions:</h4>
                  <ul className="inclusions-list">
                    {offer.inclusions.map((item, i) => (
                      <li key={i} className="inclusion-item">
                        <CheckCircle2 size={14} className="gold-icon flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Meta details */}
                <div className="offer-card__meta-bar">
                  <div className="meta-item">
                    <Calendar size={13} className="gold-icon" />
                    <span><strong>Book by:</strong> {offer.validUntil}</span>
                  </div>
                  <div className="meta-item">
                    <span><strong>Travel:</strong> {offer.stayPeriod}</span>
                  </div>
                  <div className="meta-item">
                    <span><strong>Min stay:</strong> {offer.minNights} Nights</span>
                  </div>
                </div>

                {/* Footer with Promo Code Box & Booking CTA */}
                <div className="offer-card__footer">
                  <div className="promo-code-box">
                    <div className="promo-code-left">
                      <Tag size={13} className="gold-icon" />
                      <span className="promo-label">PROMO:</span>
                      <code className="promo-code-text">{offer.promoCode}</code>
                    </div>
                    <button
                      onClick={() => handleCopyCode(offer.promoCode)}
                      className={`copy-code-btn ${copiedCode === offer.promoCode ? "copied" : ""}`}
                      aria-label="Copy promo code"
                    >
                      {copiedCode === offer.promoCode ? (
                        <>
                          <Check size={13} />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>

                  <Link href={`/rooms?promo=${offer.promoCode}`} className="offer-claim-btn">
                    <span>BOOK SANCTUARY</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
