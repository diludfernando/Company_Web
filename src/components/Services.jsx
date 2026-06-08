import React from 'react';
import { Cpu, Smartphone, Globe, Cloud, Zap, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    { icon: <Cpu size={32} color="var(--accent-blue)" />, title: 'AI Solutions', desc: 'Custom machine learning models, natural language processing, and predictive analytics to automate and scale your business.' },
    { icon: <Smartphone size={32} color="var(--accent-blue)" />, title: 'Mobile Apps', desc: 'High-performance, intuitive iOS and Android applications built with modern frameworks and pixel-perfect design.' },
    { icon: <Globe size={32} color="var(--accent-blue)" />, title: 'Web Platforms', desc: 'Scalable, responsive, and blazing-fast web applications utilizing the latest frontend and backend technologies.' },
    { icon: <Cloud size={32} color="var(--accent-blue)" />, title: 'SaaS Products', desc: 'End-to-end software as a service development, from concept and architecture to deployment and scaling.' },
    { icon: <Zap size={32} color="var(--accent-blue)" />, title: 'Digital Experiences', desc: 'Immersive UI/UX design featuring 3D elements, micro-animations, and next-generation interactive storytelling.' },
    { icon: <Shield size={32} color="var(--accent-blue)" />, title: 'Cybersecurity', desc: 'Enterprise-grade security audits, penetration testing, and secure architecture implementation for your digital assets.' },
  ];

  return (
    <section id="services" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '3rem', display: 'inline-block', position: 'relative' }}>
            Our <span className="glow-text" style={{ color: 'var(--accent-blue)' }}>Expertise</span>
            <div style={{ position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', width: '60px', height: '4px', background: 'var(--accent-blue)', borderRadius: '2px', boxShadow: '0 0 10px var(--accent-blue-glow)' }}></div>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '2rem auto 0', fontSize: '1.1rem' }}>
            We leverage cutting-edge technology to build solutions that redefine industries and elevate brands.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {services.map((service, idx) => (
            <div key={idx} className="reveal interactive" style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-glass)',
              borderRadius: '20px',
              padding: '3rem 2rem',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.borderColor = 'var(--accent-blue)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0, 82, 212, 0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-glass)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: 'rgba(0, 82, 212, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2rem',
                border: '1px solid rgba(0, 82, 212, 0.3)'
              }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{service.desc}</p>
              
              {/* Subtle gradient overlay on hover */}
              <div className="hover-gradient" style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(135deg, rgba(0, 82, 212,0.05) 0%, transparent 100%)',
                opacity: 0,
                transition: 'opacity 0.4s',
                pointerEvents: 'none'
              }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
