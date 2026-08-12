"use client";

import { useState } from "react";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Milestone {
  year: string;
  location: string;
  title: string;
  tagline: string;
  description: string;
  amenities: string[];
}

const milestones: Milestone[] = [
  {
    year: "2016",
    location: "Rhodes, Greece",
    title: "The Inception & First Bohemian Haven",
    tagline: "Where the Casa Cook movement was born",
    description:
      "Nestled against rugged mountains along Kolymbia beach, our debut hotel introduced a brand-new hospitality archetype: laid-back luxury, custom hammocks, communal pool beds, and raw tactile architecture.",
    amenities: ["97 Bohemian Suites", "Direct Mountain Backdrop", "Communal Open Kitchen"],
  },
  {
    year: "2018",
    location: "El Gouna, Egypt",
    title: "Desert Modernism on the Red Sea",
    tagline: "An ethereal oasis of wind, sand, and azure lagoons",
    description:
      "Expanding to the desert coast of Egypt, Casa Cook El Gouna established a sanctuary for kitesurfers and sunseekers alike. Featuring expansive private pool villas and architecture that blurs indoor and desert landscape.",
    amenities: ["Private Pool Villas", "Premier Kitesurfing Center", "Desert Botanical Spa"],
  },
  {
    year: "2020",
    location: "Ibiza, Spain",
    title: "Balearic Sunset Sanctuary",
    tagline: "Soulful music, organic cuisine, and cliffside calm",
    description:
      "Set overlooking Cala Gracio bay, our Ibiza property created an unhurried haven away from the island's bustling nightlife. Featuring sunset DJ sessions, farm-to-plate organic dining, and private penthouses.",
    amenities: ["Cliffside Sunset Lounge", "Organic Farm Feasts", "Panoramic Penthouse Suites"],
  },
  {
    year: "2023",
    location: "Chania & Kiotari, Greece",
    title: "Cycladic Poetry & Aegean Calm",
    tagline: "Modern minimalism honoring ancient heritage",
    description:
      "Opening twin sanctuaries in Crete and Rhodes, we refined our architectural language with smooth earthen concrete, subterranean spa grottos, and bespoke suites designed for quiet contemplation.",
    amenities: ["Subterranean Spa Grottos", "Private Plunge Pools", "Olive Grove Yoga Pavilions"],
  },
  {
    year: "2026+",
    location: "Global Horizons",
    title: "Conscious Expansion & New Sanctuaries",
    tagline: "Carrying our mindful ethos to new shores",
    description:
      "As we look ahead, we are thoughtfully bringing the Casa Cook spirit to new coastlines and hidden mountain valleys, with even deeper commitments to renewable power, regenerative hospitality, and artistic residences.",
    amenities: ["100% Carbon-Neutral Build", "Artist Residency Programs", "Regenerative Farm Hubs"],
  },
];

export default function AboutTimeline() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMilestone = milestones[selectedIdx];

  return (
    <section className="about-timeline-section">
      <div className="about-container">
        <div className="about-section-header text-center">
          <span className="about-section-eyebrow">OUR EVOLUTION</span>
          <h2 className="about-section-title">The Journey of Casa Cook</h2>
          <p className="about-section-subtitle">
            From our first sun-kissed retreat on the shores of Rhodes to an acclaimed international collection of boutique hideaways.
          </p>
        </div>

        {/* Interactive Year Navigation Bar */}
        <div className="timeline-nav-bar">
          {milestones.map((m, idx) => (
            <button
              key={m.year}
              onClick={() => setSelectedIdx(idx)}
              className={`timeline-year-btn ${selectedIdx === idx ? "active" : ""}`}
            >
              <span className="timeline-year-label">{m.year}</span>
              <span className="timeline-dot" />
              <span className="timeline-place-label">{m.location.split(",")[0]}</span>
            </button>
          ))}
        </div>

        {/* Milestone Detail Card with Smooth Transition */}
        <div className="timeline-detail-card">
          <div className="timeline-detail-header">
            <div className="timeline-detail-meta">
              <span className="timeline-meta-year">
                <Calendar size={14} className="gold-icon" />
                {activeMilestone.year}
              </span>
              <span className="timeline-meta-loc">
                <MapPin size={14} className="gold-icon" />
                {activeMilestone.location}
              </span>
            </div>
            <h3 className="timeline-detail-title">{activeMilestone.title}</h3>
            <p className="timeline-detail-tagline">{activeMilestone.tagline}</p>
          </div>

          <p className="timeline-detail-desc">{activeMilestone.description}</p>

          <div className="timeline-highlights">
            <h4 className="timeline-highlights-title">Sanctuary Highlights:</h4>
            <div className="timeline-tags-row">
              {activeMilestone.amenities.map((item, i) => (
                <span key={i} className="timeline-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="timeline-card-footer">
            <Link href="/rooms" className="timeline-explore-link">
              <span>Explore available suites in this retreat</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
