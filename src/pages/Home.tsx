import React, { useState } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Home = ({ searchQuery }: { searchQuery: string }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Magari', 'Pikipiki', 'Simu', 'Vifaa vya Ujenzi'];

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1 className="animate-fade-in">Karibu kwenye Online Selling</h1>
          <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Nunua magari, pikipiki, simu na vifaa vya ujenzi kwa bei nafuu na uhakika.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }} className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <button className="btn btn-primary">Anza Kununua</button>
            <button className="btn btn-glass">Wasiliana Nasi</button>
          </div>
        </div>
      </section>

      <section className="categories container">
        <h2 className="section-title">Bidhaa Zetu</h2>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button 
              key={cat}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-glass'}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '4rem 0' }}>
            <h3>Hakuna bidhaa zilizopatikana</h3>
          </div>
        )}
      </section>
    </div>
  );
};
