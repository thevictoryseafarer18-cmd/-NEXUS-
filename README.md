# Personal Market Intelligence Terminal 📈

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5 / CSS3](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-blue)](https://developer.mozilla.org/en-US/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20(Pure%20Native)-emerald)](https://github.com/)
[![Epistemic Guard](https://img.shields.io/badge/Epistemic%20Guard-Fact%20vs%20AI%20Strict%20Split-purple)](https://github.com/)

An institutional-grade, personalized financial market terminal built to solve the modern investor's overload problem: **tracking asset movements, verifying official disclosures, and generating actionable daily market briefings—strictly separating reported facts from AI-synthesized interpretations.**

---

## ⚡ Two Complete UI Templates Included

This repository comes with **two complete, production-grade interface templates**:

| Template | File | Aesthetic & Workflow |
| :--- | :--- | :--- |
| **Nexus Terminal (Bespoke)** | [`nexus-terminal.html`](nexus-terminal.html) | Institutional 3-column command station (Cyan/Obsidian), dual Spline/Candlestick chart, Canvas audio equalizer wave, Command Palette (`Ctrl+K`), streaming ticker marquee. |
| **Extej Terminal (Fintech)** | [`index.html`](index.html) / [`personal-market-terminal.html`](personal-market-terminal.html) | Sleek Web3 dark fintech UI (Vibrant Orange & Carbon), Mastercard-style asset cards, balance progress breakdown, and deep-dive drawer. |

---

## 🏛️ System Architecture

```
+------------------------------------------------------------------------------------+
|                         PERSONAL MARKET INTELLIGENCE TERMINAL                      |
+------------------------------------------------------------------------------------+
|                                                                                    |
|  [ Presentation Layer ]                                                            |
|  - Nexus Station Grid: Watchlist Matrix | Center Canvas Engine | Executive Studio  |
|  - Dual Mode Charting: Smooth Bezier Splines & Financial Candlestick Bars          |
|  - Command Palette: Fast keyboard navigation via Ctrl+K / Cmd+K                    |
|  - Audio Player Dock: Real-time animated Canvas wave equalizer + Web Speech TTS   |
|                                                                                    |
|  [ Epistemic Dual-Brain Knowledge Engine ]                                         |
|  - 🟢 REPORTED FACTS LEDGER: 10-K/Q filings, CPI releases, audited disclosures     |
|  - 🟣 AI COGNITIVE SYNTHESIS: Structural takeaways, non-speculative analysis       |
|  - 🛡️ SPECULATION GUARD: Explicitly prohibits forward-looking price promises       |
|                                                                                    |
|  [ Simulation & State Engine ]                                                     |
|  - Live Ticker Simulation: Bounded Brownian motion updates every 3 seconds         |
|  - LocalStorage Persistence: Watchlist additions/deletions persist across sessions |
|  - Multi-Asset Catalog: Equities (NVDA, AAPL, TSLA), Crypto (BTC, ETH), Indices    |
+------------------------------------------------------------------------------------+
```

---

## 🚀 Quick Start (Zero Setup Required)

### Method 1: Instant Browser Launch (Recommended)
No installation or node modules required! Simply open either file directly in any web browser:
- Double-click **`nexus-terminal.html`** or **`index.html`**.

### Method 2: Local Python Server
```bash
python server.py
# Open http://localhost:8080 in your browser
```
Or on Windows, double-click **`start.bat`**.

---

## 🧩 Key MVP Features

1. **Customizable Watchlist**:
   - Track Equities (`NVDA`, `AAPL`, `TSLA`, `MSFT`), Cryptocurrencies (`BTC`, `ETH`), Indices (`SPY`, `QQQ`), and Commodities (`GLD`).
   - Add new assets on-the-fly via search catalog or `Ctrl+K`.
   - Remove or focus assets with one click.
2. **Interactive Charting Engine**:
   - Real-time Canvas engine with smooth bezier spline curves, area glow gradients, and dashed crosshair hover tooltips.
   - Switchable **Candlestick Mode** with high/low wicks and open/close bodies.
   - Timeframe toggles: `15M`, `1H`, `1D`, `1W`, `1M`, `1Y`, `ALL`.
3. **Strict Epistemic Isolation**:
   - 🟢 **Reported Facts**: Verifiable data points from official sources (SEC Form 8-K/10-Q, Bureau of Labor Statistics, on-chain L2 metrics).
   - 🟣 **AI Synthesis**: Contextual interpretations clearly labeled to prevent confusing machine synthesis with established facts.
4. **Daily Market Briefing Studio**:
   - Concise executive summary, macro drivers, and market stance regime badge (`MODERATELY BULLISH`).
   - **Audio Briefing**: Native Web Speech synthesis with dynamic Canvas waveform animation and speed selection (`1x`, `1.2x`, `1.5x`).
   - One-click copy to clipboard.
5. **Streaming Ticker Simulator**:
   - Built-in Brownian motion price jittering engine simulates live market dynamics with green/red status indicators.

---

## 📂 Repository File Structure

```
├── .gitignore                     # Git ignore rules for clean commits
├── LICENSE                        # MIT Open Source License
├── README.md                      # Project documentation and guide
├── GITHUB_GUIDE.md                # Step-by-step GitHub upload guide
├── start.bat                      # Windows one-click local server launcher
├── git-push.bat                   # Windows batch script to push to GitHub
├── server.py                      # Lightweight Python HTTP server
├── index.html                     # Standalone Extej Fintech Terminal (default entry)
├── nexus-terminal.html            # Standalone Nexus Command Station Terminal
├── personal-market-terminal.html  # Standalone Extej Terminal duplicate
├── styles.css                     # Modular stylesheets (Extej theme)
├── app.js                         # Modular controller & state engine
└── data.js                        # Curated financial knowledge base & schemas
```

---

## 🛡️ Epistemic & Compliance Safeguard

> **Notice**: All reported facts are synthesized strictly from publicly verified corporate filings, registered exchange records, and official economic releases. Machine-generated interpretations represent contextual analysis and **do not constitute financial advice or speculative predictions**.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
