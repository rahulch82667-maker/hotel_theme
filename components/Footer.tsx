export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <span className="footer__logo-script">Casa Cook</span>
          <span className="footer__logo-sub">HOTELS</span>
          <p className="footer__tagline">
            Boutique escapes for the free-spirited traveller.
          </p>
        </div>

        {/* Links */}
        <div className="footer__cols">
          <div className="footer__col">
            <h4 className="footer__col-title">Hotels</h4>
            <a href="#">El Gouna</a>
            <a href="#">Rhodes</a>
            <a href="#">Ibiza</a>
            <a href="#">Kiotari</a>
            <a href="#">Chania</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Experiences</h4>
            <a href="#">Spa & Wellness</a>
            <a href="#">Dining</a>
            <a href="#">Excursions</a>
            <a href="#">Yoga Retreats</a>
            <a href="#">Weddings</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Sustainability</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Connect</h4>
            <div className="footer__social">
              <a href="#" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="Pinterest">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 0 0-3.74 19.25c-.1-.88-.16-1.77.04-2.58.18-.76 1.14-4.88 1.14-4.88s-.28-.56-.28-1.38c0-1.3.76-2.27 1.7-2.27.8 0 1.18.6 1.18 1.32 0 .8-.52 2-.78 3.12-.22.93.47 1.7 1.38 1.7 1.66 0 2.94-1.75 2.94-4.28 0-2.24-1.6-3.8-3.9-3.8-2.65 0-4.2 1.98-4.2 4.04 0 .8.3 1.66.68 2.13a.28.28 0 0 1 .07.27c-.07.3-.23.98-.26 1.12-.04.17-.13.2-.3.12-1.14-.53-1.85-2.2-1.85-3.54 0-2.88 2.1-5.52 6.03-5.52 3.16 0 5.62 2.25 5.62 5.27 0 3.14-1.98 5.67-4.73 5.67-.92 0-1.79-.48-2.09-1.04l-.57 2.16c-.2.8-.76 1.8-1.14 2.4A10 10 0 1 0 12 2z" />
                </svg>
              </a>
            </div>
            <p className="footer__newsletter-text">
              Subscribe for exclusive offers & travel inspiration.
            </p>
            <div className="footer__newsletter">
              <input type="email" placeholder="Your email" className="footer__input" />
              <button className="footer__submit">&rarr;</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} Casa Cook Hotels. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}