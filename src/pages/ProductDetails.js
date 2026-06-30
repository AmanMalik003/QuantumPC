import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';

function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useShop();
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/catalog" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Catalog</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <Link to="/catalog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back to Catalog
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        {/* Product Image */}
        <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', maxWidth: '500px', height: 'auto', objectFit: 'contain' }} 
          />
        </div>

        {/* Product Info */}
        <div>
          <div style={{ textTransform: 'uppercase', color: 'var(--color-accent-primary)', fontWeight: 'bold', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            {product.brand}
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>{product.name}</h1>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-text-primary)', marginBottom: '2rem' }}>
            ${product.price.toFixed(2)}
          </div>

          <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
            {product.description}
          </p>

          <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', marginBottom: '2rem' }} onClick={handleAddToCart}>
            <ShoppingCart size={20} />
            Add to Cart
          </button>

          <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-text-secondary)' }}>
              <ShieldCheck color="var(--color-success)" /> 3 Year Warranty
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-text-secondary)' }}>
              <Truck color="var(--color-accent-primary)" /> Free Shipping
            </div>
          </div>

          {/* Specifications */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-border)' }}>Specifications</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
              {Object.entries(product.specs).map(([key, value]) => (
                <React.Fragment key={key}>
                  <div style={{ color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                  <div style={{ fontWeight: '500' }}>
                    {value.toString()}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
