import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Product, formatPrice } from '../data/products';

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  return (
    <div className="product-card animate-fade-in">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.name}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          {product.description}
        </p>
        <div className="product-price">{formatPrice(product.price)}</div>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }}>
          <ShoppingCart size={18} />
          Weka Kwenye Kikapu
        </button>
      </div>
    </div>
  );
};
