import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    { title: 'Aura AI', category: 'Machine Learning', image: 'linear-gradient(45deg, #0f0c29, #302b63, #24243e)' },
    { title: 'Nexus Pay', category: 'Fintech App', image: 'linear-gradient(45deg, #000000, #434343)' },
    { title: 'SynthWave', category: 'Digital Experience', image: 'linear-gradient(45deg, #141e30, #243b55)' },
    { title: 'Omni SaaS', category: 'Cloud Platform', image: 'linear-gradient(45deg, #000000, #0052D4)' },
  ];

  return (
    <section id="portfolio" style={{ padding: '8rem 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem' }}>
          <div>
            <h2 style={{ fontSize: '3rem', margin: 0 }}>Featured <span className="glow-text" style={{ color: 'var(--accent-blue)' }}>Work</span></h2>
          </div>
          <button className="btn-outline">View All Projects</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
          {projects.map((project, idx) => (
            <div key={idx} className="reveal interactive" style={{
              position: 'relative',
              height: '400px',
              borderRadius: '20px',
              overflow: 'hidden',
              cursor: 'pointer',
              background: project.image,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
            onMouseOver={(e) => {
              const overlay = e.currentTarget.querySelector('.overlay');
              const image = e.currentTarget.querySelector('.bg-image');
              const arrow = e.currentTarget.querySelector('.arrow');
              if (overlay) overlay.style.opacity = '0.8';
              if (image) image.style.transform = 'scale(1.1)';
              if (arrow) arrow.style.transform = 'translate(0, 0) scale(1)';
            }}
            onMouseOut={(e) => {
              const overlay = e.currentTarget.querySelector('.overlay');
              const image = e.currentTarget.querySelector('.bg-image');
              const arrow = e.currentTarget.querySelector('.arrow');
              if (overlay) overlay.style.opacity = '0.4';
              if (image) image.style.transform = 'scale(1)';
              if (arrow) arrow.style.transform = 'translate(-10px, 10px) scale(0)';
            }}>
              <div className="bg-image" style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: project.image,
                transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                zIndex: 1
              }}></div>
              
              <div className="overlay" style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'linear-gradient(to top, #000 0%, transparent 100%)',
                opacity: '0.4',
                transition: 'opacity 0.4s',
                zIndex: 2
              }}></div>

              <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                zIndex: 3
              }}>
                <p style={{ color: 'var(--accent-blue)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', marginBottom: '0.5rem' }}>{project.category}</p>
                <h3 style={{ fontSize: '2rem', margin: 0 }}>{project.title}</h3>
              </div>

              <div className="arrow" style={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'var(--accent-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 3,
                transform: 'translate(-10px, 10px) scale(0)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: '0 0 20px var(--accent-blue-glow)'
              }}>
                <ArrowUpRight color="white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
