import React, { useState } from 'react';
import { ShoppingCart, User, Search, Menu, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar = ({ onSearch }: { onSearch: (query: string) => void }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">
          Online Selling
        </Link>
        
        <div className="search-container">
          <Search size={20} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Tafuta bidhaa..." 
            className="search-input"
            value={query}
            onChange={handleSearch}
          />
        </div>

        <div className="nav-links">
          <Link to="/cart" className="btn btn-glass" style={{ padding: '0.5rem 1rem' }}>
            <ShoppingCart size={20} />
            Cart
          </Link>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            <User size={20} />
            Ingia
          </Link>
          <Link to="/admin" className="btn btn-glass" style={{ padding: '0.5rem 1rem', border: 'none' }}>
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
};
