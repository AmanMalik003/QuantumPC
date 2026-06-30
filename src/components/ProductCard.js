import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';

function ProductCard({ product }) {
  const { dispatch } = useShop();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <Link to={`/product/${product.id}`} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none' }}>
      <div style={{ padding: '1rem', backgroundColor: 'white', borderBottom: '1px solid var(--color-border)' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '100%', height: '200px', objectFit: 'contain', mixBlendMode: 'multiply' }} 
        />
      </div>
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-accent-primary)', fontWeight: 'bold' }}>
            {product.brand}
          </span>
        </div>
        <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', flexGrow: 1 }}>{product.name}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${product.price.toFixed(2)}</span>
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
            onClick={handleAddToCart}
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
