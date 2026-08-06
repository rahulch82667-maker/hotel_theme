"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { roomsData, Room } from "@/components/roomsData";
import { Sparkles } from "lucide-react";

export default function RoomsPage() {
  const [selectedView, setSelectedView] = useState<string>("All");
  const [selectedGuests, setSelectedGuests] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"none" | "low-to-high" | "high-to-low">("none");

  // Filters logic
  const filteredRooms = roomsData
    .filter((room) => {
      const viewMatch = selectedView === "All" || room.view === selectedView;
      const guestMatch =
        selectedGuests === "All" ||
        (selectedGuests === "2" && room.maxGuests === 2) ||
        (selectedGuests === "3" && room.maxGuests === 3) ||
        (selectedGuests === "4" && room.maxGuests === 4);
      return viewMatch && guestMatch;
    })
    .sort((a, b) => {
      if (sortBy === "low-to-high") return a.price - b.price;
      if (sortBy === "high-to-low") return b.price - a.price;
      return 0;
    });

  return (
    <div className="rooms-page-wrapper">
      {/* Premium Header/Nav */}
      <header className="rooms-header-section">
        <Navbar />
        <div className="rooms-hero-content">
          <span className="rooms-hero-eyebrow">OUR SANCTUARIES</span>
          <h1 className="rooms-hero-title">Rooms &amp; Suites</h1>
          <p className="rooms-hero-subtitle">
            Immerse yourself in laid-back luxury. Every room is designed as a private oasis
            featuring raw natural materials, organic textures, and peaceful views.
          </p>
        </div>
      </header>

      {/* Main Content & Filters */}
      <main className="rooms-main-container">
        <div className="filters-bar">
          <div className="filters-bar__group">
            <div className="filter-item">
              <label htmlFor="view-select" className="filter-label">VIEW</label>
              <select
                id="view-select"
                value={selectedView}
                onChange={(e) => setSelectedView(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Views</option>
                <option value="Garden View">Garden View</option>
                <option value="Sea View">Sea View</option>
                <option value="Pool View">Pool View</option>
                <option value="Panoramas">Panoramas</option>
              </select>
            </div>

            <div className="filter-item">
              <label htmlFor="guests-select" className="filter-label">OCCUPANCY</label>
              <select
                id="guests-select"
                value={selectedGuests}
                onChange={(e) => setSelectedGuests(e.target.value)}
                className="filter-select"
              >
                <option value="All">Any Occupancy</option>
                <option value="2">Up to 2 Adults</option>
                <option value="3">Up to 3 Guests</option>
                <option value="4">Up to 4 Guests</option>
              </select>
            </div> 

            <div className="filter-item">
              <label htmlFor="sort-select" className="filter-label">SORT BY PRICE</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="filter-select"
              >
                <option value="none">Default</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>
          </div>
          <div className="filters-count">
            Showing <span>{filteredRooms.length}</span> of {roomsData.length} sanctuaries
          </div>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length > 0 ? (
          <div className="rooms-list-grid">
            {filteredRooms.map((room: Room) => (
              <div className="room-showcase-card" key={room.slug}>
                <div className="room-showcase-image-wrapper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={room.image}
                    alt={room.name}
                    className="room-showcase-image"
                  />
                  <div className="room-showcase-badge">
                    <Sparkles size={12} className="sparkle-icon" /> {room.view}
                  </div>
                </div>
                <div className="room-showcase-info">
                  <div className="room-showcase-meta">
                    <span>{room.size}</span>
                    <span className="meta-dot">&middot;</span>
                    <span>{room.guests}</span>
                  </div>
                  <h3 className="room-showcase-title">{room.name}</h3>
                  <p className="room-showcase-desc">{room.desc}</p>
                  
                  <div className="room-showcase-footer">
                    <div className="room-showcase-price-box">
                      <span className="price-label">FROM</span>
                      <span className="price-val">${room.price}</span>
                      <span className="price-unit">/ NIGHT</span>
                    </div>
                    <Link href={`/rooms/${room.slug}`} className="room-showcase-btn">
                      EXPLORE DETAILS
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rooms-empty-state">
            <h3>No Sanctuaries Found</h3>
            <p>Try adjusting your filters to discover other boutique suites.</p>
            <button
              onClick={() => {
                setSelectedView("All");
                setSelectedGuests("All");
                setSortBy("none");
              }}
              className="reset-filters-btn"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
