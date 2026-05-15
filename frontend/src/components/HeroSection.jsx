import { Link } from "react-router-dom";
import heroBg from "../assets/hero-bg.jpg";

const MapPinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const SearchIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const HomeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 11 9-8 9 8" />
    <path d="M5 10v10h14V10" />
    <path d="M9 20v-6h6v6" />
  </svg>
);

const UsersIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const AwardIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const HandshakeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m11 17 2 2a2.8 2.8 0 0 0 4-4" />
    <path d="m14 14 2.5 2.5a2.8 2.8 0 0 0 4-4L16 8" />
    <path d="M7 8 2.5 12.5a2.8 2.8 0 0 0 4 4L9 14" />
    <path d="m8 9 3-3 5 2" />
  </svg>
);

const stats = [
  { icon: HomeIcon, value: "2,500+", label: "Properties" },
  { icon: UsersIcon, value: "1,200+", label: "Happy Clients" },
  { icon: AwardIcon, value: "15+", label: "Years Experience" },
  { icon: HandshakeIcon, value: "100%", label: "Trusted Service" },
];

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <img src={heroBg} alt="Luxury villa at sunset" className="hero-bg" width={1920} height={1080} />
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-subtitle">
          <span></span>
          Luxury Living Redefined
        </p>

        <h1 className="hero-title">
          Find Your <br />
          <span className="text-gold-gradient">Dream Home</span>
        </h1>

        <div className="title-divider"></div>

        <p className="hero-description">
          Discover exceptional properties in the world's most coveted locations.
          Where elegance meets extraordinary living.
        </p>

        <div className="hero-search">
          <label className="hero-search-input">
            <MapPinIcon />
            <input type="text" placeholder="Enter city or state" list="states-list" />
            <datalist id="states-list">
              <option value="Andhra Pradesh" />
              <option value="Telangana" />
              <option value="Karnataka" />
              <option value="Tamil Nadu" />
              <option value="Maharashtra" />
              <option value="Delhi" />
            </datalist>
          </label>

          <select aria-label="Property type">
            <option>Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Penthouse</option>
            <option>Estate</option>
          </select>

          <select aria-label="Price range">
            <option>Price Range</option>
            <option>Rs. 1,00,000 - Rs. 3,00,000</option>
            <option>Rs. 3,00,000 - Rs. 5,00,000</option>
            <option>Rs. 5,00,000+</option>
          </select>

          <Link to="/properties" className="hero-search-btn">
            <SearchIcon />
            Search
          </Link>
        </div>

        <div className="hero-stats">
          {stats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="hero-stat-icon"><stat.icon /></span>
              <span>
                <strong className="hero-stat-value">{stat.value}</strong>
                <span className="hero-stat-label">{stat.label}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
