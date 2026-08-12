import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      {/* Left links */}
      <div className="nav__left">
        <Link href="/" className="nav__link">
          HOME
        </Link>
        <Link href="/rooms" className="nav__link">
          ROOMS
        </Link>
        <Link href="/offers" className="nav__link">
          OFFERS
        </Link>
      </div>

      {/* Center logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <div className="nav__logo">
          <span className="nav__logo-script">Casa Cook</span>
          <span className="nav__logo-sub">HOTELS</span>
        </div>
      </Link>

      {/* Right links */}
      <div className="nav__right">
        <Link href="/about" className="nav__link">ABOUT US</Link>
      </div>
    </nav>
  );
}
