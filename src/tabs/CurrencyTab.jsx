import React from 'react';
import { ArrowLeftRight, TrendingUp, TrendingDown } from 'lucide-react';

const CurrencyTab = ({ data }) => {
  if (!data || data.length === 0) return <div className="text-muted">Loading exchange rates...</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeftRight size={20} color="var(--accent-color)" /> USD Exchange Rates
        </h2>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>Live tracked global currencies against 1 US Dollar (USD).</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
          {data.map((currency) => (
            <div 
              key={currency.code} 
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', color: '#fff', fontSize: '1.1rem' }}>USD / {currency.code}</span>
                <span style={{ 
                  background: 'var(--panel-bg)', 
                  width: '32px', height: '32px', 
                  borderRadius: '50%', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 'bold', color: 'var(--accent-color)'
                }}>
                  {currency.symbol}
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{currency.name}</div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '0.5rem' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#fff' }}>
                  {currency.rate}
                </div>
                <div style={{ 
                  display: 'flex', alignItems: 'center', gap: '0.2rem', 
                  fontSize: '0.85rem', fontWeight: '500',
                  color: currency.isUp ? 'var(--success-color)' : 'var(--danger-color)' 
                }}>
                  {currency.isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {currency.isUp ? '+' : ''}{currency.changePercent}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrencyTab;
