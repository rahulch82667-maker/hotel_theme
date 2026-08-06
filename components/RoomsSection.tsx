import { Leaf, Waves, Sparkles } from "lucide-react";

const iconMap: Record<number, React.ReactNode> = {
  0: <Leaf size={40} strokeWidth={1.2} />,
  1: <Waves size={40} strokeWidth={1.2} />,
  2: <Waves size={40} strokeWidth={1.2} />,
  3: <Sparkles size={40} strokeWidth={1.2} />,
};

const rooms = [
  {
    name: "Garden Suite",
    desc: "Private terrace immersed in olive groves and lavender. Indoor-outdoor rain shower.",
    size: "55 m²",
    guests: "2 Adults",
    accent: "#7a9a8a",
  },
  {
    name: "Sea View Room",
    desc: "Floor-to-ceiling windows framing endless blue. King bed, deep-soak tub, ocean breeze.",
    size: "42 m²",
    guests: "2 Adults",
    accent: "#8aabc0",
  },
  {
    name: "Pool Villa",
    desc: "Your own infinity plunge pool, sun deck, and outdoor lounge. Ultimate privacy.",
    size: "85 m²",
    guests: "2 Adults + 1 Child",
    accent: "#b0a88a",
  },
  {
    name: "Penthouse Suite",
    desc: "Panoramic rooftop views, private bar, and a expansive wrap-around terrace.",
    size: "110 m²",
    guests: "4 Adults",
    accent: "#9a8a7a",
  },
];

export default function RoomsSection() {
  return (
    <section className="rooms">
      <div className="rooms__inner">
        <span className="rooms__tag">ROOMS & SUITES</span>
        <h2 className="rooms__heading">Where You&rsquo;ll Stay</h2>

        <div className="rooms__grid">
          {rooms.map((r, i) => (
            <div className="rooms__card" key={i}>
              <div
                className="rooms__card-image"
                style={{ background: r.accent + "22" }}
              >
                <span className="rooms__card-icon">{iconMap[i]}</span>
              </div>
              <div className="rooms__card-body">
                <div className="rooms__card-meta">
                  <span>{r.size}</span>
                  <span className="rooms__dot">&middot;</span>
                  <span>{r.guests}</span>
                </div>
                <h3 className="rooms__card-name">{r.name}</h3>
                <p className="rooms__card-desc">{r.desc}</p>
                <a href="#" className="rooms__card-cta">
                  VIEW DETAILS &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}