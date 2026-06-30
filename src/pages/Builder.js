import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, AlertCircle, ShoppingCart, X, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, checkCompatibility } from '../data/products';
import { useShop } from '../context/ShopContext';

function Builder() {
  const { state, dispatch, builderTotal } = useShop();
  const navigate = useNavigate();
  const [activeCategoryModal, setActiveCategoryModal] = useState(null);

  const categories = [
    { id: 'cpu', name: 'Processor (CPU)' },
    { id: 'motherboard', name: 'Motherboard' },
    { id: 'ram', name: 'Memory (RAM)' },
    { id: 'gpu', name: 'Graphics Card (GPU)' },
    { id: 'case', name: 'Case' },
    { id: 'psu', name: 'Power Supply' }
  ];

  const { isCompatible, issues } = checkCompatibility(state.builderParts);

  const handleSelectProduct = (product) => {
    dispatch({ type: 'SELECT_BUILDER_PART', payload: { category: product.category, product } });
    setActiveCategoryModal(null);
  };

  const handleRemoveProduct = (category) => {
    dispatch({ type: 'REMOVE_BUILDER_PART', payload: { category } });
  };

  const handleAddBuildToCart = () => {
    dispatch({ type: 'ADD_BUILD_TO_CART' });
    navigate('/cart');
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', position: 'relative' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>PC Builder</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', maxWidth: '800px' }}>
        Select components to build your custom PC. Our compatibility engine will ensure all parts work together seamlessly.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
        {/* Builder List */}
        <div>
          {/* Compatibility Status Banner */}
          {Object.values(state.builderParts).some(p => p !== null) && (
            <div style={{ 
              padding: '1rem', 
              borderRadius: 'var(--radius-md)', 
              marginBottom: '2rem',
              backgroundColor: isCompatible ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${isCompatible ? 'var(--color-success)' : 'var(--color-danger)'}`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1rem'
            }}>
              {isCompatible ? <Check color="var(--color-success)" /> : <AlertCircle color="var(--color-danger)" />}
              <div>
                <h4 style={{ color: isCompatible ? 'var(--color-success)' : 'var(--color-danger)', marginBottom: '0.25rem' }}>
                  {isCompatible ? 'All selected parts are compatible' : 'Compatibility Issues Detected'}
                </h4>
                {!isCompatible && (
                  <ul style={{ color: 'var(--color-danger)', marginLeft: '1.5rem', fontSize: '0.875rem' }}>
                    {issues.map((issue, idx) => <li key={idx}>{issue}</li>)}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Component Slots */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {categories.map((cat) => {
              const selectedProduct = state.builderParts[cat.id];
              return (
                <div key={cat.id} className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ flex: '1' }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      {cat.name}
                    </div>
                    {selectedProduct ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '60px', height: '60px', objectFit: 'contain', backgroundColor: 'white', borderRadius: '4px' }} />
                        <div>
                          <h4 style={{ fontSize: '1.125rem' }}>{selectedProduct.name}</h4>
                          <span style={{ fontWeight: 'bold', color: 'var(--color-accent-primary)' }}>${selectedProduct.price.toFixed(2)}</span>
                        </div>
                      </div>
                    ) : (
                      <div style={{ color: 'var(--color-text-muted)' }}>No part selected</div>
                    )}
                  </div>
                  
                  <div>
                    {selectedProduct ? (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" onClick={() => setActiveCategoryModal(cat.id)}>Change</button>
                        <button className="btn" style={{ backgroundColor: 'transparent', color: 'var(--color-danger)' }} onClick={() => handleRemoveProduct(cat.id)}>
                          <X size={20} />
                        </button>
                      </div>
                    ) : (
                      <button className="btn btn-primary" onClick={() => setActiveCategoryModal(cat.id)}>
                        <Plus size={16} /> Choose {cat.name.split(' ')[0]}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Sidebar */}
        <aside>
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', position: 'sticky', top: '5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>Build Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.125rem' }}>
              <span>Total:</span>
              <span style={{ fontWeight: 'bold', color: 'var(--color-accent-primary)' }}>${builderTotal.toFixed(2)}</span>
            </div>
            
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '1rem' }}
              disabled={builderTotal === 0 || !isCompatible}
              onClick={handleAddBuildToCart}
            >
              <ShoppingCart size={18} />
              Add Build to Cart
            </button>
            
            {builderTotal === 0 && (
              <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                Select components to see total.
              </p>
            )}
            {builderTotal > 0 && !isCompatible && (
              <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-danger)' }}>
                Resolve compatibility issues before adding to cart.
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Part Selection Modal */}
      <AnimatePresence>
        {activeCategoryModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(4px)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
            onClick={() => setActiveCategoryModal(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              style={{
                backgroundColor: 'var(--color-bg-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                width: '100%',
                maxWidth: '800px',
                maxHeight: '80vh',
                display: 'flex',
                flexDirection: 'column'
              }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Select {categories.find(c => c.id === activeCategoryModal)?.name}</h2>
                <button onClick={() => setActiveCategoryModal(null)} style={{ color: 'var(--color-text-secondary)' }}><X size={24} /></button>
              </div>
              
              <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {products.filter(p => p.category === activeCategoryModal).map(product => (
                  <div key={product.id} className="card" style={{ display: 'flex', alignItems: 'center', padding: '1rem', gap: '1.5rem' }}>
                    <img src={product.image} alt={product.name} style={{ width: '80px', height: '80px', objectFit: 'contain', backgroundColor: 'white', borderRadius: '4px' }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{product.name}</h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>{product.description}</p>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                        {Object.entries(product.specs).slice(0, 3).map(([k, v]) => (
                          <span key={k}>{k}: {v.toString()}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-accent-primary)', marginBottom: '1rem' }}>
                        ${product.price.toFixed(2)}
                      </div>
                      <button className="btn btn-primary" onClick={() => handleSelectProduct(product)}>
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Builder;
