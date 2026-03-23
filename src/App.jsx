import React, { useState, useEffect } from 'react';
import { generateMockStocks, generateMockUpdates, generateMockCurrency } from './services/mockData';
import { LineChart, Zap, Activity, Globe, LayoutDashboard } from 'lucide-react';
import StocksTab from './tabs/StocksTab';
import UpdatesTab from './tabs/UpdatesTab';
import CurrencyTab from './tabs/CurrencyTab';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('stocks');
  const [marketData, setMarketData] = useState(null);
  const [updatesData, setUpdatesData] = useState([]);
  const [currencyData, setCurrencyData] = useState([]);

  const refreshData = () => {
    setMarketData(generateMockStocks());
    setUpdatesData(generateMockUpdates());
    setCurrencyData(generateMockCurrency());
  };

  useEffect(() => {
    refreshData();
    // Simulate real-time ticks
    const interval = setInterval(refreshData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ background: 'var(--accent-gradient)', padding: '0.5rem', borderRadius: '12px' }}>
            <Activity color="#fff" size={24} />
          </div>
          <h2 style={{ fontSize: '1.25rem', letterSpacing: '-0.5px' }}>Nexus<span style={{ color: 'var(--accent-color)' }}>Market</span></h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button 
            className={`btn ${activeTab === 'stocks' ? 'active' : ''}`}
            onClick={() => setActiveTab('stocks')}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
          >
            <LayoutDashboard size={18} /> Market Overview
          </button>
          <button 
            className={`btn ${activeTab === 'updates' ? 'active' : ''}`}
            onClick={() => setActiveTab('updates')}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
          >
            <Zap size={18} /> Live Updates
          </button>
          <button 
            className={`btn ${activeTab === 'currency' ? 'active' : ''}`}
            onClick={() => setActiveTab('currency')}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
          >
            <Globe size={18} /> Global Currency
          </button>
        </nav>

        <div style={{ marginTop: 'auto', padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Market Status</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success-color)', fontWeight: '500', fontSize: '0.9rem' }}>
            <div style={{ width: '8px', height: '8px', background: 'var(--success-color)', borderRadius: '50%', boxShadow: '0 0 10px var(--success-color)' }}></div>
            Markets Open
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 className="fade-in">US Stock Market Agent</h1>
            <p className="text-muted fade-in" style={{ animationDelay: '0.1s' }}>Real-time analytics & insights across top market segments.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <LineChart size={16} /> Live Data Feed Connected
          </div>
        </header>

        <div className="fade-in" style={{ animationDelay: '0.2s', height: '100%' }}>
          {activeTab === 'stocks' && <StocksTab data={marketData} />}
          {activeTab === 'updates' && <UpdatesTab data={updatesData} />}
          {activeTab === 'currency' && <CurrencyTab data={currencyData} />}
        </div>
      </main>
    </div>
  );
}

export default App;
