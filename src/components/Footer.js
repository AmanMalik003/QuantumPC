import React from 'react';
import { Cpu, Globe, MessageCircle, Monitor } from 'lucide-react';

function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)', padding: '3rem 0', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Cpu size={28} color="var(--color-accent-primary)" />
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }} className="text-gradient">QuantumPC</span>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            The ultimate destination for premium PC components and custom builds. Built for gamers, by gamers.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--color-text-secondary)' }}>
            <li><a href="/catalog">All Products</a></li>
            <li><a href="/builder">PC Builder Tool</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1rem' }}>Connect With Us</h4>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ padding: '0.5rem', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}>
              <Globe size={20} />
            </a>
            <a href="#" style={{ padding: '0.5rem', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}>
              <MessageCircle size={20} />
            </a>
            <a href="#" style={{ padding: '0.5rem', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}>
              <Monitor size={20} />
            </a>
          </div>
        </div>

      </div>
      <div className="container" style={{ textAlign: 'center', marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
        <p>&copy; {new Date().getFullYear()} QuantumPC. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
