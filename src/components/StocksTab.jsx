import { useEffect, useState } from 'react';
import { apiService } from '../services/api';

function formatVolume(v) {
  if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M';
  if (v >= 1_000) return (v / 1_000).toFixed(0) + 'K';
  return v;
}

export default function StocksTab() {
  const [data, setData] = useState({});
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    return apiService.subscribe('stocks', (newData) => {
      setData({ ...newData });
      if (!activeCategory) setActiveCategory(Object.keys(newData)[0]);
    });
  }, [activeCategory]);

  const categories = Object.keys(data);

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* Category selector pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.875rem',
              transition: 'all 0.2s ease',
              background: activeCategory === cat ? 'var(--accent-gradient)' : 'var(--bg-surface)',
              color: activeCategory === cat ? '#fff' : 'var(--text-secondary)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stocks table for active category */}
      {activeCategory && data[activeCategory] && (
        <div className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)' }}>
            <h3 className="text-xl gradient-text">{activeCategory} — Top 10</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <th style={thStyle}>#</th>
                  <th style={{ ...thStyle, textAlign: 'left' }}>Ticker</th>
                  <th style={{ ...thStyle, textAlign: 'left' }}>Company</th>
                  <th style={thStyle}>Price</th>
                  <th style={thStyle}>Change</th>
                  <th style={thStyle}>Volume</th>
                  <th style={thStyle}>Mkt Cap</th>
                </tr>
              </thead>
              <tbody>
                {data[activeCategory].map((stock, i) => (
                  <tr key={stock.symbol} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background 0.2s' }}
                      onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                      onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={tdStyle}>{i + 1}</td>
                    <td style={{ ...tdStyle, textAlign: 'left' }}>
                      <span style={{ fontWeight: 700, color: 'var(--accent-primary)', letterSpacing: '0.03em' }}>
                        {stock.symbol}
                      </span>
                    </td>
                    <td style={{ ...tdStyle, textAlign: 'left', color: 'var(--text-secondary)' }}>
                      {stock.name}
                    </td>
                    <td style={{ ...tdStyle, fontWeight: 600 }}>
                      ${stock.price.toFixed(2)}
                    </td>
                    <td style={{
                      ...tdStyle,
                      fontWeight: 600,
                      color: stock.change >= 0 ? 'var(--status-up)' : 'var(--status-down)',
                    }}>
                      {stock.change >= 0 ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)}%
                    </td>
                    <td style={{ ...tdStyle, color: 'var(--text-muted)' }}>
                      {formatVolume(stock.volume)}
                    </td>
                    <td style={{ ...tdStyle, color: 'var(--text-muted)' }}>
                      ${stock.marketCap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const thStyle = {
  padding: '12px 16px',
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  textAlign: 'right',
};

const tdStyle = {
  padding: '14px 16px',
  fontSize: '0.9rem',
  textAlign: 'right',
};
