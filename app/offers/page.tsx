import type { Metadata } from "next";
import OffersHero from "@/components/offers/OffersHero";
import OffersDirectPerks from "@/components/offers/OffersDirectPerks";
import OffersList from "@/components/offers/OffersList";
import OffersFAQ from "@/components/offers/OffersFAQ";
import OffersMemberClub from "@/components/offers/OffersMemberClub";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Exclusive Offers & Packages — Casa Cook Hotels",
  description:
    "Discover seasonal promotions, complimentary spa inclusions, romantic honeymoon retreats, and extended stay privileges across Casa Cook Hotels in Greece, Egypt, and Spain.",
  keywords: [
    "Casa Cook offers",
    "boutique hotel discounts",
    "Mediterranean retreat packages",
    "luxury hotel promo codes",
    "early bird hotel deals",
    "honeymoon resort packages",
  ],
  openGraph: {
    title: "Exclusive Offers & Packages — Casa Cook Hotels",
    description:
      "Unlock seasonal privileges, complimentary wellness packages, and extended stay savings across Casa Cook's boutique retreats.",
    images: [
      {
        url: "/about_hero.png",
        width: 1200,
        height: 630,
        alt: "Casa Cook Offers and Packages",
      },
    ],
  },
};

export default function OffersPage() {
  return (
    <div className="offers-page-wrapper">
      <main id="main-content">
        {/* 1. Hero & Navigation */}
        <OffersHero />

        {/* 2. Direct Booking Perks Bar */}
        <OffersDirectPerks />

        {/* 3. Interactive Filter & Offers Grid */}
        <OffersList />

        {/* 4. Frequently Asked Questions */}
        <OffersFAQ />

        {/* 5. VIP Member Privileges */}
        <OffersMemberClub />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
