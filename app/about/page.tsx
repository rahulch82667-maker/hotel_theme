import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutStats from "@/components/about/AboutStats";
import AboutPillars from "@/components/about/AboutPillars";
import AboutCraftsmanship from "@/components/about/AboutCraftsmanship";
import AboutTimeline from "@/components/about/AboutTimeline";
import AboutSustainability from "@/components/about/AboutSustainability";
import AboutTeam from "@/components/about/AboutTeam";
import AboutPress from "@/components/about/AboutPress";
import AboutCTA from "@/components/about/AboutCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us — Casa Cook Hotels | Bohemian Luxury & Soulful Escapes",
  description:
    "Learn about Casa Cook Hotels. Discover our bohemian philosophy, organic architecture, sustainable stewardship, and curated retreats across the Mediterranean and beyond.",
  keywords: [
    "Casa Cook",
    "boutique hotel story",
    "bohemian luxury hotel",
    "Mediterranean retreats",
    "sustainable hospitality",
    "organic hotel architecture",
  ],
  openGraph: {
    title: "About Us — Casa Cook Hotels",
    description:
      "Where bohemian soul meets Mediterranean luxury. Explore the story, craftsmanship, and ethos behind our boutique retreats.",
    images: [
      {
        url: "/about_hero.png",
        width: 1200,
        height: 630,
        alt: "Casa Cook Architecture and Landscape",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="about-page-wrapper">
      <main id="main-content">
        {/* 1. Hero & Navigation */}
        <AboutHero />

        {/* 2. Brand Origins & Story */}
        <AboutStory />

        {/* 3. Key Metrics & Impact */}
        <AboutStats />

        {/* 4. Core Pillars of Philosophy */}
        <AboutPillars />

        {/* 5. Design, Materiality & Craftsmanship */}
        <AboutCraftsmanship />

        {/* 6. Historical Evolution Timeline */}
        <AboutTimeline />

        {/* 7. Sustainability & Farm-to-Table */}
        <AboutSustainability />

        {/* 8. Visionary Artisans & Team */}
        <AboutTeam />

        {/* 9. Press & Accolades */}
        <AboutPress />

        {/* 10. Call to Action & Newsletter */}
        <AboutCTA />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
