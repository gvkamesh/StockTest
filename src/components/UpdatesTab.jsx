import { useEffect, useState } from 'react';
import { apiService } from '../services/api';

const CATEGORY_COLORS = {
  Technology: '#3b82f6',
  Finance: '#10b981',
  Retail: '#f59e0b',
  Metal: '#94a3b8',
  'Real Estate': '#8b5cf6',
  Others: '#ec4899',
};

export default function UpdatesTab() {
  const [updates, setUpdates] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    return apiService.subscribe('updates', (data) => setUpdates([...data]));
  }, []);

  const categories = ['All', ...Object.keys(CATEGORY_COLORS)];
  const filtered = filter === 'All' ? updates : updates.filter(u => u.category === filter);

  return (
    <div className="animate-fade-in flex-col" style={{ display: 'flex', gap: '1.5rem' }}>
      {/* Category filter pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '6px 16px',
              borderRadius: '16px',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: '0.8rem',
              transition: 'all 0.2s ease',
              background: filter === cat
                ? (cat === 'All' ? 'var(--accent-gradient)' : CATEGORY_COLORS[cat])
                : 'var(--bg-surface)',
              color: filter === cat ? '#fff' : 'var(--text-secondary)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Updates list */}
      <div className="glass-card" style={{ padding: 0 }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)' }}>
          <h3 className="text-xl">Live Market Feed — {filtered.length} stories</h3>
        </div>
        <div style={{ maxHeight: '65vh', overflowY: 'auto' }}>
          {filtered.map(update => {
            const isExpanded = expandedId === update.id;
            return (
              <div
                key={update.id}
                onClick={() => setExpandedId(isExpanded ? null : update.id)}
                style={{
                  padding: '16px 24px',
                  borderBottom: '1px solid var(--border-light)',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                  background: isExpanded ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
                }}
                onMouseOver={e => { if (!isExpanded) e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                onMouseOut={e => { if (!isExpanded) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        padding: '3px 10px',
                        borderRadius: '10px',
                        color: '#fff',
                        background: CATEGORY_COLORS[update.category] || 'var(--accent-primary)',
                      }}>
                        {update.category}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {new Date(update.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p style={{
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      lineHeight: 1.4,
                      color: 'var(--text-primary)',
                    }}>
                      {update.headline}
                    </p>
                    {isExpanded && (
                      <p style={{
                        marginTop: '12px',
                        fontSize: '0.88rem',
                        lineHeight: 1.7,
                        color: 'var(--text-secondary)',
                        animation: 'fadeIn 0.3s ease',
                      }}>
                        {update.detail}
                      </p>
                    )}
                  </div>
                  <span style={{
                    fontSize: '1.2rem',
                    color: 'var(--text-muted)',
                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease',
                    flexShrink: 0,
                    marginTop: '4px',
                  }}>
                    ▾
                  </span>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              ⏳ No updates for this category yet...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
