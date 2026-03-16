/**
 * Mock stock data used when Alpha Vantage API requests fail
 * or the free-tier rate limit is reached.
 * 
 * This ensures the UI can still render during development
 * and provides predictable fallback data.
 */

export const mockOverviews: Record<string, any> = {
  AAPL: {
    Name: "Apple Inc",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "TECHNOLOGY",
    Industry: "CONSUMER ELECTRONICS",
    MarketCapitalization: "3680000000000",
    Description:
      "Apple Inc. designs and manufactures consumer electronics, software, and services including the iPhone, Mac, iPad, and Apple Watch."
  },

  MSFT: {
    Name: "Microsoft Corporation",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "TECHNOLOGY",
    Industry: "SOFTWARE",
    MarketCapitalization: "3120000000000",
    Description:
      "Microsoft develops operating systems, cloud computing platforms, productivity software, and AI technologies."
  },

  NVDA: {
    Name: "NVIDIA Corporation",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "TECHNOLOGY",
    Industry: "SEMICONDUCTORS",
    MarketCapitalization: "4380000000000",
    Description:
      "NVIDIA designs graphics processing units (GPUs) and AI computing platforms used in gaming, data centers, and autonomous systems."
  },

  GOOGL: {
    Name: "Google LLC",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "COMMUNICATION SERVICES",
    Industry: "INTERNET SERVICES",
    MarketCapitalization: "1950000000000",
    Description:
      "Alphabet is the parent company of Google and provides search, advertising, cloud computing, and AI services."
  },

  ORCL: {
    Name: "Oracle Corporation",
    AssetType: "Common Stock",
    Exchange: "NYSE",
    Sector: "TECHNOLOGY",
    Industry: "ENTERPRISE SOFTWARE",
    MarketCapitalization: "420000000000",
    Description:
      "Oracle develops database software, enterprise cloud infrastructure, and business software solutions."
  },

  AMZN: {
    Name: "Amazon.com Inc",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "CONSUMER CYCLICAL",
    Industry: "INTERNET RETAIL",
    MarketCapitalization: "1800000000000",
    Description:
      "Amazon is a global e-commerce and cloud computing company known for Amazon Web Services, logistics, and digital streaming."
  },

  META: {
    Name: "Meta Platforms Inc",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "COMMUNICATION SERVICES",
    Industry: "SOCIAL MEDIA",
    MarketCapitalization: "1200000000000",
    Description:
      "Meta operates social media platforms including Facebook, Instagram, and WhatsApp and invests heavily in virtual reality and the metaverse."
  },

  TSLA: {
    Name: "Tesla Inc",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "CONSUMER CYCLICAL",
    Industry: "AUTO MANUFACTURERS",
    MarketCapitalization: "900000000000",
    Description:
      "Tesla designs electric vehicles, battery storage systems, and renewable energy solutions."
  },

  NFLX: {
    Name: "Netflix Inc",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "COMMUNICATION SERVICES",
    Industry: "ENTERTAINMENT",
    MarketCapitalization: "250000000000",
    Description:
      "Netflix is a global streaming entertainment service offering TV series, films, and original productions."
  },

  JPM: {
    Name: "JPMorgan Chase & Co",
    AssetType: "Common Stock",
    Exchange: "NYSE",
    Sector: "FINANCIAL SERVICES",
    Industry: "BANKS",
    MarketCapitalization: "600000000000",
    Description:
      "JPMorgan Chase is one of the largest global financial institutions providing banking, investment, and asset management services."
  },

  IBM: {
    Name: "International Business Machines Corporation",
    AssetType: "Common Stock",
    Exchange: "NYSE",
    Sector: "TECHNOLOGY",
    Industry: "IT SERVICES",
    MarketCapitalization: "170000000000",
    Description:
      "IBM provides enterprise technology solutions including cloud computing, AI, and consulting services."
  },

  INTC: {
    Name: "Intel Corporation",
    AssetType: "Common Stock",
    Exchange: "NASDAQ",
    Sector: "TECHNOLOGY",
    Industry: "SEMICONDUCTORS",
    MarketCapitalization: "200000000000",
    Description:
      "Intel designs and manufactures microprocessors and semiconductor technologies for computers and data centers."
  },

  DIS: {
    Name: "The Walt Disney Company",
    AssetType: "Common Stock",
    Exchange: "NYSE",
    Sector: "COMMUNICATION SERVICES",
    Industry: "ENTERTAINMENT",
    MarketCapitalization: "200000000000",
    Description:
      "Disney is a global entertainment company known for film studios, theme parks, and streaming platforms such as Disney+."
  },

  UBER: {
    Name: "Uber Technologies Inc",
    AssetType: "Common Stock",
    Exchange: "NYSE",
    Sector: "TECHNOLOGY",
    Industry: "RIDE SHARING",
    MarketCapitalization: "150000000000",
    Description:
      "Uber operates a global ride-hailing and delivery platform including Uber Eats and freight logistics services."
  }
};

/**
 * Mock historical price data used for the chart and table
 * when the API time-series request fails.
 */
export const mockTimeSeries = {
  "2026-03-12": {
    "4. close": "189.23",
    "5. volume": "42153000",
  },
  "2026-03-11": {
    "4. close": "188.38",
    "5. volume": "38942000",
  },
  "2026-03-10": {
    "4. close": "190.11",
    "5. volume": "40125000",
  },
  "2026-03-09": {
    "4. close": "187.95",
    "5. volume": "37811000",
  },
  "2026-03-08": {
    "4. close": "186.74",
    "5. volume": "36598000",
  },
  "2026-03-07": {
    "4. close": "185.20",
    "5. volume": "35244000",
  },
  "2026-03-06": {
    "4. close": "184.91",
    "5. volume": "34422000",
  },
};