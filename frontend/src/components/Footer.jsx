const PhoneIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
  const MailIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  );
  const MapPinIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
  
  const Footer = () => {
    return (
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <span className="text-gold-gradient">The Property</span>
                <span className="footer-brand-light">-Collective</span>
              </div>
              <p className="footer-brand-desc">
                Connecting discerning buyers with the world's most extraordinary properties since 2010.
              </p>
            </div>
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                {["Properties", "About Us", "Services", "Contact"].map((link) => (
                  <li key={link}><a href={`#${link.toLowerCase().replace(" ", "")}`}>{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Get in Touch</h4>
              <div className="footer-contact-item"><PhoneIcon /> +91 1234567</div>
              <div className="footer-contact-item"><MailIcon /> hello@thepropertycollective.com</div>
              <div className="footer-contact-item"><MapPinIcon /> Hitech-city, Hyderabad,Telangana</div>
            </div>
          </div>
          <div className="footer-bottom">
            © 2026 The Property-collective. All rights reserved.
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  