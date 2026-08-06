export default function AboutSection() {
  return (
    <section className="about">
      <div className="about__inner">
        {/* Decorative label */}
        <span className="about__tag">SINCE 2016</span>

        <h2 className="about__heading">
          Where Bohemian Soul Meets
          <br />
          Mediterranean Luxury
        </h2>

        <p className="about__text">
          Casa Cook is a collection of curated boutique hotels set along the
          sun-drenched coasts of the Mediterranean. Each property is a love
          letter to its surroundings — raw, organic, and effortlessly refined.
          From the whitewashed Cycladic walls of Rhodes to the golden desert
          light of El Gouna, we craft escapes that feel less like a hotel and
          more like a way of life.
        </p>

        <div className="about__stats">
          <div className="about__stat">
            <span className="about__stat-number">10</span>
            <span className="about__stat-label">Destinations</span>
          </div>
          <div className="about__stat">
            <span className="about__stat-number">5★</span>
            <span className="about__stat-label">Hospitality</span>
          </div>
          <div className="about__stat">
            <span className="about__stat-number">100%</span>
            <span className="about__stat-label">Sustainable</span>
          </div>
        </div>
      </div>
    </section>
  );
}