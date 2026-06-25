import React from 'react';
import { Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export const Login = () => {
  return (
    <div className="container">
      <div className="auth-container animate-fade-in">
        <h2 className="auth-title">Ingia (Login)</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label className="form-label">Barua Pepe (Email)</label>
            <input type="email" className="form-input" placeholder="Weka barua pepe yako" />
          </div>
          <div className="form-group">
            <label className="form-label">Nenosiri (Password)</label>
            <input type="password" className="form-input" placeholder="Weka nenosiri" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem' }}>
            <LogIn size={20} />
            Ingia
          </button>
          
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Hujajisajili? <Link to="/register" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>Jisajili Hapa</Link>
          </div>
        </form>
      </div>
    </div>
  );
};
