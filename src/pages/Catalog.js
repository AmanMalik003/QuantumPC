import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

function Catalog() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '');
  }, [searchParams]);

  const categories = ['all', 'cpu', 'gpu', 'motherboard', 'ram', 'case', 'psu'];

  const filteredProducts = products.filter(product => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(term) || 
                          product.brand.toLowerCase().includes(term) ||
                          product.category.toLowerCase().includes(term) ||
                          (product.keywords && product.keywords.some(k => k.toLowerCase().includes(term)));
                          
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Component Catalog</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '2rem' }}>
        {/* Sidebar Filters */}
        <aside>
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', position: 'sticky', top: '5rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem 1rem 0.75rem 2.5rem', 
                    borderRadius: 'var(--radius-md)', 
                    backgroundColor: 'var(--color-bg-base)', 
                    border: '1px solid var(--color-border)',
                    color: 'white'
                  }}
                />
              </div>
            </div>

            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.125rem' }}>
                <Filter size={18} /> Categories
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {categories.map(category => (
                  <li key={category}>
                    <button 
                      style={{ 
                        width: '100%', 
                        textAlign: 'left', 
                        padding: '0.5rem', 
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: activeCategory === category ? 'var(--color-accent-primary-glow)' : 'transparent',
                        color: activeCategory === category ? 'white' : 'var(--color-text-secondary)',
                        textTransform: 'capitalize',
                        transition: 'all 0.2s'
                      }}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div>
          <div style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
            Showing {filteredProducts.length} results
          </div>
          
          {filteredProducts.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'var(--color-bg-surface)', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>No products found</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Catalog;
