"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "An oasis of calm. The staff anticipated our every need before we even knew what we wanted. The sunsets from the terrace are simply unforgettable.",
    name: "Amélie Laurent",
    location: "Paris, France",
  },
  {
    text: "We came for a weekend and stayed a week. The bohemian aesthetic, the food, the people — everything feels curated with so much love. Already planning our return.",
    name: "James & Sarah Chen",
    location: "Melbourne, Australia",
  },
  {
    text: "The Pool Villa was pure magic. Waking up to the sound of waves and stepping straight into our own plunge pool. This is what paradise feels like.",
    name: "Olivia Becker",
    location: "New York, USA",
  },
  {
    text: "Casa Cook redefines what a hotel can be. It's not just a place to sleep — it's an experience, a feeling, a memory that stays with you long after you leave.",
    name: "Matteo Rossi",
    location: "Milan, Italy",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section className="testimonials">
      <div className="testimonials__inner">
        <span className="testimonials__tag">GUEST STORIES</span>
        <h2 className="testimonials__heading">What Our Guests Say</h2>

        <div className="testimonials__carousel">
          <button
            className="testimonials__arrow testimonials__arrow--left"
            onClick={prev}
            aria-label="Previous testimonial"
          >
            &#8592;
          </button>

          <div className="testimonials__card">
            <div className="testimonials__stars">
              {"★".repeat(5)}
            </div>
            <p className="testimonials__text">&ldquo;{testimonials[active].text}&rdquo;</p>
            <div className="testimonials__author">
              <strong>{testimonials[active].name}</strong>
              <span>{testimonials[active].location}</span>
            </div>
          </div>

          <button
            className="testimonials__arrow testimonials__arrow--right"
            onClick={next}
            aria-label="Next testimonial"
          >
            &#8594;
          </button>
        </div>

        {/* Dots */}
        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot${i === active ? " testimonials__dot--active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}