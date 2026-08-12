import { CheckCircle2, Eye } from "lucide-react";

export default function AboutCraftsmanship() {
  const materials = [
    {
      name: "Hand-Troweled Lime Plaster",
      desc: "Breathable, mineral-rich walls in soft desert hues that diffuse sunlight with warmth.",
    },
    {
      name: "Reclaimed Teak & European Oak",
      desc: "Sustainably harvested timber left unlacquered to celebrate genuine grain and texture.",
    },
    {
      name: "Handmade Terracotta & Ceramics",
      desc: "Custom dinnerware and earthenware vases hand-thrown by Greek and Egyptian potters.",
    },
    {
      name: "Woven Jute & Natural Linen",
      desc: "Tactile, breathable textiles that invite barefoot tranquility and gentle ocean breezes.",
    },
  ];

  return (
    <section className="about-craft-section">
      <div className="about-container">
        <div className="about-craft-grid">
          {/* Left: Narrative & Material List */}
          <div className="about-craft-content">
            <div className="about-eyebrow-wrapper">
              <span className="about-section-eyebrow">DESIGN &amp; MATERIALITY</span>
            </div>
            <h2 className="about-section-title">
              Tactile Luxury Born from Earth and Hand
            </h2>
            <p className="about-craft-intro">
              We reject sterile perfection in favor of wabi-sabi elegance &mdash; the beauty
              of natural imperfections, artisanal brushstrokes, and weathered materials that
              age gracefully under the Mediterranean sun.
            </p>

            <div className="materials-list">
              {materials.map((mat, i) => (
                <div className="material-card" key={i}>
                  <div className="material-card__icon">
                    <CheckCircle2 size={18} className="gold-icon" />
                  </div>
                  <div>
                    <h4 className="material-card__name">{mat.name}</h4>
                    <p className="material-card__desc">{mat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="craft-badge-bar">
              <div className="craft-badge-item">
                <span className="craft-badge-val">100%</span>
                <span className="craft-badge-lbl">Custom Handcrafted Furniture</span>
              </div>
              <div className="craft-badge-divider" />
              <div className="craft-badge-item">
                <span className="craft-badge-val">40+</span>
                <span className="craft-badge-lbl">Artisan Workshops Engaged</span>
              </div>
            </div>
          </div>

          {/* Right: Rich Image with Detail Highlights */}
          <div className="about-craft-media">
            <div className="about-craft-image-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/about_craft.png"
                alt="Casa Cook Interior Craftsmanship and Materials"
                className="about-craft-img"
              />
              <div className="craft-overlay-tag">
                <Eye size={14} className="sparkle-icon" />
                <span>Interior Suite at Casa Cook El Gouna</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
