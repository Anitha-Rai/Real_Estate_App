import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthSession } from "../lib/auth";

const BuildingIcon = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 58h48" />
    <path d="M20 58V28l16-14 16 14v30" />
    <path d="M28 58V36h16v22" />
    <path d="M8 58V42l12-8" />
    <path d="M64 58V42l-12-8" />
    <path d="M36 14v44" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21a8 8 0 0 0-16 0" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(localStorage.getItem("token")));

  useEffect(() => {
    const syncAuthState = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("storage", syncAuthState);
    window.addEventListener("focus", syncAuthState);

    return () => {
      window.removeEventListener("storage", syncAuthState);
      window.removeEventListener("focus", syncAuthState);
    };
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    setIsLoggedIn(false);
    setIsOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-mark"><BuildingIcon /></span>
          <span className="navbar-logo-copy">
            <span>
              The <span className="text-gold-gradient">Property</span>
              <span className="navbar-logo-light">-Collective</span>
            </span>
            <small>Luxury Living Redefined</small>
          </span>
        </Link>

        <ul className="navbar-links">
          <li><Link className="active" to="/">Home</Link></li>
          <li><Link to="/properties">Properties</Link></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {isLoggedIn ? (
          <button type="button" className="navbar-login" onClick={handleLogout}>
            <UserIcon />
            Logout
          </button>
        ) : (
          <Link to="/login" className="navbar-login">
            <UserIcon />
            Login
          </Link>
        )}

        <button className="navbar-toggle" type="button" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className={`navbar-mobile ${isOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/properties" onClick={() => setIsOpen(false)}>Properties</Link>
        <a href="#about" onClick={() => setIsOpen(false)}>About</a>
        <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        {isLoggedIn ? (
          <button type="button" className="navbar-mobile-auth" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
