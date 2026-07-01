import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

function Cart() {
  const { state, dispatch, cartTotal } = useShop();

  const handleRemove = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity: newQuantity } });
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Shopping Cart</h1>

      {state.cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'var(--color-bg-surface)', borderRadius: 'var(--radius-lg)' }}>
          <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>Looks like you haven't added any gear to your rig yet.</p>
          <Link to="/catalog" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
          {/* Cart Items */}
          <div>
            <div className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
              {state.cart.map((item) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid var(--color-border)', gap: '1.5rem' }}>
                  <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'contain', backgroundColor: 'white', borderRadius: 'var(--radius-md)' }} />
                  
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>
                      <Link to={`/product/${item.id}`}>{item.name}</Link>
                    </h3>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>{item.brand}</div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                        <button 
                          style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--color-bg-surface)' }}
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        >-</button>
                        <span style={{ padding: '0.25rem 1rem', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)' }}>
                          {item.quantity}
                        </span>
                        <button 
                          style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--color-bg-surface)' }}
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        >+</button>
                      </div>
                      <button 
                        style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-danger)', fontSize: '0.875rem' }}
                        onClick={() => handleRemove(item.id)}
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>

                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <aside>
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', position: 'sticky', top: '5rem' }}>
              <h3 style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>Order Summary</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
                <span>Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--color-text-secondary)' }}>
                <span>Tax (Estimated)</span>
                <span>₹{(cartTotal * 0.08).toFixed(2)}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)', fontSize: '1.25rem', fontWeight: 'bold' }}>
                <span>Total</span>
                <span className="text-gradient">₹{(cartTotal * 1.08).toFixed(2)}</span>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }} onClick={() => alert('Checkout simulation complete! This would proceed to a payment gateway.')}>
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              
              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                Secure checkout provided by simulated payment gateway.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
