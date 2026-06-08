import React, { useEffect, useState, useRef } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const phrases = ['AI Solutions', 'Mobile Apps', 'Web Platforms', 'SaaS Products', 'Digital Experiences'];

  useEffect(() => {
    let timer = setTimeout(() => {
      handleTyping();
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting]);

  const handleTyping = () => {
    const i = loopNum % phrases.length;
    const fullText = phrases[i];

    if (isDeleting) {
      setText(fullText.substring(0, text.length - 1));
      setTypingSpeed(50);
    } else {
      setText(fullText.substring(0, text.length + 1));
      setTypingSpeed(150);
    }

    if (!isDeleting && text === fullText) {
      setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }
  };

  const heroStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    paddingTop: '80px',
    position: 'relative',
    overflow: 'hidden'
  };

  return (
    <section id="hero" style={heroStyle}>
      {/* Background Particles Placeholder */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, background: 'radial-gradient(circle at center, rgba(0, 82, 212, 0.1) 0%, var(--bg-primary) 70%)' }}></div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Content */}
        <div className="reveal active" style={{ zIndex: 2 }}>
          <h1 style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Building the <br/> Future with <span className="glow-text" style={{ color: 'var(--accent-blue)' }}>AI</span>
          </h1>
          
          <h2 style={{ fontSize: '2rem', height: '3rem', color: 'var(--text-secondary)', fontWeight: 400, marginBottom: '2rem' }}>
            We create <span style={{ color: 'white', fontWeight: 600 }}>{text}</span><span className="cursor" style={{ animation: 'blink 1s infinite' }}>|</span>
          </h2>
          
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '500px' }}>
            Empowering businesses through cutting-edge artificial intelligence, immersive digital design, and robust software engineering. Welcome to the next generation of technology.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button className="btn-primary">Start a Project</button>
            <button className="btn-outline">Explore Work</button>
          </div>
          
          <div style={{ display: 'flex', gap: '3rem', marginTop: '4rem' }}>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--accent-blue)', marginBottom: '0.5rem' }} className="glow-text">98%</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Client Success</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--accent-blue)', marginBottom: '0.5rem' }} className="glow-text">250+</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Projects Delivered</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--accent-blue)', marginBottom: '0.5rem' }} className="glow-text">15x</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>ROI Generated</p>
            </div>
          </div>
        </div>

        {/* Right Content - Avatar */}
        <div className="reveal active" style={{ position: 'relative', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Glowing Halo */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            background: 'var(--accent-blue)',
            borderRadius: '50%',
            filter: 'blur(100px)',
            opacity: 0.3,
            animation: 'pulse 4s infinite alternate'
          }}></div>
          
          <img 
            src="/images/avatar.png" 
            alt="AI Robot Avatar" 
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              position: 'relative',
              zIndex: 2,
              filter: 'drop-shadow(0 0 30px rgba(0, 82, 212, 0.4))',
              animation: 'float 6s ease-in-out infinite'
            }}
          />
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0px); } }
        @keyframes pulse { 0% { opacity: 0.2; transform: scale(0.9); } 100% { opacity: 0.5; transform: scale(1.1); } }
      `}} />
    </section>
  );
};

export default Hero;
