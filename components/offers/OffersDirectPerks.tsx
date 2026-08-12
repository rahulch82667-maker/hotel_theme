import { ShieldCheck, Utensils, Award, RefreshCw } from "lucide-react";

export default function OffersDirectPerks() {
  const perks = [
    {
      icon: <ShieldCheck size={26} className="gold-icon" />,
      title: "Best Rate Guarantee",
      desc: "Always receive the most competitive available rate when booking directly through our official site.",
    },
    {
      icon: <Utensils size={26} className="gold-icon" />,
      title: "Resort Dining Credit",
      desc: "Receive a $50 credit per stay towards our organic farm-to-table restaurants and sunset mixology bars.",
    },
    {
      icon: <Award size={26} className="gold-icon" />,
      title: "Priority Suite Upgrade",
      desc: "Enjoy automatic priority consideration for room and suite upgrades upon check-in based on availability.",
    },
    {
      icon: <RefreshCw size={26} className="gold-icon" />,
      title: "Flexible Rescheduling",
      desc: "Seamless 48-hour flexible cancellation or date modification on direct standard reservations.",
    },
  ];

  return (
    <section className="offers-perks-section">
      <div className="offers-container">
        <div className="offers-perks-header text-center">
          <span className="offers-section-eyebrow">DIRECT BOOKING ADVANTAGES</span>
          <h2 className="offers-section-title">The Privileges of Booking Direct</h2>
        </div>

        <div className="offers-perks-grid">
          {perks.map((p, idx) => (
            <div className="offers-perk-card" key={idx}>
              <div className="offers-perk-icon-wrap">{p.icon}</div>
              <h3 className="offers-perk-title">{p.title}</h3>
              <p className="offers-perk-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
