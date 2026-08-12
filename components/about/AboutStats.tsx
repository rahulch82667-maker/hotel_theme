interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

const stats: StatItem[] = [
  {
    value: "10",
    label: "Boutique Sanctuaries",
    sublabel: "Across Greece, Egypt & Spain",
  },
  {
    value: "35+",
    label: "Design Accolades",
    sublabel: "Architectural & Interior Honors",
  },
  {
    value: "100%",
    label: "Plastic-Free",
    sublabel: "Committed to Clean Seas",
  },
  {
    value: "150+",
    label: "Local Artisans",
    sublabel: "Supported in Communities",
  },
  {
    value: "4.9★",
    label: "Guest Satisfaction",
    sublabel: "Over 50,000+ Journeys",
  },
];

export default function AboutStats() {
  return (
    <section className="about-stats-section">
      <div className="about-container">
        <div className="about-stats-grid">
          {stats.map((stat, i) => (
            <div className="about-stat-card" key={i}>
              <span className="about-stat-number">{stat.value}</span>
              <h4 className="about-stat-title">{stat.label}</h4>
              <p className="about-stat-sublabel">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
