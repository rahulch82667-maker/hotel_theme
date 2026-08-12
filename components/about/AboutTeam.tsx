import { Award, Sparkles } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  location: string;
  quote: string;
  specialty: string;
  initials: string;
}

const team: TeamMember[] = [
  {
    name: "Remo Masala",
    role: "Creative Director & Founder",
    location: "Berlin & Athens",
    quote: "Hospitality should feel like visiting the bohemian beach home of your dearest friend.",
    specialty: "Brand Vision & Concept Architecture",
    initials: "RM",
  },
  {
    name: "Vana Pernari",
    role: "Lead Architectural Designer",
    location: "Rhodes, Greece",
    quote: "We sculpt space with natural shadow, tactile plaster, and unfiltered coastal light.",
    specialty: "Biophilic Design & Cycladic Minimalism",
    initials: "VP",
  },
  {
    name: "Nikos Kastanidis",
    role: "Executive Culinary Director",
    location: "Crete, Greece",
    quote: "Our menu tells the ancient story of wild mountain herbs and fishermen at dawn.",
    specialty: "Zero-Kilometer Mediterranean Gastronomy",
    initials: "NK",
  },
  {
    name: "Elena Sorina",
    role: "Director of Holistic Wellbeing",
    location: "Ibiza, Spain",
    quote: "True restoration occurs when the rhythm of your breath matches the rhythm of the tide.",
    specialty: "Somatic Bodywork & Botanical Aromatherapy",
    initials: "ES",
  },
];

export default function AboutTeam() {
  return (
    <section className="about-team-section">
      <div className="about-container">
        <div className="about-section-header text-center">
          <span className="about-section-eyebrow">THE ARTISANS BEHIND CASA COOK</span>
          <h2 className="about-section-title">Curators of the Experience</h2>
          <p className="about-section-subtitle">
            Meet the architects, chefs, designers, and wellness visionaries who breathe soul into every corner of our retreats.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member, idx) => (
            <div className="team-card" key={idx}>
              <div className="team-avatar-container">
                <div className="team-avatar-initials">{member.initials}</div>
                <div className="team-badge">
                  <Sparkles size={11} className="sparkle-icon" />
                </div>
              </div>

              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <span className="team-location">{member.location}</span>

                <div className="team-specialty-box">
                  <Award size={13} className="gold-icon" />
                  <span>{member.specialty}</span>
                </div>

                <blockquote className="team-quote">
                  &ldquo;{member.quote}&rdquo;
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
