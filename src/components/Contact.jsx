import React from 'react';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <div className="glass reveal" style={{ 
          padding: '4rem', 
          borderRadius: '30px', 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '4rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative glow */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle, rgba(0, 82, 212,0.1) 0%, transparent 70%)',
            zIndex: 0
          }}></div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
              Let's <span className="glow-text" style={{ color: 'var(--accent-blue)' }}>Collaborate</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem' }}>
              Ready to transform your ideas into reality? Partner with us to build the future of digital experiences and AI solutions.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Email</p>
                <a href="mailto:hello@nexus.ai" className="interactive hover-red" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 600, transition: 'color 0.3s' }}>hello@nexus.ai</a>
              </div>
              <div>
                <p style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Headquarters</p>
                <p style={{ color: 'white', fontSize: '1.2rem' }}>San Francisco, CA<br/>123 Innovation Drive</p>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <input type="text" placeholder="First Name" style={inputStyle} className="contact-input interactive" />
                <input type="text" placeholder="Last Name" style={inputStyle} className="contact-input interactive" />
              </div>
              <input type="email" placeholder="Email Address" style={inputStyle} className="contact-input interactive" />
              <select style={{...inputStyle, appearance: 'none'}} className="contact-input interactive">
                <option value="" disabled selected>Project Type</option>
                <option value="ai">AI Solution</option>
                <option value="web">Web Platform</option>
                <option value="mobile">Mobile App</option>
                <option value="other">Other</option>
              </select>
              <textarea placeholder="Tell us about your project..." rows="4" style={{...inputStyle, resize: 'none'}} className="contact-input interactive"></textarea>
              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .contact-input {
          background: rgba(0,0,0,0.5);
          border: 1px solid var(--border-glass);
          color: white;
          padding: 1rem 1.5rem;
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s;
        }
        .contact-input:focus {
          border-color: var(--accent-blue);
          box-shadow: 0 0 15px rgba(0, 82, 212,0.2);
          background: rgba(0,0,0,0.8);
        }
        .hover-red:hover { color: var(--accent-blue) !important; }
      `}} />
    </section>
  );
};

const inputStyle = {
  width: '100%',
};

export default Contact;
