// ── Stock definitions with realistic seed prices ────────────────────────
const CATEGORIES = {
  Technology: [
    { symbol: 'AAPL', name: 'Apple Inc.', seedPrice: 178 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', seedPrice: 415 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', seedPrice: 155 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', seedPrice: 880 },
    { symbol: 'META', name: 'Meta Platforms', seedPrice: 500 },
    { symbol: 'TSLA', name: 'Tesla Inc.', seedPrice: 175 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', seedPrice: 185 },
    { symbol: 'AMD', name: 'Advanced Micro Devices', seedPrice: 170 },
    { symbol: 'CRM', name: 'Salesforce Inc.', seedPrice: 300 },
    { symbol: 'INTC', name: 'Intel Corp.', seedPrice: 42 },
  ],
  Retail: [
    { symbol: 'WMT', name: 'Walmart Inc.', seedPrice: 175 },
    { symbol: 'COST', name: 'Costco Wholesale', seedPrice: 730 },
    { symbol: 'HD', name: 'Home Depot Inc.', seedPrice: 370 },
    { symbol: 'TGT', name: 'Target Corp.', seedPrice: 155 },
    { symbol: 'LOW', name: "Lowe's Companies", seedPrice: 240 },
    { symbol: 'TJX', name: 'TJX Companies', seedPrice: 100 },
    { symbol: 'ROST', name: 'Ross Stores', seedPrice: 145 },
    { symbol: 'DG', name: 'Dollar General', seedPrice: 135 },
    { symbol: 'DLTR', name: 'Dollar Tree Inc.', seedPrice: 140 },
    { symbol: 'BBY', name: 'Best Buy Co.', seedPrice: 82 },
  ],
  Finance: [
    { symbol: 'JPM', name: 'JPMorgan Chase', seedPrice: 195 },
    { symbol: 'BAC', name: 'Bank of America', seedPrice: 35 },
    { symbol: 'WFC', name: 'Wells Fargo', seedPrice: 55 },
    { symbol: 'GS', name: 'Goldman Sachs', seedPrice: 420 },
    { symbol: 'MS', name: 'Morgan Stanley', seedPrice: 88 },
    { symbol: 'C', name: 'Citigroup Inc.', seedPrice: 56 },
    { symbol: 'BLK', name: 'BlackRock Inc.', seedPrice: 810 },
    { symbol: 'SCHW', name: 'Charles Schwab', seedPrice: 72 },
    { symbol: 'AXP', name: 'American Express', seedPrice: 230 },
    { symbol: 'V', name: 'Visa Inc.', seedPrice: 280 },
  ],
  'Real Estate': [
    { symbol: 'PLD', name: 'Prologis Inc.', seedPrice: 130 },
    { symbol: 'AMT', name: 'American Tower', seedPrice: 200 },
    { symbol: 'CCI', name: 'Crown Castle', seedPrice: 110 },
    { symbol: 'EQIX', name: 'Equinix Inc.', seedPrice: 810 },
    { symbol: 'SPG', name: 'Simon Property Group', seedPrice: 155 },
    { symbol: 'O', name: 'Realty Income', seedPrice: 55 },
    { symbol: 'PSA', name: 'Public Storage', seedPrice: 290 },
    { symbol: 'WELL', name: 'Welltower Inc.', seedPrice: 100 },
    { symbol: 'DLR', name: 'Digital Realty', seedPrice: 140 },
    { symbol: 'AVB', name: 'AvalonBay Comms.', seedPrice: 195 },
  ],
  Metal: [
    { symbol: 'NEM', name: 'Newmont Corp.', seedPrice: 42 },
    { symbol: 'FCX', name: 'Freeport-McMoRan', seedPrice: 45 },
    { symbol: 'NUE', name: 'Nucor Corp.', seedPrice: 175 },
    { symbol: 'STLD', name: 'Steel Dynamics', seedPrice: 130 },
    { symbol: 'AA', name: 'Alcoa Corp.', seedPrice: 32 },
    { symbol: 'CLF', name: 'Cleveland-Cliffs', seedPrice: 20 },
    { symbol: 'RS', name: 'Reliance Inc.', seedPrice: 300 },
    { symbol: 'X', name: 'United States Steel', seedPrice: 40 },
    { symbol: 'GOLD', name: 'Barrick Gold', seedPrice: 18 },
    { symbol: 'RIO', name: 'Rio Tinto PLC', seedPrice: 68 },
  ],
  Others: [
    { symbol: 'JNJ', name: 'Johnson & Johnson', seedPrice: 155 },
    { symbol: 'PG', name: 'Procter & Gamble', seedPrice: 165 },
    { symbol: 'UNH', name: 'UnitedHealth Group', seedPrice: 530 },
    { symbol: 'KO', name: 'Coca-Cola Co.', seedPrice: 62 },
    { symbol: 'PEP', name: 'PepsiCo Inc.', seedPrice: 175 },
    { symbol: 'MRK', name: 'Merck & Co.', seedPrice: 125 },
    { symbol: 'ABT', name: 'Abbott Labs', seedPrice: 110 },
    { symbol: 'LLY', name: 'Eli Lilly & Co.', seedPrice: 780 },
    { symbol: 'DIS', name: 'Walt Disney Co.', seedPrice: 115 },
    { symbol: 'NFLX', name: 'Netflix Inc.', seedPrice: 620 },
  ],
};

const CATEGORY_NAMES = Object.keys(CATEGORIES);

// ── Finnhub integration ─────────────────────────────────────────────────
let finnhubApiKey = localStorage.getItem('finnhub_api_key') || '';
let isLive = false;
let lastFetchTime = null;

export function setApiKey(key) {
  finnhubApiKey = key;
  localStorage.setItem('finnhub_api_key', key);
}

export function getApiKey() {
  return finnhubApiKey;
}

async function fetchFinnhubQuote(symbol) {
  if (!finnhubApiKey) return null;
  try {
    const res = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${finnhubApiKey}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    // Finnhub quote: c = current, d = change, dp = percent change, h = high, l = low, o = open, pc = prev close
    if (data && data.c && data.c > 0) {
      return {
        price: data.c,
        change: data.dp || 0, // percent change
        high: data.h,
        low: data.l,
        open: data.o,
        prevClose: data.pc,
      };
    }
    return null;
  } catch {
    return null;
  }
}

// Batch fetch all stocks (respecting 60 calls/minute rate limit)
async function fetchAllStockQuotes() {
  if (!finnhubApiKey) return false;
  const allSymbols = [];
  CATEGORY_NAMES.forEach(cat => {
    CATEGORIES[cat].forEach(s => allSymbols.push({ ...s, category: cat }));
  });

  let successCount = 0;
  // Fetch in batches of 10 with small delay to respect rate limits
  for (let i = 0; i < allSymbols.length; i += 10) {
    const batch = allSymbols.slice(i, i + 10);
    const results = await Promise.all(
      batch.map(s => fetchFinnhubQuote(s.symbol).then(r => ({ ...s, result: r })))
    );
    results.forEach(({ symbol, name, category, result }) => {
      if (result) {
        const existing = stocksData[category].find(s => s.symbol === symbol);
        if (existing) {
          existing.price = result.price;
          existing.change = result.change;
          existing.high = result.high;
          existing.low = result.low;
          existing.open = result.open;
          existing.prevClose = result.prevClose;
          existing.isLive = true;
        }
        successCount++;
      }
    });
    // Small delay between batches
    if (i + 10 < allSymbols.length) {
      await new Promise(r => setTimeout(r, 1200));
    }
  }

  isLive = successCount > 0;
  lastFetchTime = isLive ? new Date().toISOString() : null;
  return isLive;
}

// ── Initialize stock data with seed prices ──────────────────────────────
const stocksData = {};
CATEGORY_NAMES.forEach(cat => {
  stocksData[cat] = CATEGORIES[cat].map(stock => ({
    symbol: stock.symbol,
    name: stock.name,
    price: stock.seedPrice,
    change: 0,
    high: stock.seedPrice * 1.01,
    low: stock.seedPrice * 0.99,
    open: stock.seedPrice,
    prevClose: stock.seedPrice,
    volume: Math.floor(Math.random() * 10000000) + 500000,
    marketCap: (stock.seedPrice * (Math.random() * 5 + 1)).toFixed(0) + 'B',
    isLive: false,
  }));
});

// ── Currency: real-time via free API ────────────────────────────────────
const CURRENCY_PAIRS = [
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬' },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽' },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷' },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷' },
];

let currenciesData = CURRENCY_PAIRS.map(c => ({
  pair: `USD/${c.code}`,
  name: c.name,
  flag: c.flag,
  rate: 1,
  prevRate: 1,
  change: 0,
  lastUpdated: null,
}));

async function fetchLiveRates() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    const json = await res.json();
    if (json && json.rates) {
      currenciesData = currenciesData.map(c => {
        const code = c.pair.split('/')[1];
        const newRate = json.rates[code] ?? c.rate;
        return {
          ...c,
          prevRate: c.rate,
          rate: newRate,
          change: c.rate !== 1 ? ((newRate - c.prevRate) / c.prevRate) * 100 : 0,
          lastUpdated: new Date().toISOString(),
        };
      });
    }
  } catch (err) {
    console.warn('FX API fetch failed:', err.message);
  }
}

// ── Market Updates ──────────────────────────────────────────────────────
const NEWS_TEMPLATES = {
  Technology: [
    { headline: 'NVIDIA unveils next-gen AI accelerator chips at GTC keynote', detail: 'The new Blackwell Ultra GPUs promise 4x inference performance over the previous generation. Major cloud providers already announced deployment timelines, sending semiconductor stocks higher in after-hours trading.' },
    { headline: 'Apple announces record services revenue in Q1 earnings call', detail: "Apple's services segment including App Store, iCloud, and Apple TV+ hit $25B in quarterly revenue. CEO Tim Cook highlighted the growth of Apple Intelligence features driving higher engagement across the ecosystem." },
    { headline: 'Microsoft Azure growth accelerates to 32% year-over-year', detail: "Cloud computing demand continues to surge as enterprise AI adoption drives companies to expand their Azure infrastructure. Microsoft's Copilot integration across Office apps is showing strong enterprise uptake." },
    { headline: 'Meta reports surge in Reels ad revenue, boosting social media sector', detail: 'Meta Platforms beat analyst estimates with Reels generating over $10B annually. The AI-driven recommendation engine is keeping users engaged 25% longer, translating to higher ad impression rates.' },
    { headline: 'AMD gains server market share with MI350 AI chips', detail: "AMD's datacenter GPU revenue tripled year-over-year as hyperscalers diversify their AI chip suppliers beyond NVIDIA. The MI350 series offers competitive price-performance for inference workloads." },
  ],
  Finance: [
    { headline: 'Federal Reserve signals pause on rate cuts amid sticky inflation', detail: 'Fed Chair Jerome Powell indicated the central bank will hold rates steady at 4.25-4.50% through Q2 2026, citing persistent services inflation above the 2% target. Markets repriced expectations, with the 10-year Treasury yield climbing 8 basis points.' },
    { headline: 'JPMorgan reports record trading revenue on market volatility', detail: 'JPMorgan Chase posted $9.2B in trading revenue, benefiting from elevated volatility in fixed income and commodities markets. CEO Jamie Dimon flagged geopolitical risks as a key driver of client hedging activity.' },
    { headline: 'Goldman Sachs expands wealth management division', detail: 'Goldman Sachs announced a strategic pivot toward high-net-worth advisory, targeting $1T in assets under management. The move aims to stabilize revenue streams and reduce dependence on volatile trading income.' },
    { headline: 'Major banks increase credit loss provisions on consumer weakness', detail: 'Bank of America, Wells Fargo, and Citigroup all raised their allowances for credit losses, reflecting rising delinquencies in auto loans and credit cards among lower-income borrowers.' },
  ],
  Retail: [
    { headline: 'Walmart raises full-year guidance on strong grocery demand', detail: "Walmart boosted its annual revenue forecast by $4B, driven by market share gains in grocery. The retailer's e-commerce sales grew 27%, with same-day delivery now representing 30% of online orders." },
    { headline: 'Target invests $5B in store remodels and supply chain upgrades', detail: 'Target announced a multi-year capital plan focusing on small-format urban stores and AI-powered inventory management. The company aims to reduce out-of-stock incidents by 40% by end of 2027.' },
    { headline: 'Consumer confidence index dips, raising concerns for retail sector', detail: "The Conference Board's Consumer Confidence Index fell to 98.5 from 102.3, with consumers expressing growing concerns about job prospects and inflation. Discretionary spending categories showed the most caution." },
  ],
  Metal: [
    { headline: 'Gold prices surge past $2,800/oz on geopolitical uncertainty', detail: 'Gold hit new all-time highs as central bank buying accelerated, particularly from China and India. Analysts see gold reaching $3,000/oz by end of 2026 if global tensions persist and real yields stay low.' },
    { headline: 'Copper rally continues as electrification demand outpaces supply', detail: 'Copper futures rose to $4.80/lb, reflecting growing demand from EV manufacturing, grid upgrades, and data center construction. Mine supply constraints in Chile and Peru are exacerbating the deficit.' },
    { headline: 'Steel tariff concerns weigh on U.S. steel producers', detail: 'United States Steel and Cleveland-Cliffs shares declined after reports of potential trade policy changes that could affect import tariffs on steel from allied nations. Industry groups warned of potential price instability.' },
  ],
  'Real Estate': [
    { headline: 'Data center REITs outperform as AI infrastructure demand booms', detail: 'Equinix and Digital Realty posted double-digit revenue growth as hyperscalers race to build out AI computing capacity. Vacancy rates for data center space dropped below 3% in major markets like Northern Virginia and Dallas.' },
    { headline: 'Office vacancy rates remain elevated in major metros', detail: 'The national office vacancy rate held at 19.2%, with San Francisco and New York showing the highest levels. However, Class A office properties in Sunbelt markets are beginning to see improved leasing activity.' },
    { headline: 'Housing starts fall 8% as mortgage rates hover near 7%', detail: 'New residential construction declined as elevated borrowing costs continue to suppress demand. Builders reported cancellation rates ticking up, though existing home inventory remains historically low.' },
  ],
  Others: [
    { headline: 'Eli Lilly weight-loss drug Mounjaro drives record pharmaceutical sales', detail: 'Eli Lilly reported $4.5B in quarterly Mounjaro sales, far exceeding estimates. The company is expanding manufacturing capacity with a new $2.5B facility in Indiana to meet surging global demand for GLP-1 medications.' },
    { headline: 'Netflix adds 15M subscribers on live sports and gaming push', detail: "Netflix's expansion into live events including NFL Christmas games and WWE programming helped drive subscriber growth. The ad-supported tier now accounts for 40% of new sign-ups in available markets." },
    { headline: 'Disney theme park revenue hits record high despite price increases', detail: 'Walt Disney Company reported all-time high theme park and experiences revenue of $9.1B, with per-capita guest spending up 12%. The upcoming Epic Universe park is expected to further boost the segment.' },
  ],
};

let updatesData = [];
CATEGORY_NAMES.forEach(cat => {
  const templates = NEWS_TEMPLATES[cat] || [];
  templates.forEach((t, i) => {
    updatesData.push({
      id: `${cat}-${i}`,
      time: new Date(Date.now() - 1000 * 60 * (i * 12 + Math.random() * 10)).toISOString(),
      category: cat,
      headline: t.headline,
      detail: t.detail,
    });
  });
});
updatesData.sort((a, b) => new Date(b.time) - new Date(a.time));

// ── Service Class ───────────────────────────────────────────────────────
class ApiService {
  constructor() {
    this.listeners = {
      stocks: new Set(),
      currencies: new Set(),
      updates: new Set(),
      status: new Set(),
    };

    // Initial FX fetch
    fetchLiveRates().then(() => this.notify('currencies', currenciesData));

    // Try to fetch live stock data if API key is stored
    if (finnhubApiKey) {
      this.refreshStocks();
    }

    // Re-fetch stocks every 30s if live
    setInterval(() => {
      if (finnhubApiKey) this.refreshStocks();
    }, 30000);

    // Re-fetch FX every 60s
    setInterval(() => this.refreshCurrencies(), 60000);

    // New update every 20s
    setInterval(() => this.tickUpdates(), 20000);
  }

  async refreshStocks() {
    this.notify('status', { loading: true, message: 'Fetching live stock data...' });
    const success = await fetchAllStockQuotes();
    if (success) {
      // Deep clone for notification
      const snapshot = {};
      CATEGORY_NAMES.forEach(cat => {
        snapshot[cat] = stocksData[cat].map(s => ({ ...s }));
      });
      this.notify('stocks', snapshot);
      this.notify('status', {
        loading: false,
        isLive: true,
        message: `Live data via Finnhub — Last updated: ${new Date().toLocaleTimeString()}`,
      });
    } else {
      // Emit seed data
      const snapshot = {};
      CATEGORY_NAMES.forEach(cat => {
        snapshot[cat] = stocksData[cat].map(s => ({ ...s }));
      });
      this.notify('stocks', snapshot);
      this.notify('status', {
        loading: false,
        isLive: false,
        message: 'Using seed data — Enter your Finnhub API key for live prices',
      });
    }
  }

  async refreshCurrencies() {
    await fetchLiveRates();
    this.notify('currencies', currenciesData);
  }

  tickUpdates() {
    const cat = CATEGORY_NAMES[Math.floor(Math.random() * CATEGORY_NAMES.length)];
    const templates = NEWS_TEMPLATES[cat] || [];
    if (templates.length === 0) return;
    const t = templates[Math.floor(Math.random() * templates.length)];
    const newUpdate = {
      id: Date.now(),
      time: new Date().toISOString(),
      category: cat,
      headline: t.headline,
      detail: t.detail,
    };
    updatesData = [newUpdate, ...updatesData].slice(0, 60);
    this.notify('updates', updatesData);
  }

  async setApiKeyAndRefresh(key) {
    setApiKey(key);
    await this.refreshStocks();
  }

  subscribe(topic, callback) {
    this.listeners[topic].add(callback);
    if (topic === 'stocks') {
      const snapshot = {};
      CATEGORY_NAMES.forEach(cat => {
        snapshot[cat] = stocksData[cat].map(s => ({ ...s }));
      });
      callback(snapshot);
    }
    if (topic === 'currencies') callback(currenciesData);
    if (topic === 'updates') callback(updatesData);
    if (topic === 'status') {
      callback({
        loading: false,
        isLive,
        message: isLive
          ? `Live data via Finnhub — Last updated: ${lastFetchTime ? new Date(lastFetchTime).toLocaleTimeString() : 'N/A'}`
          : finnhubApiKey
            ? 'Connecting to Finnhub...'
            : 'Using seed data — Enter your Finnhub API key for live prices',
      });
    }
    return () => this.listeners[topic].delete(callback);
  }

  notify(topic, data) {
    this.listeners[topic].forEach(cb => cb(data));
  }
}

export const apiService = new ApiService();
