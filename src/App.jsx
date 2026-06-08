import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Navbar from './components/Navbar';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Handle Navbar scroll background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Update active section on scroll
      const sections = ['hero', 'services', 'portfolio', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom Cursor positioning
  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Smooth follower positioning
  useEffect(() => {
    let animationFrameId;
    
    const updateFollower = () => {
      setFollowerPos((prev) => {
        const dx = cursorPos.x - prev.x;
        const dy = cursorPos.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15
        };
      });
      animationFrameId = requestAnimationFrame(updateFollower);
    };

    updateFollower();
    return () => cancelAnimationFrame(animationFrameId);
  }, [cursorPos]);

  // Hover detection for custom cursor
  useEffect(() => {
    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.classList.contains('interactive') ||
        e.target.closest('.interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  // Scroll reveal Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div 
        className={`custom-cursor ${isHovered ? 'hover' : ''}`}
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      ></div>
      <div 
        className="custom-cursor-follower"
        style={{ left: `${followerPos.x}px`, top: `${followerPos.y}px` }}
      ></div>

      {/* Navigation Header */}
      <Navbar scrolled={scrolled} activeSection={activeSection} />

      {/* Page Sections */}
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-logo">
              <img src="/images/logo.png" alt="Ceynova Logo" style={{ height: '55px', width: 'fit-content', objectFit: 'contain', filter: 'brightness(1.2) drop-shadow(0 0 10px rgba(67, 100, 247, 0.45))' }} />
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: '320px' }}>
                Empowering businesses through cutting-edge artificial intelligence, immersive digital design, and robust software engineering.
              </p>
            </div>
            
            <div className="footer-links-col">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">AI Solutions</a></li>
                <li><a href="#services">Mobile Apps</a></li>
                <li><a href="#services">Web Platforms</a></li>
                <li><a href="#services">SaaS Products</a></li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#hero">About Us</a></li>
                <li><a href="#portfolio">Our Work</a></li>
                <li><a href="#hero">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="https://x.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                <li><a href="mailto:hello@ceynova.com">Email Us</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Ceynova Digital Solutions. All rights reserved.</p>
            <p>Designed for future experiences.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
