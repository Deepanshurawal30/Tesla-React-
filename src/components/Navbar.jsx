import React from 'react';

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'between',
      padding: '20px 40px',
      background: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(10px)',
      color: 'white',
      boxSizing: 'border-box'
    }}>
      <div style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px' }}>
        TESLA
      </div>
      
      <div style={{ display: 'flex', gap: '30px', margin: '0 auto' }}>
        <a href="#hero" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Vehicles</a>
        <a href="#specs" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Specifications</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Energy</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>Shop</a>
      </div>

      <div>
        <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
          Menu
        </button>
      </div>
    </nav>
  );
}