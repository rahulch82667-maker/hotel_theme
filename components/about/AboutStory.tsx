import Image from "next/image";
import { Compass, SunMedium, Feather } from "lucide-react";

export default function AboutStory() {
  return (
    <section id="about-story" className="about-story-section">
      <div className="about-container">
        <div className="about-story-grid">
          {/* Left: Image showcase with layered design */}
          <div className="about-story-media">
            <div className="about-story-image-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/about_hero.png"
                alt="Casa Cook Architecture and landscape"
                className="about-story-img"
              />
              <div className="about-story-badge">
                <span className="badge-year">EST. 2016</span>
                <span className="badge-text">Rhodes, Greece</span>
              </div>
            </div>
            <div className="about-story-quote-card">
              <p className="quote-text">
                &ldquo;We don&rsquo;t design hotels to isolate you in a room; we design spaces
                that awaken the senses and draw the outside in.&rdquo;
              </p>
              <span className="quote-author">&mdash; Remo Masala, Creative Director</span>
            </div>
          </div>

          {/* Right: Narrative & Core Vision */}
          <div className="about-story-content">
            <div className="about-eyebrow-wrapper">
              <span className="about-section-eyebrow">OUR ORIGINS</span>
            </div>
            <h2 className="about-section-title">
              Crafting Escapes That Feel Like Home &mdash; Only Wilder
            </h2>

            <div className="about-story-paragraphs">
              <p>
                In 2016, along the sun-baked coastline of Rhodes, we set out to redefine
                what a boutique hotel could be. We envisioned a retreat stripped of stiff
                formalities, where guests could pad barefoot between minimalist pergolas,
                warm textured stone, and tranquil reflection pools.
              </p>
              <p>
                Every Casa Cook is a tailored homage to its native landscape. We blend
                brutalist-inspired earthy lines with tactile bohemian warmth &mdash; unpolished
                teak, hand-woven linens, terracotta ceramics, and floor-to-ceiling glass that
                frames the Mediterranean light.
              </p>
            </div>

            {/* Highlights bullet grid */}
            <div className="about-story-features">
              <div className="story-feature-item">
                <div className="feature-icon-box">
                  <Compass size={20} />
                </div>
                <div>
                  <h4 className="feature-title">Site-Specific Architecture</h4>
                  <p className="feature-desc">
                    Every property is custom-built using local quarry stone, native flora, and traditional craftsmanship.
                  </p>
                </div>
              </div>

              <div className="story-feature-item">
                <div className="feature-icon-box">
                  <SunMedium size={20} />
                </div>
                <div>
                  <h4 className="feature-title">The Rhythm of Slow Living</h4>
                  <p className="feature-desc">
                    Open-air yoga, farm-to-table communal feasts, and sunset acoustics designed for genuine repose.
                  </p>
                </div>
              </div>

              <div className="story-feature-item">
                <div className="feature-icon-box">
                  <Feather size={20} />
                </div>
                <div>
                  <h4 className="feature-title">Unpretentious Luxury</h4>
                  <p className="feature-desc">
                    Personalized, discreet hospitality that caters to the modern nomad and discerning traveler.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
