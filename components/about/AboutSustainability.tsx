import { Leaf, Droplets, Sun, Recycle } from "lucide-react";

export default function AboutSustainability() {
  const initiatives = [
    {
      icon: <Leaf size={22} className="gold-icon" />,
      title: "Hyper-Local Gastronomy",
      desc: "Over 85% of our culinary produce is harvested from organic hotel gardens or sourced from generational farmers within 30 miles.",
    },
    {
      icon: <Recycle size={22} className="gold-icon" />,
      title: "Zero Single-Use Plastics",
      desc: "All amenities, glass decanters, refillable botanical soaps, and bamboo accessories completely eliminate single-use plastics.",
    },
    {
      icon: <Sun size={22} className="gold-icon" />,
      title: "Solar & Passive Bioclimatics",
      desc: "Smart architectural orientation, deep overhangs, and rooftop solar arrays minimize energy needs while keeping suites naturally cool.",
    },
    {
      icon: <Droplets size={22} className="gold-icon" />,
      title: "Closed-Loop Water Filtration",
      desc: "Advanced greywater recycling nourishes our drought-tolerant indigenous gardens of olive, lavender, and wild rosemary.",
    },
  ];

  return (
    <section className="about-sustainability-section">
      <div className="about-container">
        <div className="about-sustainability-grid">
          {/* Visual Showcase Frame */}
          <div className="sustainability-media">
            <div className="sustainability-image-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/about_sustainable.png"
                alt="Organic farm-to-table dining and sustainability at Casa Cook"
                className="sustainability-img"
              />
              <div className="sustainability-badge">
                <span className="sustainability-badge-num">100%</span>
                <span className="sustainability-badge-txt">Earth Stewardship Commitment</span>
              </div>
            </div>
          </div>

          {/* Narrative and 4 Pillars */}
          <div className="sustainability-content">
            <div className="about-eyebrow-wrapper">
              <span className="about-section-eyebrow">CONSCIOUS HOSPITALITY</span>
            </div>
            <h2 className="about-section-title">
              Leaving Every Coastline More Beautiful Than We Found It
            </h2>
            <p className="sustainability-intro">
              For us, sustainability isn&rsquo;t a corporate checkbox &mdash; it&rsquo;s our fundamental
              guiding philosophy. We build and operate in deep communion with the delicate
              ecosystems that host us.
            </p>

            <div className="sustainability-items-grid">
              {initiatives.map((item, idx) => (
                <div className="sustainability-card" key={idx}>
                  <div className="sustainability-card-icon">{item.icon}</div>
                  <h4 className="sustainability-card-title">{item.title}</h4>
                  <p className="sustainability-card-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
