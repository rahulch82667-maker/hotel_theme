import { Sparkles, Trees, UtensilsCrossed, HeartHandshake } from "lucide-react";

interface Pillar {
  number: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

const pillars: Pillar[] = [
  {
    number: "01",
    icon: <Trees size={26} className="pillar-icon" />,
    title: "Organic Architecture",
    subtitle: "Harmony of Form & Land",
    description:
      "Our buildings emerge naturally from the earth. Using tactile plaster, sun-bleached timber, and volcanic stone, we create low-impact silhouettes that respect indigenous topography.",
    highlights: ["Raw Earth Plaster", "Open Pergola Spaces", "Native Landscaping"],
  },
  {
    number: "02",
    icon: <Sparkles size={26} className="pillar-icon" />,
    title: "Holistic Wellbeing",
    subtitle: "Restoration for Body & Mind",
    description:
      "Wellbeing at Casa Cook is an intuitive daily ritual. From dawn vinyasa on oceanfront pavilions to botanical steam rituals infused with wild sage, thyme, and myrtle.",
    highlights: ["Open-Air Yoga Pavilions", "Herbal Botanical Spas", "Sound Healing & Breathwork"],
  },
  {
    number: "03",
    icon: <UtensilsCrossed size={26} className="pillar-icon" />,
    title: "Culinary Alchemy",
    subtitle: "From Soil to Soul",
    description:
      "We celebrate Mediterranean gastronomy with slow, seasonal dishes. Gather around long communal tables for flame-kissed seafood, organic olive oils, and small-batch regional wines.",
    highlights: ["100% Local Sourcing", "Wood-Fired Kitchens", "Artisanal Mezze Culture"],
  },
  {
    number: "04",
    icon: <HeartHandshake size={26} className="pillar-icon" />,
    title: "Mindful Stewardship",
    subtitle: "Protecting Our Havens",
    description:
      "True luxury preserves its surroundings. We operate with strict zero-single-use plastics, greywater circular recycling, passive solar shading, and support for local artisanal crafts.",
    highlights: ["Plastic-Free Policy", "Circular Water Systems", "Artisan Partnerships"],
  },
];

export default function AboutPillars() {
  return (
    <section className="about-pillars-section">
      <div className="about-container">
        <div className="about-section-header text-center">
          <span className="about-section-eyebrow">OUR CORE PILLARS</span>
          <h2 className="about-section-title">The Foundation of Our Spirit</h2>
          <p className="about-section-subtitle">
            Four guiding principles that shape every sanctuary, every detail, and every guest experience we curate.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <div className="pillar-card" key={pillar.number}>
              <div className="pillar-card__top">
                <div className="pillar-icon-container">{pillar.icon}</div>
                <span className="pillar-number">{pillar.number}</span>
              </div>

              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-subtitle">{pillar.subtitle}</p>
              <p className="pillar-description">{pillar.description}</p>

              <div className="pillar-tags">
                {pillar.highlights.map((tag, idx) => (
                  <span key={idx} className="pillar-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
