import React from 'react';

const Navbar = ({ scrolled, activeSection }) => {
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none' }}>
          <img 
            src="/images/logo.png" 
            alt="Ceynova Logo" 
            style={{ 
              height: '55px', 
              objectFit: 'contain', 
              filter: 'brightness(1.2) drop-shadow(0 0 10px rgba(67, 100, 247, 0.45))' 
            }} 
          />
        </a>

        <ul className="nav-links">
          <li>
            <a href="#hero" className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`}>Home</a>
          </li>
          <li>
            <a href="#services" className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}>Services</a>
          </li>
          <li>
            <a href="#portfolio" className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`}>Portfolio</a>
          </li>
          <li>
            <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
          </li>
          <li>
            <a href="#contact">
              <button className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
                Start a Project
              </button>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
