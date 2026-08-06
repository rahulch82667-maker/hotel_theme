import { Image } from "lucide-react";

const galleryImages = [
  { label: "Infinity Pool at Sunset",   color: "#5a7a6a" },
  { label: "Beachfront Dining",         color: "#7a5a5a" },
  { label: "Spa Treatment Room",        color: "#6a6a5a" },
  { label: "Lobby & Lounge Area",       color: "#5a6a7a" },
  { label: "Sunset Over the Aegean",    color: "#7a6a5a" },
  { label: "Rooftop Bar",               color: "#5a5a7a" },
];

export default function GallerySection() {
  return (
    <section className="gallery">
      <div className="gallery__inner">
        <span className="gallery__tag">GALLERY</span>
        <h2 className="gallery__heading">A Visual Journey</h2>

        <div className="gallery__grid">
          {galleryImages.map((img, i) => (
            <div
              className="gallery__item"
              key={i}
              style={{ background: img.color + "33" }}
            >
              <div className="gallery__placeholder">
                <Image className="gallery__icon" size={28} strokeWidth={1.2} />
                <span className="gallery__label">{img.label}</span>
              </div>
              {/* Overlay on hover */}
              <div className="gallery__overlay">
                <button className="gallery__expand" aria-label="View image">
                  &#8599;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}