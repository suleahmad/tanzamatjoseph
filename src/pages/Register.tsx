import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export const Register = () => {
  return (
    <div className="container">
      <div className="auth-container animate-fade-in">
        <h2 className="auth-title">Jisajili (Register)</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label className="form-label">Jina Kamili</label>
            <input type="text" className="form-input" placeholder="Weka jina lako" />
          </div>
          <div className="form-group">
            <label className="form-label">Barua Pepe (Email)</label>
            <input type="email" className="form-input" placeholder="Weka barua pepe yako" />
          </div>
          <div className="form-group">
            <label className="form-label">Nenosiri (Password)</label>
            <input type="password" className="form-input" placeholder="Weka nenosiri" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem' }}>
            <UserPlus size={20} />
            Kamilisha Usajili
          </button>
          
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Tayari una akaunti? <Link to="/login" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>Ingia Hapa</Link>
          </div>
        </form>
      </div>
    </div>
  );
};
