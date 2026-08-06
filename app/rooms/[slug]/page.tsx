"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { roomsData } from "@/components/roomsData";
import { ArrowLeft, Compass, Check, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function RoomDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const room = roomsData.find((r) => r.slug === slug);

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!room) {
    notFound();
  }

  return (
    <div className="room-detail-page-wrapper">
      <Navbar />

      {/* Back to Rooms Navigation */}
      <div className="detail-back-bar">
        <Link href="/rooms" className="detail-back-link">
          <ArrowLeft size={16} /> Back to Sanctuaries
        </Link>
      </div>

      <main className="room-detail-main">
        {/* Gallery & Core Info Split Layout */}
        <section className="detail-hero-grid">
          {/* Gallery View */}
          <div className="detail-gallery">
            <div className="detail-gallery-main-wrapper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={room.images[activeImageIndex]}
                alt={`${room.name} gallery ${activeImageIndex + 1}`}
                className="detail-gallery-main-image"
              />
              <div className="detail-gallery-view-badge">
                <Compass size={14} /> {room.view}
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="detail-gallery-thumbnails">
              {room.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`detail-gallery-thumb-btn ${
                    index === activeImageIndex ? "active" : ""
                  }`}
                  aria-label={`View gallery image ${index + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${room.name} thumbnail ${index + 1}`}
                    className="detail-gallery-thumb-img"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Info & Price Card */}
          <div className="detail-info-sidebar">
            <div className="detail-title-block">
              <span className="detail-tag">LUXURY SUITE</span>
              <h1 className="detail-title">{room.name}</h1>
              <div className="detail-quick-specs">
                <span className="spec-pill">{room.size}</span>
                <span className="spec-pill">{room.guests}</span>
              </div>
            </div>

            <p className="detail-long-desc">{room.longDesc}</p>

            <div className="detail-highlights">
              <h4 className="detail-section-title">SUITE HIGHLIGHTS</h4>
              <ul className="highlights-list">
                {room.highlights.map((highlight, index) => (
                  <li key={index} className="highlight-item">
                    <span className="highlight-dot" style={{ backgroundColor: room.accent }} />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Booking Card */}
            <div className="detail-booking-card">
              <div className="detail-booking-price-header">
                <div>
                  <span className="price-label">RATE PER NIGHT</span>
                  <div className="price-number">
                    ${room.price} <span className="price-unit">USD</span>
                  </div>
                </div>
                <div className="occupancy-info">
                  Excludes taxes &amp; fees
                </div>
              </div>

              <div className="booking-card-perks">
                <div className="perk-item">
                  <Check size={14} className="perk-icon" /> Free cancellation up to 48h before arrival
                </div>
                <div className="perk-item">
                  <Check size={14} className="perk-icon" /> Welcome drink &amp; seasonal fruit platter
                </div>
              </div>

              <button className="detail-book-btn">
                RESERVE THIS SANCTUARY <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Amenities Section */}
        <section className="detail-amenities-section">
          <h2 className="detail-section-heading">Suite Amenities</h2>
          <p className="detail-section-subheading">
            Thoughtfully curated elements to elevate your experience of laid-back luxury.
          </p>

          <div className="amenities-grid">
            {room.amenities.map((amenity, index) => (
              <div className="amenity-card-item" key={index}>
                <div className="amenity-card-icon-wrapper">
                  <Check size={18} strokeWidth={2.5} style={{ color: room.accent }} />
                </div>
                <span className="amenity-card-label">{amenity}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
