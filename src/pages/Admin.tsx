import React from 'react';
import { Settings, Package, Users, DollarSign } from 'lucide-react';

export const Admin = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 1.5rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Dashibodi ya Admin</h2>
      
      <div className="grid" style={{ marginBottom: '4rem' }}>
        <div className="product-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <Package size={40} color="var(--accent-color)" style={{ margin: '0 auto 1rem' }} />
          <h3>Bidhaa (8)</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Idadi ya bidhaa sokoni</p>
        </div>
        <div className="product-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <Users size={40} color="var(--success-color)" style={{ margin: '0 auto 1rem' }} />
          <h3>Wateja (124)</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Waliojisajili</p>
        </div>
        <div className="product-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <DollarSign size={40} color="var(--danger-color)" style={{ margin: '0 auto 1rem' }} />
          <h3>Mauzo</h3>
          <p style={{ color: 'var(--text-secondary)' }}>TZS 45,000,000</p>
        </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem' }}>Vitendo</h3>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className="btn btn-primary"><Package size={18} /> Ongeza Bidhaa</button>
        <button className="btn btn-glass"><Settings size={18} /> Mipangilio</button>
      </div>
    </div>
  );
};
