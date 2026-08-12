import { Quote, Star } from "lucide-react";

interface PressQuote {
  outlet: string;
  badge: string;
  quote: string;
  year: string;
}

const pressQuotes: PressQuote[] = [
  {
    outlet: "Architectural Digest",
    badge: "Design Hotel of the Year",
    quote:
      "Casa Cook has mastered the elusive alchemy of raw brutalist warmth and effortless bohemian glamour. It is a benchmark for the next decade of hospitality.",
    year: "2024",
  },
  {
    outlet: "Condé Nast Traveler",
    badge: "Gold List Sanctuary",
    quote:
      "The kind of place where you arrive with packed itineraries and within two hours surrender completely to barefoot slow living and mezze at sunset.",
    year: "2024",
  },
  {
    outlet: "Wallpaper* Magazine",
    badge: "Best Retreat Concept",
    quote:
      "Stripped of excessive gilded ornament, Casa Cook lets natural stone, unfiltered coastal light, and handcrafted textiles do the storytelling.",
    year: "2023",
  },
  {
    outlet: "Vogue Living",
    badge: "Editor's Choice",
    quote:
      "A soulful masterclass in Mediterranean aesthetics. Every texture begs to be touched, every angle frames a moment of pure serenity.",
    year: "2025",
  },
];

export default function AboutPress() {
  return (
    <section className="about-press-section">
      <div className="about-container">
        <div className="about-section-header text-center">
          <span className="about-section-eyebrow">ACCOLADES &amp; PRESS</span>
          <h2 className="about-section-title">Recognized Across the Globe</h2>
          <p className="about-section-subtitle">
            Honored by leading voices in international architecture, design, and travel culture.
          </p>
        </div>

        <div className="press-grid">
          {pressQuotes.map((item, idx) => (
            <div className="press-card" key={idx}>
              <div className="press-card-top">
                <div className="press-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="press-star-icon" fill="#b0a88a" />
                  ))}
                </div>
                <span className="press-badge">{item.badge}</span>
              </div>

              <div className="press-quote-body">
                <Quote size={20} className="press-quote-icon" />
                <p className="press-quote-text">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="press-card-footer">
                <span className="press-outlet-name">{item.outlet}</span>
                <span className="press-year">{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
