import React from 'react';
import { Newspaper, Bell } from 'lucide-react';

const UpdatesTab = ({ data }) => {
  if (!data || data.length === 0) return <div className="text-muted">Loading live updates...</div>;

  return (
    <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <Bell size={24} color="var(--accent-color)" />
        <h2>Live Market Feed</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
        {/* Timeline line */}
        <div style={{ position: 'absolute', left: '11px', top: '10px', bottom: '0', width: '2px', background: 'var(--glass-border)' }}></div>

        {data.map((update, idx) => {
          let badgeColor = 'var(--text-secondary)';
          let badgeBg = 'rgba(255,255,255,0.05)';
          if (update.type === 'bullish') {
            badgeColor = 'var(--success-color)';
            badgeBg = 'rgba(63, 185, 80, 0.1)';
          } else if (update.type === 'bearish') {
            badgeColor = 'var(--danger-color)';
            badgeBg = 'rgba(248, 81, 73, 0.1)';
          }

          return (
            <div key={update.id} className="fade-in" style={{ display: 'flex', gap: '1.5rem', position: 'relative', animationDelay: `${idx * 0.1}s` }}>
              <div style={{ 
                width: '24px', height: '24px', 
                borderRadius: '50%', 
                background: 'var(--bg-color)', 
                border: `2px solid ${badgeColor}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                zIndex: 1
              }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: badgeColor }}></div>
              </div>
              
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.02)', 
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '1.25rem',
                flex: 1
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: '600', 
                    textTransform: 'uppercase', 
                    letterSpacing: '1px',
                    color: badgeColor,
                    background: badgeBg,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px'
                  }}>{update.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{update.time}</span>
                </div>
                <p style={{ color: '#fff', fontSize: '1.05rem', lineHeight: '1.5' }}>
                  {update.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UpdatesTab;
