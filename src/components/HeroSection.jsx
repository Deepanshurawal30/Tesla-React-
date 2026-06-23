import React from 'react';

export default function HeroSection() {
  return (
    <section id="hero" style={{
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      textAlign: 'center',
      paddingTop: '140px',
      paddingBottom: '60px',
      backgroundColor: '#0a0a0a',
      color: 'white',
      boxSizing: 'border-box',
      overflow: 'hidden'
    }}>
      {/* Background Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img 
          src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1920" 
          alt="Tesla Roadster" 
          style={{ width: '100%', hinhHeight: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
        />
      </div>

      {/* Heading Content */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 20px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: 0, letterSpacing: '1px' }}>
          Tesla Roadster
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#ccc', marginTop: '15px', maxWidth: '600px' }}>
          Designed for performance, aero efficiency, and pure unadulterated speed.
        </p>
      </div>

      {/* Buttons */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '20px', width: '100%', justifyContent: 'center', flexWrap: 'wrap', padding: '0 25px', boxSizing: 'border-box' }}>
        <button style={{ width: '200px', backgroundColor: '#3e6ae1', color: 'white', border: 'none', padding: '14px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase', fontSize: '12px' }}>
          Custom Order
        </button>
        <button style={{ width: '200px', backgroundColor: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '14px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase', fontSize: '12px', backdropFilter: 'blur(5px)' }}>
          Demo Drive
        </button>
      </div>
    </section>
  );
}