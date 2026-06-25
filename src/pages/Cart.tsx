import React from 'react';
import { CreditCard, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Cart = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 1.5rem' }}>
      <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <ShoppingBag /> Kikapu Chako
      </h2>
      
      <div className="product-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <div style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          <h3>Kikapu chako kipo wazi</h3>
          <p>Tafadhali ongeza bidhaa kwenye kikapu chako ili kufanya manunuzi.</p>
        </div>
        <Link to="/" className="btn btn-primary">
          Endelea Kununua
        </Link>
      </div>
    </div>
  );
};
