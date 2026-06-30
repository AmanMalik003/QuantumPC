import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

function Home() {
  const featuredProducts = products.filter(p => p.isFeatured);

  // Water flow variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20
      }
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-bg-base)', overflow: 'hidden' }}>
      
      {/* Prebuilt Gaming PC / Custom Quotation Banner Section */}
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ fontSize: '2rem', marginBottom: '2rem', color: 'white' }}
          >
            Prebuilt Gaming PC
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="promo-banner"
          >
            <div className="promo-banner-content" style={{ textAlign: 'left' }}>
              <motion.h1 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{ fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '1.5rem', textTransform: 'uppercase', color: 'white' }}
              >
                LOOKING FOR A<br />
                <span style={{ color: 'white' }}>CUSTOM QUOTATION?</span>
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Link to="/builder" className="btn btn-yellow" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                  CLICK HERE TO KNOW MORE
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gamer's Paradise Image Grid Section */}
      <section style={{ padding: '6rem 0' }}>
        <motion.div 
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariants} style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
            Gamer's Paradise
          </motion.h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            
            {/* Category 1 */}
            <motion.div variants={itemVariants}>
              <Link to="/catalog" style={{ display: 'block', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '350px', position: 'relative' }}>
                <img 
                  src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=600&auto=format&fit=crop" 
                  alt="Headsets" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }} 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </Link>
            </motion.div>

            {/* Category 2 */}
            <motion.div variants={itemVariants}>
              <Link to="/catalog" style={{ display: 'block', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '350px', position: 'relative' }}>
                <img 
                  src="https://images.unsplash.com/photo-1563683075276-8f244116d405?q=80&w=600&auto=format&fit=crop" 
                  alt="Storage & Memory" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} 
                />
              </Link>
            </motion.div>

            {/* Category 3 */}
            <motion.div variants={itemVariants}>
              <Link to="/catalog" style={{ display: 'block', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '350px', position: 'relative' }}>
                <img 
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop" 
                  alt="Gaming Monitors" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }} 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </Link>
            </motion.div>

            {/* Category 4 */}
            <motion.div variants={itemVariants}>
              <Link to="/catalog" style={{ display: 'block', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '350px', position: 'relative' }}>
                <img 
                  src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=600&auto=format&fit=crop" 
                  alt="VR Gaming" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }} 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </Link>
            </motion.div>
            
          </div>
        </motion.div>
      </section>

      {/* Featured Products List */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--color-bg-surface)' }}>
        <motion.div 
          className="container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>Featured Products</h2>
            </div>
            <Link to="/catalog" style={{ color: 'var(--color-text-secondary)', fontWeight: 'bold' }}>
              View All
            </Link>
          </motion.div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

    </div>
  );
}

export default Home;
