import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, User, Heart, ShoppingCart, ChevronDown, Cpu } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
  const { cartCount, cartTotal } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [isGamingHovered, setIsGamingHovered] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header style={{ backgroundColor: 'var(--color-bg-light)', color: 'var(--color-text-dark)', borderBottom: '1px solid var(--color-border-light)', position: 'relative', zIndex: 100 }}>
      {/* Top Bar (Categories & Links) */}
      <div style={{ borderBottom: '1px solid var(--color-border-light)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', height: '3rem', fontSize: '0.875rem', fontWeight: '500' }}>
          
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingRight: '2rem', borderRight: '1px solid var(--color-border-light)', height: '100%' }}>
            <Menu size={18} />
            Browse All Categories
          </button>

          <nav style={{ display: 'flex', gap: '2rem', paddingLeft: '2rem', height: '100%' }}>
            <Link to="/" style={{ color: location.pathname === '/' ? 'var(--color-accent-primary)' : 'inherit', display: 'flex', alignItems: 'center' }}>Home</Link>
            
            {/* Mega Menu Trigger */}
            <div 
              onMouseEnter={() => setIsGamingHovered(true)}
              onMouseLeave={() => setIsGamingHovered(false)}
              style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', height: '100%' }}
            >
              <Link to="/catalog" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                Gaming <ChevronDown size={14} style={{ transform: isGamingHovered ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
              </Link>

              {/* Mega Menu Overlay */}
              <AnimatePresence>
                {isGamingHovered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    style={{ 
                      position: 'absolute', 
                      top: '100%', 
                      left: 0, 
                      width: '100vw', 
                      backgroundColor: 'var(--color-bg-light)', 
                      borderTop: '1px solid var(--color-border-light)',
                      borderBottom: '1px solid var(--color-border-light)',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                      cursor: 'default'
                    }}
                  >
                    <div className="container" style={{ padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '2rem' }}>
                      
                      {/* Mega Menu Columns */}
                      <div>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--color-accent-primary)' }}>Gaming Mouse</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                          <li><Link to="/catalog" className="mega-link">Wired Gaming Mouse</Link></li>
                          <li><Link to="/catalog" className="mega-link">Wireless Gaming Mouse</Link></li>
                          <li><Link to="/catalog" className="mega-link">Razer Gaming Mouse</Link></li>
                          <li><Link to="/catalog" className="mega-link">Logitech Gaming Mouse</Link></li>
                          <li><Link to="/catalog" className="mega-link">Corsair Gaming Mouse</Link></li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--color-accent-primary)' }}>Gaming Keyboard</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                          <li><Link to="/catalog" className="mega-link">Mechanical Keyboards</Link></li>
                          <li><Link to="/catalog" className="mega-link">Wireless Keyboards</Link></li>
                          <li><Link to="/catalog" className="mega-link">TKL & 60% Keyboards</Link></li>
                          <li><Link to="/catalog" className="mega-link">Custom Keycaps</Link></li>
                        </ul>
                      </div>

                      <div>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--color-accent-primary)' }}>Audio</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                          <li><Link to="/catalog" className="mega-link">Gaming Headsets</Link></li>
                          <li><Link to="/catalog" className="mega-link">Wireless Audio</Link></li>
                        </ul>
                      </div>

                      {/* Mega Menu Images */}
                      <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem' }}>
                        <div style={{ flex: 1, borderRadius: 'var(--radius-md)', overflow: 'hidden', position: 'relative' }}>
                          <img src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=400&auto=format&fit=crop" alt="Premium Audio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', color: 'white', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Premium Audio Gear</div>
                        </div>
                        <div style={{ flex: 1, borderRadius: 'var(--radius-md)', overflow: 'hidden', position: 'relative' }}>
                          <img src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=400&auto=format&fit=crop" alt="Peripherals" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', color: 'white', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Next-Gen Peripherals</div>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link to="/catalog" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>Components <ChevronDown size={14} /></Link>
            <Link to="/builder" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: location.pathname === '/builder' ? 'var(--color-accent-primary)' : 'inherit' }}>PC Builds <ChevronDown size={14} /></Link>
            <Link to="/catalog" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>Monitors <ChevronDown size={14} /></Link>
            <Link to="/builder" style={{ color: 'var(--color-text-dark)', display: 'flex', alignItems: 'center' }}>Custom PC Quote</Link>
          </nav>
        </div>
      </div>

      {/* Main Header */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '5rem', gap: '2rem' }}>
        
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <div style={{ backgroundColor: 'var(--color-accent-yellow)', padding: '0.25rem', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Cpu size={24} color="black" />
          </div>
          <span style={{ fontSize: '1.75rem', fontWeight: '900', letterSpacing: '-0.05em', textTransform: 'uppercase', fontStyle: 'italic' }}>
            Quantum<span style={{ fontWeight: '400', fontStyle: 'normal' }}>PC</span>
          </span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: '800px', display: 'flex', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
          <select style={{ padding: '0 1rem', border: 'none', borderRight: '1px solid var(--color-border-light)', backgroundColor: 'var(--color-bg-light)', color: 'var(--color-text-muted)', outline: 'none', fontSize: '0.875rem' }}>
            <option>All Categories</option>
            <option>Components</option>
            <option>Peripherals</option>
          </select>
          <input 
            type="text" 
            placeholder="Search for products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1, padding: '0.75rem 1rem', border: 'none', outline: 'none', fontSize: '0.875rem' }}
          />
          <button type="submit" style={{ backgroundColor: 'var(--color-accent-primary)', color: 'white', padding: '0 2rem', fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer' }}>
            Search
          </button>
        </form>

        {/* User Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexShrink: 0 }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
            <User size={24} />
            <div style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>
              <div style={{ color: 'var(--color-text-muted)' }}>Login</div>
              <div style={{ fontWeight: 'bold' }}>Account</div>
            </div>
          </button>
          
          <button style={{ position: 'relative' }}>
            <Heart size={24} />
            <span style={{ position: 'absolute', top: '-6px', right: '-8px', backgroundColor: 'var(--color-accent-red)', color: 'white', fontSize: '0.65rem', fontWeight: 'bold', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>0</span>
          </button>

          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ position: 'relative' }}>
              <ShoppingCart size={24} />
              <span style={{ position: 'absolute', top: '-6px', right: '-8px', backgroundColor: 'var(--color-accent-red)', color: 'white', fontSize: '0.65rem', fontWeight: 'bold', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>
            </div>
            <div style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>
              <div style={{ color: 'var(--color-text-muted)' }}>Your Cart</div>
              <div style={{ fontWeight: 'bold' }}>Rs. {cartTotal.toFixed(2)}</div>
            </div>
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
