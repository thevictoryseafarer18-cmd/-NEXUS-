// Personal Market Intelligence Terminal - Data Source & Market Knowledge Base
// Strict separation between [Reported Facts] and [AI Interpretations]

const INITIAL_ASSETS = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    type: 'crypto',
    price: 91420.50,
    change24h: 3450.20,
    changePercent: 3.92,
    allocation: 42,
    holdings: '108.61 BTC',
    holdingsValue: '$213,017.17',
    rateText: '1 BTC = $91,420.50',
    profitToday: '+$1,237.45',
    profitPercent: '+5.0%',
    color: '#ff772a',
    cardGradient: 'linear-gradient(135deg, #1c1d24 0%, #2a1f18 100%)',
    cardNumber: '4444 3333 2222 1111',
    cardHolder: 'JORDAN BELFORD',
    expiry: '01/29',
    fundamentals: {
      marketCap: '$1.81 Trillion',
      volume24h: '$48.2 Billion',
      circulatingSupply: '19.78M BTC',
      allTimeHigh: '$93,480.00'
    },
    facts: [
      "Spot Bitcoin ETFs recorded a net single-day inflow of $893.2 million across 11 issuers (Source: Farside / Bloomberg).",
      "Bitcoin network mining hash rate reached a new record of 724 EH/s with difficulty adjusting upward by 2.1% (Source: Glassnode)."
    ],
    aiSynthesis: [
      "Sustained institutional ETF demand continues to absorb daily miner issuance by approximately 6.5x.",
      "On-chain dormancy metrics show long-term holder distribution remains orderly without panic capitulation signals."
    ],
    history: {
      '1D': [88200, 88600, 89100, 88900, 89400, 90200, 90800, 90400, 91100, 91420],
      '7D': [83500, 84200, 85600, 87100, 88900, 89800, 91420],
      '1M': [68200, 71500, 74200, 79500, 84100, 88200, 91420],
      '3M': [61000, 63400, 66800, 72000, 78500, 85000, 91420],
      '1Y': [37400, 42100, 51000, 64200, 68000, 73500, 91420]
    }
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    type: 'crypto',
    price: 3180.40,
    change24h: 98.70,
    changePercent: 3.20,
    allocation: 28,
    holdings: '107.45 ETH',
    holdingsValue: '$341,569.20',
    rateText: '1 ETH = $3,180.40',
    profitToday: '+$3,237.10',
    profitPercent: '+3.2%',
    color: '#3875f6',
    cardGradient: 'linear-gradient(135deg, #1c1d24 0%, #172138 100%)',
    cardNumber: '5555 4444 3333 2222',
    cardHolder: 'JORDAN BELFORD',
    expiry: '04/28',
    fundamentals: {
      marketCap: '$382.4 Billion',
      volume24h: '$24.6 Billion',
      stakingRatio: '28.9% of supply staked',
      l2Tvl: '$44.1 Billion'
    },
    facts: [
      "Layer 2 rollup transaction count reached 11.4 million transactions per day (Source: L2BEAT).",
      "Ethereum core developers finalized EIP-7702 account abstraction specification for the upcoming Pectra fork (Source: Ethereum Foundation)."
    ],
    aiSynthesis: [
      "Ecosystem activity has increasingly migrated to Layer 2 execution environments, reducing L1 gas burn while expanding total network throughput.",
      "Institutional staking participation creates a solid supply lockup baseline despite subdued L1 fee accrual."
    ],
    history: {
      '1D': [3080, 3110, 3125, 3105, 3140, 3160, 3175, 3160, 3172, 3180],
      '7D': [2910, 2960, 3020, 3080, 3120, 3150, 3180],
      '1M': [2540, 2620, 2710, 2850, 2980, 3110, 3180],
      '3M': [2450, 2520, 2680, 2810, 2950, 3050, 3180],
      '1Y': [1980, 2240, 2890, 3500, 3200, 2800, 3180]
    }
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp',
    type: 'stock',
    price: 146.40,
    change24h: 6.80,
    changePercent: 4.87,
    allocation: 16,
    holdings: '1,500 NVDA',
    holdingsValue: '$219,600.00',
    rateText: '1 NVDA = $146.40',
    profitToday: '+$10,200.00',
    profitPercent: '+4.87%',
    color: '#10b981',
    cardGradient: 'linear-gradient(135deg, #1c1d24 0%, #15291f 100%)',
    cardNumber: '4111 2222 3333 4444',
    cardHolder: 'JORDAN BELFORD',
    expiry: '09/27',
    fundamentals: {
      marketCap: '$3.58 Trillion',
      peRatio: '52.4x Forward',
      revenueGrowthYoY: '+94.2%',
      grossMargin: '74.6%'
    },
    facts: [
      "Q3 FY25 financial results showed total revenue of $35.08 billion, exceeding analyst consensus of $33.16 billion (Source: SEC Form 8-K).",
      "Data Center segment revenue grew 112% year-over-year to $30.8 billion (Source: NVIDIA Quarterly Report).",
      "Blackwell architecture GPUs have begun volume production and shipping to hyperscale cloud providers."
    ],
    aiSynthesis: [
      "Hyperscale cloud providers (Microsoft, Meta, Google, Amazon) maintain elevated AI capital expenditure guidance into calendar 2025.",
      "The key manufacturing constraint continues to be advanced packaging (TSMC CoWoS capacity) rather than silicon wafer allocation."
    ],
    history: {
      '1D': [140.2, 141.5, 142.8, 142.0, 143.6, 144.9, 145.4, 145.0, 146.1, 146.4],
      '7D': [135.2, 137.0, 139.4, 141.1, 143.5, 145.2, 146.4],
      '1M': [124.5, 128.2, 132.0, 136.5, 140.0, 144.1, 146.4],
      '3M': [108.0, 114.5, 120.2, 127.8, 134.0, 141.2, 146.4],
      '1Y': [48.5, 59.2, 78.4, 105.0, 125.0, 138.0, 146.4]
    }
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc',
    type: 'stock',
    price: 228.20,
    change24h: -1.50,
    changePercent: -0.65,
    allocation: 9,
    holdings: '450 AAPL',
    holdingsValue: '$102,690.00',
    rateText: '1 AAPL = $228.20',
    profitToday: '-$675.00',
    profitPercent: '-0.65%',
    color: '#a855f7',
    cardGradient: 'linear-gradient(135deg, #1c1d24 0%, #251833 100%)',
    cardNumber: '3782 8224 6310 005',
    cardHolder: 'JORDAN BELFORD',
    expiry: '11/26',
    fundamentals: {
      marketCap: '$3.45 Trillion',
      peRatio: '34.2x',
      servicesRevenue: '$24.97B (+12% YoY)',
      cashAndEquivalents: '$156.5 Billion'
    },
    facts: [
      "Apple reported all-time record Services revenue of $24.97 billion for the September quarter (Source: Apple Inc Q4 Report).",
      "Foxconn's primary manufacturing campus in Zhengzhou is operating at peak utilization for iPhone 16 Pro models (Source: Taiwan Commercial Times)."
    ],
    aiSynthesis: [
      "High-margin Services expansion continues to stabilize earnings against consumer smartphone replacement cycle lengthenings.",
      "Adoption speed of Apple Intelligence features in European and Chinese markets remains tied to local regulatory approvals."
    ],
    history: {
      '1D': [229.8, 229.2, 228.9, 228.4, 228.1, 228.5, 228.0, 227.8, 228.1, 228.2],
      '7D': [225.4, 226.8, 229.1, 230.5, 229.8, 228.7, 228.2],
      '1M': [222.0, 225.1, 228.4, 231.2, 230.0, 229.1, 228.2],
      '3M': [215.0, 219.4, 223.0, 227.5, 232.0, 230.2, 228.2],
      '1Y': [182.0, 189.5, 175.2, 192.0, 210.0, 225.0, 228.2]
    }
  },
  {
    symbol: 'SPY',
    name: 'S&P 500 ETF',
    type: 'index',
    price: 593.40,
    change24h: 4.60,
    changePercent: 0.78,
    allocation: 5,
    holdings: '175 SPY',
    holdingsValue: '$103,845.00',
    rateText: '1 SPY = $593.40',
    profitToday: '+$805.00',
    profitPercent: '+0.78%',
    color: '#eab308',
    cardGradient: 'linear-gradient(135deg, #1c1d24 0%, #2b2614 100%)',
    cardNumber: '6011 0000 1111 2222',
    cardHolder: 'JORDAN BELFORD',
    expiry: '03/30',
    fundamentals: {
      assetsUnderManagement: '$598.2 Billion',
      expenseRatio: '0.0945%',
      topHoldings: 'AAPL, NVDA, MSFT, AMZN, META',
      dividendYield: '1.24%'
    },
    facts: [
      "US headline Consumer Price Index (CPI) cooled to 2.6% YoY, matching analyst projections (Source: Bureau of Labor Statistics).",
      "Over 82% of S&P 500 companies reporting Q3 earnings have surpassed consensus earnings-per-share estimates (Source: FactSet)."
    ],
    aiSynthesis: [
      "Market participation has begun broadening beyond mega-cap technology into financial and industrial sectors.",
      "Federal Reserve forward guidance aligns with gradual policy normalization, reducing tail risk of immediate liquidity tightening."
    ],
    history: {
      '1D': [589.0, 590.2, 591.1, 590.8, 591.9, 592.5, 593.0, 592.7, 593.1, 593.4],
      '7D': [582.5, 584.9, 587.2, 590.0, 591.8, 592.6, 593.4],
      '1M': [568.0, 573.5, 579.0, 584.2, 588.5, 591.0, 593.4],
      '3M': [540.0, 549.5, 560.0, 571.2, 582.0, 589.4, 593.4],
      '1Y': [445.0, 470.0, 505.0, 525.0, 550.0, 580.0, 593.4]
    }
  }
];

// Catalog of additional assets available to add to the watchlist
const CATALOG_ASSETS = [
  {
    symbol: 'TSLA',
    name: 'Tesla Inc',
    type: 'stock',
    price: 328.49,
    change24h: 24.75,
    changePercent: 8.15,
    color: '#ef4444',
    fundamentals: {
      marketCap: '$1.05 Trillion',
      peRatio: '78.5x',
      operatingMargin: '10.8%',
      automotiveDeliveries: '462,890 Q3'
    },
    facts: [
      "Tesla reported Q3 automotive gross margin excluding regulatory credits of 17.1%, exceeding market estimates of 15.1% (Source: Q3 Shareholder Deck).",
      "Cybertruck achieved positive gross margin for the first time in company history."
    ],
    aiSynthesis: [
      "Energy storage deployment revenue doubled YoY, increasingly contributing predictable recurring margins beyond pure vehicle deliveries.",
      "Autonomous software (FSD v13) scaling milestones remain the primary long-term valuation driver."
    ],
    history: {
      '1D': [304, 308, 312, 315, 319, 324, 326, 325, 327, 328.49],
      '7D': [285, 292, 300, 310, 318, 324, 328.49],
      '1M': [220, 235, 255, 275, 298, 315, 328.49],
      '3M': [200, 215, 228, 250, 280, 305, 328.49],
      '1Y': [210, 180, 160, 185, 240, 280, 328.49]
    }
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp',
    type: 'stock',
    price: 422.50,
    change24h: 1.75,
    changePercent: 0.42,
    color: '#0ea5e9',
    fundamentals: {
      marketCap: '$3.14 Trillion',
      cloudRevenue: '$38.9B (+22% YoY)',
      azureGrowth: '+33% constant currency',
      peRatio: '32.1x'
    },
    facts: [
      "Microsoft Azure revenue grew 33% in constant currency, with 12 percentage points directly driven by AI services (Source: Microsoft Earnings Call).",
      "Capital expenditures totaled $20.0 billion for the quarter to expand global cloud and datacenter capacity."
    ],
    aiSynthesis: [
      "Azure's AI capacity remains supply-constrained, indicating continued pent-up enterprise demand for Copilot and OpenAI inference workloads.",
      "High CapEx cycle will dampen near-term free cash flow margin but solidifies long-term cloud infrastructure moat."
    ],
    history: {
      '1D': [420.5, 421.0, 421.8, 421.2, 422.0, 422.3, 422.1, 421.9, 422.4, 422.5],
      '7D': [415.0, 417.2, 419.0, 420.5, 421.8, 421.9, 422.5],
      '1M': [405.0, 410.2, 414.0, 418.5, 420.0, 421.5, 422.5],
      '3M': [395.0, 402.0, 408.0, 415.0, 420.0, 421.0, 422.5],
      '1Y': [360.0, 380.0, 410.0, 440.0, 420.0, 415.0, 422.5]
    }
  },
  {
    symbol: 'QQQ',
    name: 'Invesco QQQ Trust (Nasdaq 100)',
    type: 'index',
    price: 508.30,
    change24h: 5.80,
    changePercent: 1.15,
    color: '#8b5cf6',
    fundamentals: {
      aum: '$285.4 Billion',
      index: 'Nasdaq 100 Index',
      topHoldings: 'AAPL, NVDA, MSFT, AMZN, META, TSLA, GOOGL',
      techWeight: '59.2%'
    },
    facts: [
      "Nasdaq 100 reached a new intraday session high of 20,890 points (Source: Nasdaq Market Data).",
      "Semiconductor sector index (SOX) gained 2.8% on strong earnings guidance from foundry and equipment providers."
    ],
    aiSynthesis: [
      "Mega-cap tech fundamentals continue to power index resilience against elevated Treasury yield headwinds.",
      "Valuations are historically elevated; breadth expansion across software and cyber-security components offers buffer."
    ],
    history: {
      '1D': [502.5, 503.8, 505.0, 504.6, 506.2, 507.1, 507.8, 507.2, 508.0, 508.3],
      '7D': [495.0, 498.2, 501.5, 504.0, 506.5, 507.2, 508.3],
      '1M': [480.0, 485.5, 492.0, 498.0, 502.5, 506.0, 508.3],
      '3M': [455.0, 465.0, 478.0, 490.0, 500.0, 505.0, 508.3],
      '1Y': [370.0, 400.0, 435.0, 480.0, 470.0, 495.0, 508.3]
    }
  },
  {
    symbol: 'GLD',
    name: 'SPDR Gold Shares',
    type: 'commodity',
    price: 242.10,
    change24h: -1.20,
    changePercent: -0.49,
    color: '#f59e0b',
    fundamentals: {
      aum: '$68.5 Billion',
      goldHoldings: '875.4 Tonnes',
      spotGoldPrice: '$2,615.40/oz',
      backing: '100% Physical Gold Bullion'
    },
    facts: [
      "Global Central banks purchased net 290 tonnes of gold in the first nine months of the year (Source: World Gold Council).",
      "US Dollar Index (DXY) rose 0.4% following robust retail sales data, putting mild downward pressure on dollar-denominated bullion."
    ],
    aiSynthesis: [
      "Sovereign reserve diversification acts as a permanent structural demand floor despite short-term dollar strength volatility.",
      "Real yields remain the primary near-term correlation driver for speculative gold allocations."
    ],
    history: {
      '1D': [243.5, 243.2, 242.8, 242.5, 242.2, 242.0, 242.1, 242.3, 242.0, 242.1],
      '7D': [244.0, 243.5, 242.9, 243.2, 242.6, 242.4, 242.1],
      '1M': [245.0, 246.2, 248.0, 246.5, 244.0, 243.0, 242.1],
      '3M': [225.0, 230.0, 238.0, 245.0, 248.0, 245.0, 242.1],
      '1Y': [185.0, 192.0, 205.0, 220.0, 230.0, 245.0, 242.1]
    }
  }
];

// Curated live intelligence news feed
const SAMPLE_NEWS = [
  {
    id: 'news-1',
    symbol: 'NVDA',
    title: 'NVIDIA Reports Record Q3 Revenue of $35.1B as Data Center Surges 112%',
    timestamp: '28 mins ago',
    source: 'SEC 8-K Filing / Reuters',
    category: 'Earnings',
    impact: 'positive',
    reportedFacts: [
      "Quarterly revenue hit $35.08B vs $33.16B expected by consensus estimates.",
      "Data Center segment delivered $30.8B, representing 88% of total company revenue.",
      "Q4 FY25 guidance issued at $37.5B ± 2%, exceeding the consensus figure of $37.08B."
    ],
    aiSynthesis: [
      "Reported metrics confirm that enterprise AI infrastructure spend has not hit a cyclical digestion phase.",
      "Key operational watchpoint remains TSMC CoWoS capacity allocation and transition yield to Blackwell GB200 systems."
    ],
    disclaimer: 'Based on official regulatory disclosure. Synthesized for asset tracking context.'
  },
  {
    id: 'news-2',
    symbol: 'BTC',
    title: 'Spot Bitcoin ETF Net Inflows Hit $893M as Institutional Treasuries Accumulate',
    timestamp: '1 hour ago',
    source: 'Farside Investors / Bloomberg',
    category: 'Institutional Flow',
    impact: 'positive',
    reportedFacts: [
      "Net single-day inflows reached $893.2 million, led by BlackRock IBIT ($608M) and Fidelity FBTC ($174M).",
      "Total cumulative net inflows into US spot products crossed $28.5 billion since January inception.",
      "Active exchange reserves dropped to 2.14 million BTC, the lowest level since November 2018."
    ],
    aiSynthesis: [
      "Absorption rate continues to outpace organic daily mining issuance (approx. 450 BTC/day) by an order of magnitude.",
      "Supply side elasticity is constrained, creating conditions for momentum continuation in spot order books."
    ],
    disclaimer: 'Empirical flow data from registered market custodians.'
  },
  {
    id: 'news-3',
    symbol: 'AAPL',
    title: 'Apple Services Revenue Crosses $25B Milestone; China Hardware Sales Stabilize',
    timestamp: '2 hours ago',
    source: 'Apple Quarterly Filing / Bloomberg',
    category: 'Company Update',
    impact: 'neutral',
    reportedFacts: [
      "Services segment revenue reached $24.97B, up 12% YoY with gross margins exceeding 74%.",
      "Active installed base of devices surpassed 2.2 billion active products worldwide.",
      "Greater China revenue was $15.03B, down marginally from $15.08B in the comparable prior-year quarter."
    ],
    aiSynthesis: [
      "High margin Services expansion acts as a structural margin stabilizer despite elongated smartphone hardware upgrade cycles.",
      "Local competition in the domestic China market from domestic silicon OEMs remains the primary competitive offset."
    ],
    disclaimer: 'Synthesized from official quarterly 10-Q filing.'
  },
  {
    id: 'news-4',
    symbol: 'SPY',
    title: 'Core CPI Prints at 3.3% YoY; Fed Funds Futures Price 65% Probability of Rate Ease',
    timestamp: '3 hours ago',
    source: 'Bureau of Labor Statistics / CME FedWatch',
    category: 'Macroeconomics',
    impact: 'positive',
    reportedFacts: [
      "Headline CPI rose 0.2% month-over-month and 2.6% year-over-year, exactly in line with Wall Street expectations.",
      "Core CPI (excluding food and energy) advanced 3.3% YoY, consistent with the prior month reading.",
      "CME FedWatch indicates market implied probability for a 25 bps December cut sits at 65.3%."
    ],
    aiSynthesis: [
      "Inflation prints in line with expectations reduce tail risk of emergency monetary tightening, providing macroeconomic stability for risk assets.",
      "Treasury yield curve steepening signals investor pricing of continued economic expansion alongside neutral monetary stance."
    ],
    disclaimer: 'Public economic release data.'
  },
  {
    id: 'news-5',
    symbol: 'ETH',
    title: 'Ethereum L2 Ecosystem Total Value Locked Tops $44B as Active Wallets Hit Record',
    timestamp: '5 hours ago',
    source: 'L2BEAT / Dune Analytics',
    category: 'Network Metrics',
    impact: 'positive',
    reportedFacts: [
      "Layer 2 TVL reached $44.1 billion across Arbitrum, Base, Optimism, and Scroll.",
      "Daily transactions across EVM-compatible L2s reached 11.4 million transactions, compared to 1.1 million on L1 mainnet.",
      "Median L2 transfer fees remain below $0.01 following EIP-4844 blob implementation."
    ],
    aiSynthesis: [
      "Ethereum has successfully scaled execution capacity to second layer protocols, expanding consumer application adoption.",
      "Protocol-level revenue capture is gradually shifting from direct transaction gas burns to blob fee auctions as throughput escalates."
    ],
    disclaimer: 'On-chain verifiable analytics data.'
  },
  {
    id: 'news-6',
    symbol: 'TSLA',
    title: 'Tesla Energy Storage Deployments Surge 125% YoY; Automotive Margins Exceed Forecasts',
    timestamp: '7 hours ago',
    source: 'SEC 10-Q / Company Transcript',
    category: 'Operations',
    impact: 'positive',
    reportedFacts: [
      "Megapack and Powerwall installations totaled 6.9 GWh in the quarter, generating $2.38 billion in segment revenue.",
      "Automotive gross margin (ex-regulatory credits) expanded 250 bps sequentially to 17.1%.",
      "Operating cash flow reached $6.3B, up from $3.3B in the prior quarter."
    ],
    aiSynthesis: [
      "Energy storage division is evolving into a high-margin utility scale revenue pillar independent of automotive pricing wars.",
      "Cost of goods sold (COGS) per vehicle declined to approximately $35,100, demonstrating ongoing manufacturing efficiency."
    ],
    disclaimer: 'Extracted from official financial statements.'
  }
];

// Pre-synthesized daily executive briefing templates
const DAILY_BRIEFINGS = {
  date: 'November 12, 2026',
  headline: 'Morning Global Asset Intelligence Briefing',
  regime: 'Growth & Liquidity Expansion (Risk-On)',
  regimeBadge: 'MODERATELY BULLISH',
  confidenceScore: '92% Data Alignment',
  summaryText: "Global risk assets maintain an upward trajectory as cooling inflation data reaffirms monetary accommodation expectations, while enterprise AI capital expenditure guidance hits record highs. Cross-asset liquidity remains robust with substantial institutional ETF absorption in digital assets and broad participation across tech and industrials.",
  macroDrivers: [
    {
      title: "Monetary Policy & Yield Dynamics",
      detail: "Core CPI in-line print at 3.3% YoY preserves 65% market-implied probability of a 25 bps rate reduction at the upcoming FOMC. 10-year Treasury yields stabilized near 4.38%.",
      factBadge: "CPI 2.6% YoY (BLS)",
      type: "Macro"
    },
    {
      title: "Hyperscale AI Capital Expenditure",
      detail: "Q3 earnings across hardware providers confirm continued cloud CapEx expansion into 2025. Supply constraints remain in packaging capacity rather than end-market demand.",
      factBadge: "NVDA Q3 Rev $35.1B",
      type: "Technology"
    },
    {
      title: "Digital Asset Institutional Absorption",
      detail: "US Spot ETF net inflows of $893M highlight accelerating balance-sheet adoption among asset managers and corporate treasuries, outpacing daily supply.",
      factBadge: "Net Inflow +$893M (Bloomberg)",
      type: "Crypto"
    }
  ],
  watchlistTakeaways: [
    {
      symbol: 'BTC',
      status: 'Accumulation Trend',
      takeaway: 'Spot ETF structural demand absorbing daily miner emission by ~6.5x. Exchange liquid reserves at multi-year lows.',
      stance: 'Bullish Bias'
    },
    {
      symbol: 'NVDA',
      status: 'Earnings Acceleration',
      takeaway: 'Data Center revenue +112% YoY validates sustained enterprise AI infrastructure demand through FY2026.',
      stance: 'Fundamental Outperformer'
    },
    {
      symbol: 'ETH',
      status: 'L2 Scaling Expansion',
      takeaway: 'L2 TVL topping $44B demonstrates user scaling, while Pectra upgrade preparations advance on schedule.',
      stance: 'Consolidating / Network Growth'
    },
    {
      symbol: 'AAPL',
      status: 'Defensive Cash Flow',
      takeaway: 'All-time high Services revenue ($25B) offsets flat hardware cycles; monitor regional rollout of Apple Intelligence.',
      stance: 'Quality Neutral'
    },
    {
      symbol: 'SPY',
      status: 'Index Participation',
      takeaway: '82% of S&P 500 earnings surpassing expectations, with market breadth expanding beyond the Magnificent 7.',
      stance: 'Trend Intact'
    }
  ],
  riskChecklist: [
    "Upcoming Core PCE print on Thursday (market consensus: +0.2% MoM)",
    "US Treasury refunding auction schedule",
    "TSMC monthly wafer shipment volume updates"
  ],
  governanceNotice: "Mandatory Compliance Disclosure: All insights are generated from publicly verified SEC disclosures, regulated exchange records, and audited financial statements. AI synthesis does not forecast future asset prices or constitute financial advisory services."
};
