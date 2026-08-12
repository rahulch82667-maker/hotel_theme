"use client";

import { useState } from "react";
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import VideoSection from "@/components/VideoSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import RoomsSection from "@/components/RoomsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

const slides = [
  { eyebrow: "CASA COOK EL GOUNA", title: "DESERT LUXE" },
  { eyebrow: "CASA COOK RHODES",   title: "AEGEAN ESCAPE" },
  { eyebrow: "CASA COOK IBIZA",    title: "ISLAND SOUL" },
  { eyebrow: "CASA COOK KIOTARI",  title: "COASTAL RETREAT" },
  { eyebrow: "CASA COOK CHANIA",   title: "CRETAN BLISS" },
];

export default function Home() {
  const [active, setActive] = useState(2);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero">
        {/* Background image */}
        <div className="hero__bg" />

        {/* Dark overlay */}
        <div className="hero__overlay" />

        {/* ── Navigation ── */}
        <nav className="nav">
          {/* Left links */}
          <div className="nav__left">
            <Link href="/rooms" className="nav__link">
              OUR HOTELS <span className="chevron">&#8964;</span>
            </Link>
            <Link href="/offers" className="nav__link">OFFERS</Link>
          </div>

          {/* Center logo */}
          <div className="nav__logo">
            <span className="nav__logo-script">Casa Cook</span>
            <span className="nav__logo-sub">HOTELS</span>
          </div>

          {/* Right links */}
          <div className="nav__right">
            <Link href="/rooms" className="nav__link">ROOMS &amp; SUITES</Link>
            <Link href="/about" className="nav__link">ABOUT US</Link>
          </div>
        </nav>

        {/* ── Hero Content ── */}
        <div className="hero__content" key={active}>
          <p className="hero__eyebrow">{slides[active].eyebrow}</p>
          <h1 className="hero__title">{slides[active].title}</h1>
          <Link href="/rooms" className="hero__cta">EXPLORE HOTEL</Link>
        </div>

        {/* ── Slide Dots ── */}
        <div className="hero__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              className={`hero__dot${i === active ? " hero__dot--active" : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </section>

      {/* ── Booking Bar ── */}
      <div className="booking-bar">
        {/* Mini logo badge */}
        <div className="booking-bar__item">
          <div className="booking-bar__logo-mini">C</div>
        </div>

        {/* Destination */}
        <div className="booking-bar__item">
          <svg
            className="booking-bar__icon"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="booking-bar__label">SELECT YOUR DESTINATION</span>
        </div>

        {/* Check in / out */}
        <div className="booking-bar__item">
          <svg
            className="booking-bar__icon"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="booking-bar__label">CHECK IN – CHECK OUT</span>
        </div>

        {/* Adults */}
        <div className="booking-bar__item">
          <svg
            className="booking-bar__icon"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span className="booking-bar__label">2 ADULTS</span>
        </div>

        {/* Book Now CTA */}
        <button className="booking-bar__btn">BOOK NOW</button>
      </div>

      {/* ── Floating Chat Button ── */}
      <button className="chat-btn" aria-label="Open chat">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1a2e2b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      {/* ── About Section ── */}
      <AboutSection />

      {/* ── Cinematic Video Section ── */}
      <VideoSection />

      {/* ── Amenities Section ── */}
      <AmenitiesSection />

      {/* ── Rooms & Suites ── */}
      <RoomsSection />

      {/* ── Testimonials ── */}
      <TestimonialsSection />

      {/* ── Gallery ── */}
      <GallerySection />

      {/* ── Footer ── */}
      <Footer />
    </main>
  );
}
