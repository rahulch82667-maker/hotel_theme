const amenities = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    title: "World-Class Spa",
    desc: "Holistic treatments inspired by ancient rituals and local botanicals.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20" />
        <path d="M2 4v16" />
        <path d="M2 12h4a4 4 0 0 1 4 4" />
        <path d="M2 8h8a4 4 0 0 1 4 4" />
        <path d="M18 18a6 6 0 0 0 0-12" />
      </svg>
    ),
    title: "Infinity Pools",
    desc: "Endless horizons — each pool designed to melt into the landscape.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Z" />
        <path d="M21 15v2" />
      </svg>
    ),
    title: "Farm-to-Table",
    desc: "Seasonal menus crafted by world‑renowned chefs using local ingredients.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: "Sunset Bar",
    desc: "Hand-crafted cocktails, ocean views, and music that moves the soul.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Wellness Studio",
    desc: "Daily yoga, meditation, and pilates in open‑air pavilions.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Concierge",
    desc: "Personalised excursions, private transfers, and bespoke experiences.",
  },
];

export default function AmenitiesSection() {
  return (
    <section className="amenities">
      <div className="amenities__inner">
        <span className="amenities__tag">AMENITIES</span>
        <h2 className="amenities__heading">Designed for Life&rsquo;s Pleasures</h2>

        <div className="amenities__grid">
          {amenities.map((a, i) => (
            <div className="amenities__card" key={i}>
              <div className="amenities__icon">{a.icon}</div>
              <h3 className="amenities__card-title">{a.title}</h3>
              <p className="amenities__card-desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}