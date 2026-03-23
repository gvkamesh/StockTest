export const generateMockStocks = () => {
  const categories = ['Technology', 'Retail', 'Finance', 'Real Estate', 'Metal', 'Others'];
  const baseStocks = {
    Technology: [
      { symbol: 'AAPL', name: 'Apple Inc.', base: 175 },
      { symbol: 'MSFT', name: 'Microsoft Corp.', base: 410 },
      { symbol: 'GOOGL', name: 'Alphabet Inc.', base: 145 },
      { symbol: 'NVDA', name: 'NVIDIA Corp.', base: 850 },
      { symbol: 'META', name: 'Meta Platforms', base: 490 },
      { symbol: 'TSLA', name: 'Tesla Inc.', base: 180 },
      { symbol: 'AVGO', name: 'Broadcom Inc.', base: 1300 },
      { symbol: 'ORCL', name: 'Oracle Corp.', base: 125 },
      { symbol: 'CRM', name: 'Salesforce', base: 310 },
      { symbol: 'AMD', name: 'Advanced Micro', base: 175 }
    ],
    Retail: [
      { symbol: 'AMZN', name: 'Amazon.com', base: 175 },
      { symbol: 'WMT', name: 'Walmart Inc.', base: 60 },
      { symbol: 'HD', name: 'Home Depot', base: 380 },
      { symbol: 'COST', name: 'Costco', base: 730 },
      { symbol: 'TGT', name: 'Target Corp.', base: 170 },
      { symbol: 'LOW', name: 'Lowe\'s', base: 240 },
      { symbol: 'M', name: 'Macy\'s', base: 20 },
      { symbol: 'NKE', name: 'Nike Inc.', base: 100 },
      { symbol: 'TJM', name: 'TJX Companies', base: 100 },
      { symbol: 'BBY', name: 'Best Buy', base: 80 }
    ],
    Finance: [
      { symbol: 'JPM', name: 'JPMorgan Chase', base: 195 },
      { symbol: 'BAC', name: 'Bank of America', base: 37 },
      { symbol: 'V', name: 'Visa Inc.', base: 285 },
      { symbol: 'MA', name: 'Mastercard', base: 470 },
      { symbol: 'C', name: 'Citigroup', base: 60 },
      { symbol: 'GS', name: 'Goldman Sachs', base: 410 },
      { symbol: 'MS', name: 'Morgan Stanley', base: 90 },
      { symbol: 'AXP', name: 'American Express', base: 220 },
      { symbol: 'WFC', name: 'Wells Fargo', base: 55 },
      { symbol: 'BLK', name: 'BlackRock', base: 820 }
    ],
    'Real Estate': [
      { symbol: 'PLD', name: 'Prologis', base: 120 },
      { symbol: 'AMT', name: 'American Tower', base: 190 },
      { symbol: 'EQIX', name: 'Equinix', base: 800 },
      { symbol: 'WELL', name: 'Welltower', base: 95 },
      { symbol: 'SPG', name: 'Simon Property', base: 150 },
      { symbol: 'PSA', name: 'Public Storage', base: 280 },
      { symbol: 'O', name: 'Realty Income', base: 55 },
      { symbol: 'CCI', name: 'Crown Castle', base: 110 },
      { symbol: 'DLR', name: 'Digital Realty', base: 145 },
      { symbol: 'VICI', name: 'VICI Properties', base: 30 }
    ],
    Metal: [
      { symbol: 'NUE', name: 'Nucor Corp', base: 190 },
      { symbol: 'FCX', name: 'Freeport-McMoRan', base: 40 },
      { symbol: 'NEM', name: 'Newmont', base: 35 },
      { symbol: 'STLD', name: 'Steel Dynamics', base: 140 },
      { symbol: 'RS', name: 'Reliance Steel', base: 330 },
      { symbol: 'CLF', name: 'Cleveland-Cliffs', base: 20 },
      { symbol: 'X', name: 'U.S. Steel', base: 40 },
      { symbol: 'AA', name: 'Alcoa Corp', base: 30 },
      { symbol: 'RGLD', name: 'Royal Gold', base: 110 },
      { symbol: 'CENX', name: 'Century Aluminum', base: 15 }
    ],
    Others: [
      { symbol: 'UNH', name: 'UnitedHealth', base: 480 },
      { symbol: 'JNJ', name: 'Johnson & Johnson', base: 155 },
      { symbol: 'XOM', name: 'Exxon Mobil', base: 115 },
      { symbol: 'PG', name: 'Procter & Gamble', base: 160 },
      { symbol: 'CVX', name: 'Chevron', base: 150 },
      { symbol: 'ABBV', name: 'AbbVie', base: 175 },
      { symbol: 'MRK', name: 'Merck & Co.', base: 125 },
      { symbol: 'PEP', name: 'PepsiCo', base: 165 },
      { symbol: 'KO', name: 'Coca-Cola', base: 60 },
      { symbol: 'PFE', name: 'Pfizer', base: 27 }
    ]
  };

  const stocks = {};
  for (const cat of categories) {
    stocks[cat] = baseStocks[cat].map(s => {
      // Create some variance
      const variance = (Math.random() - 0.5) * 0.05; // +/- 2.5%
      const price = s.base * (1 + variance);
      const change = price - s.base;
      const changePercent = (change / s.base) * 100;
      return {
        ...s,
        price: price.toFixed(2),
        change: change.toFixed(2),
        changePercent: changePercent.toFixed(2)
      };
    }).sort((a,b) => b.price - a.price); // Top 10 internally sorted by price
  }
  return stocks;
};

export const generateMockUpdates = () => {
  return [
    { id: 1, category: 'Technology', time: 'Just now', text: 'NVIDIA hits new all-time high amidst AI chip demand surge.', type: 'bullish' },
    { id: 2, category: 'Finance', time: '2 mins ago', text: 'JPMorgan Chase announces increased dividend for next quarter.', type: 'bullish' },
    { id: 3, category: 'Retail', time: '15 mins ago', text: 'Target sees unexpected dip in discretionary spending.', type: 'bearish' },
    { id: 4, category: 'Real Estate', time: '1 hr ago', text: 'Commercial real estate sector stabilizes as remote work policies settle.', type: 'neutral' },
    { id: 5, category: 'Metal', time: '2 hrs ago', text: 'Gold futures climb amidst global market uncertainties.', type: 'bullish' },
    { id: 6, category: 'Technology', time: '3 hrs ago', text: 'Apple rumored to announce new AI partnership.', type: 'bullish' },
    { id: 7, category: 'Others', time: '4 hrs ago', text: 'Healthcare stocks rally following FDA approvals.', type: 'bullish' },
    { id: 8, category: 'Finance', time: '5 hrs ago', text: 'Federal Reserve hints at keeping interest rates steady.', type: 'neutral' }
  ];
};

export const generateMockCurrency = () => {
  // Base is USD = 1
  return [
    { code: 'EUR', name: 'Euro', baseRate: 0.92, symbol: '€' },
    { code: 'GBP', name: 'British Pound', baseRate: 0.79, symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', baseRate: 151.3, symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', baseRate: 83.2, symbol: '₹' },
    { code: 'CAD', name: 'Canadian Dollar', baseRate: 1.36, symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', baseRate: 1.53, symbol: 'A$' },
    { code: 'CHF', name: 'Swiss Franc', baseRate: 0.90, symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', baseRate: 7.23, symbol: '¥' }
  ].map(c => {
    // Variance +/- 0.5%
    const rate = c.baseRate * (1 + (Math.random() - 0.5) * 0.01);
    const change = rate - c.baseRate;
    const changePercent = (change / c.baseRate) * 100;
    return {
      ...c,
      rate: rate.toFixed(4),
      changePercent: changePercent.toFixed(2),
      isUp: change >= 0
    };
  });
};
