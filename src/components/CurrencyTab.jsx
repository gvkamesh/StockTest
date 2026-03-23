import { useEffect, useState } from 'react';
import { apiService } from '../services/api';

export default function CurrencyTab() {
  const [currencies, setCurrencies] = useState([]);

  useEffect(() => {
    return apiService.subscribe('currencies', (data) => setCurrencies([...data]));
  }, []);

  const lastUpdated = currencies.find(c => c.lastUpdated)?.lastUpdated;

  return (
    <div className="animate-fade-in">
      <div className="glass-card" style={{ marginBottom: '24px', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 className="text-xl gradient-text">Live Exchange Rates</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Base currency: 🇺🇸 USD — Powered by Open Exchange Rates API
          </p>
        </div>
        {lastUpdated && (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Last updated: {new Date(lastUpdated).toLocaleTimeString()}
          </span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {currencies.map(c => (
          <div key={c.pair} className="glass-card" style={{ padding: '20px', transition: 'all 0.3s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.6rem' }}>{c.flag}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--accent-primary)' }}>{c.pair}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.name}</div>
                </div>
              </div>
              <div style={{
                padding: '4px 10px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: c.change >= 0 ? 'var(--status-up)' : 'var(--status-down)',
                background: c.change >= 0 ? 'var(--status-up-bg)' : 'var(--status-down-bg)',
              }}>
                {c.change >= 0 ? '▲' : '▼'} {Math.abs(c.change).toFixed(4)}%
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>
              {c.rate.toFixed(4)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
