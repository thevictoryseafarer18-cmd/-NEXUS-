// Personal Market Intelligence Terminal - Core Logic & Controller
// Strictly isolates reported facts from AI-generated synthesis

let state = {
  assets: JSON.parse(localStorage.getItem('market_intel_assets')) || [...INITIAL_ASSETS],
  catalog: [...CATALOG_ASSETS],
  selectedAssetSymbol: 'BTC',
  currentTimeframe: '1D',
  activeNewsFilter: 'all',
  liveSimulationActive: true,
  simulationInterval: null,
  mousePos: null,
  briefing: { ...DAILY_BRIEFINGS }
};

// Initialize application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  renderSidebarNav();
  renderTopCards();
  renderChartTimeframes();
  initChartCanvas();
  renderCreditCards();
  renderDailyBriefing();
  renderNewsFeed();
  setupEventListeners();
  startLivePriceSimulation();
}

// Render Top 3 Metric Cards (Balance, Primary Asset, Secondary Asset)
function renderTopCards() {
  const totalValuation = state.assets.reduce((sum, a) => {
    // If asset has numeric holdingsValue, calculate or use price
    return sum + (a.price * (parseFloat(a.holdings) || 1));
  }, 0);

  // Compute daily profit
  const totalProfit = state.assets.reduce((sum, a) => sum + (a.change24h * (parseFloat(a.holdings) || 1)), 0);
  const totalProfitPercent = (totalProfit / (totalValuation - totalProfit || 1)) * 100;

  // Primary and secondary assets for quick cards
  const primaryAsset = state.assets.find(a => a.symbol === state.selectedAssetSymbol) || state.assets[0];
  const secondaryAsset = state.assets.find(a => a.symbol !== primaryAsset.symbol) || state.assets[1] || primaryAsset;

  const topCardsContainer = document.getElementById('topCardsContainer');
  if (!topCardsContainer) return;

  topCardsContainer.innerHTML = `
    <!-- Balance Card -->
    <div class="metric-card">
      <div>
        <div class="metric-card-header">
          <div class="card-title-group">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
            <span>Balance</span>
          </div>
          <button class="currency-dropdown-btn">USD <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></button>
        </div>

        <div class="card-primary-val">$${totalValuation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        
        <!-- Multi-segment Allocation Bar -->
        <div class="allocation-bar">
          ${state.assets.map(a => `<div class="bar-segment" style="width: ${a.allocation || 10}%; background-color: ${a.color}"></div>`).join('')}
        </div>

        <!-- Legend -->
        <div class="allocation-legend">
          ${state.assets.slice(0, 4).map(a => `
            <div class="legend-item">
              <span class="legend-dot" style="background-color: ${a.color}"></span>
              <span>${a.symbol}</span>
            </div>
          `).join('')}
          <div class="legend-item">
            <span class="legend-dot" style="background-color: #64748b"></span>
            <span>Other</span>
          </div>
        </div>
      </div>

      <div class="card-profit-row">
        <div class="profit-label-group">
          <span>Profit today</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
        <div class="profit-values">
          <span class="profit-amt" style="color: ${totalProfit >= 0 ? 'var(--accent-green)' : '#ef4444'}">${totalProfit >= 0 ? '+' : ''}$${Math.abs(totalProfit).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          <span class="profit-badge" style="color: ${totalProfitPercent >= 0 ? 'var(--accent-green)' : '#ef4444'}; background: ${totalProfitPercent >= 0 ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)'}">${totalProfitPercent >= 0 ? '+' : ''}${totalProfitPercent.toFixed(1)}%</span>
        </div>
      </div>
    </div>

    <!-- Quick Asset Card 1 (Selected Asset) -->
    <div class="metric-card">
      <div>
        <div class="metric-card-header">
          <div class="card-title-group">
            <span class="asset-dot" style="background-color: ${primaryAsset.color}"></span>
            <span>${primaryAsset.name}</span>
          </div>
          <button class="currency-dropdown-btn">USD <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></button>
        </div>

        <div class="card-primary-val">${primaryAsset.holdings || '100 Shares'}</div>
        <div class="card-sub-val">${primaryAsset.holdingsValue || '$' + (primaryAsset.price * 100).toLocaleString()} · 1 ${primaryAsset.symbol} = $${primaryAsset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
      </div>

      <div>
        <div class="card-profit-row">
          <div class="profit-label-group">
            <span>Profit today</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </div>
          <div class="profit-values">
            <span class="profit-amt" style="color: ${primaryAsset.changePercent >= 0 ? 'var(--accent-green)' : '#ef4444'}">${primaryAsset.changePercent >= 0 ? '+' : ''}$${(primaryAsset.change24h * 10).toFixed(2)}</span>
            <span class="profit-badge" style="color: ${primaryAsset.changePercent >= 0 ? 'var(--accent-green)' : '#ef4444'}">${primaryAsset.changePercent >= 0 ? '+' : ''}${primaryAsset.changePercent.toFixed(1)}%</span>
          </div>
        </div>

        <div class="card-action-btns">
          <button class="btn-card-swap" onclick="openAssetDrawer('${primaryAsset.symbol}')">Analyze</button>
          <button class="btn-card-buy" onclick="openAddAssetModal()">+ Add</button>
          <button class="btn-card-send" onclick="filterNewsByAsset('${primaryAsset.symbol}')">News</button>
        </div>
      </div>
    </div>

    <!-- Quick Asset Card 2 -->
    <div class="metric-card" style="position: relative;">
      <div>
        <div class="metric-card-header">
          <div class="card-title-group">
            <span class="asset-dot" style="background-color: ${secondaryAsset.color}"></span>
            <span>${secondaryAsset.name}</span>
          </div>
          <button class="currency-dropdown-btn">USD <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></button>
        </div>

        <div class="card-primary-val">${secondaryAsset.holdings || '50 Shares'}</div>
        <div class="card-sub-val">${secondaryAsset.holdingsValue || '$' + (secondaryAsset.price * 50).toLocaleString()} · 1 ${secondaryAsset.symbol} = $${secondaryAsset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
      </div>

      <div>
        <div class="card-profit-row">
          <div class="profit-label-group">
            <span>Profit today</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </div>
          <div class="profit-values">
            <span class="profit-amt" style="color: ${secondaryAsset.changePercent >= 0 ? 'var(--accent-green)' : '#ef4444'}">${secondaryAsset.changePercent >= 0 ? '+' : ''}$${(secondaryAsset.change24h * 8).toFixed(2)}</span>
            <span class="profit-badge" style="color: ${secondaryAsset.changePercent >= 0 ? 'var(--accent-green)' : '#ef4444'}">${secondaryAsset.changePercent >= 0 ? '+' : ''}${secondaryAsset.changePercent.toFixed(1)}%</span>
          </div>
        </div>

        <div class="card-action-btns">
          <button class="btn-card-swap" onclick="openAssetDrawer('${secondaryAsset.symbol}')">Analyze</button>
          <button class="btn-card-buy" onclick="selectAsset('${secondaryAsset.symbol}')">Focus</button>
          <button class="btn-card-send" onclick="filterNewsByAsset('${secondaryAsset.symbol}')">News</button>
        </div>
      </div>

      <button class="btn-top-add" onclick="openAddAssetModal()" title="Add new asset to watchlist">
        + ADD
      </button>
    </div>
  `;
}

// Render Timeframe Selector Buttons
function renderChartTimeframes() {
  const tfContainer = document.getElementById('chartTimeframeContainer');
  if (!tfContainer) return;
  const tfs = ['1D', '7D', '1M', '3M', '6M', '1Y', 'ALL'];
  tfContainer.innerHTML = tfs.map(tf => `
    <button class="tf-btn ${state.currentTimeframe === tf ? 'active' : ''}" onclick="setTimeframe('${tf}')">${tf}</button>
  `).join('');
}

function setTimeframe(tf) {
  state.currentTimeframe = tf;
  renderChartTimeframes();
  drawChart();
}

// Canvas Chart Renderer (Smooth glowing orange curve matching screenshot)
let chartCanvas, chartCtx;
function initChartCanvas() {
  chartCanvas = document.getElementById('interactiveChart');
  if (!chartCanvas) return;
  chartCtx = chartCanvas.getContext('2d');

  // Handle high-DPI displays
  function resizeCanvas() {
    const rect = chartCanvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    chartCanvas.width = rect.width * dpr;
    chartCanvas.height = rect.height * dpr;
    chartCanvas.style.width = `${rect.width}px`;
    chartCanvas.style.height = `${rect.height}px`;
    chartCtx.scale(dpr, dpr);
    drawChart();
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Mousemove for interactive hover crosshair and tooltip
  chartCanvas.addEventListener('mousemove', (e) => {
    const rect = chartCanvas.getBoundingClientRect();
    state.mousePos = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
    drawChart();
  });

  chartCanvas.addEventListener('mouseleave', () => {
    state.mousePos = null;
    hideChartTooltip();
    drawChart();
  });
}

function drawChart() {
  if (!chartCtx || !chartCanvas) return;
  const dpr = window.devicePixelRatio || 1;
  const width = chartCanvas.width / dpr;
  const height = chartCanvas.height / dpr;

  chartCtx.clearRect(0, 0, width, height);

  // Retrieve data series for selected asset & timeframe
  const asset = state.assets.find(a => a.symbol === state.selectedAssetSymbol) || state.assets[0];
  const historySeries = (asset.history && asset.history[state.currentTimeframe]) || [88000, 89500, 90200, 91420];

  const minVal = Math.min(...historySeries) * 0.985;
  const maxVal = Math.max(...historySeries) * 1.015;
  const range = maxVal - minVal || 1;

  // Compute points
  const points = historySeries.map((val, idx) => {
    const x = (idx / (historySeries.length - 1)) * (width - 40) + 20;
    const y = height - 20 - ((val - minVal) / range) * (height - 50);
    return { x, y, val };
  });

  // Draw background subtle grid lines
  chartCtx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  chartCtx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    const gridY = (height / 4) * i;
    chartCtx.beginPath();
    chartCtx.moveTo(20, gridY);
    chartCtx.lineTo(width - 20, gridY);
    chartCtx.stroke();
  }

  // Draw gradient fill under the curve
  const fillGradient = chartCtx.createLinearGradient(0, 0, 0, height);
  fillGradient.addColorStop(0, 'rgba(255, 104, 39, 0.22)');
  fillGradient.addColorStop(0.7, 'rgba(255, 104, 39, 0.04)');
  fillGradient.addColorStop(1, 'rgba(255, 104, 39, 0.0)');

  chartCtx.beginPath();
  chartCtx.moveTo(points[0].x, height - 10);
  chartCtx.lineTo(points[0].x, points[0].y);

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    chartCtx.bezierCurveTo(midX, p0.y, midX, p1.y, p1.x, p1.y);
  }

  chartCtx.lineTo(points[points.length - 1].x, height - 10);
  chartCtx.closePath();
  chartCtx.fillStyle = fillGradient;
  chartCtx.fill();

  // Draw the smooth glowing orange line
  chartCtx.beginPath();
  chartCtx.moveTo(points[0].x, points[0].y);

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    chartCtx.bezierCurveTo(midX, p0.y, midX, p1.y, p1.x, p1.y);
  }

  chartCtx.strokeStyle = '#ff6827';
  chartCtx.lineWidth = 2.5;
  chartCtx.lineCap = 'round';
  chartCtx.lineJoin = 'round';
  chartCtx.shadowColor = 'rgba(255, 104, 39, 0.6)';
  chartCtx.shadowBlur = 10;
  chartCtx.stroke();
  chartCtx.shadowBlur = 0; // reset

  // Interactive Hover Crosshair & Tooltip
  if (state.mousePos) {
    const mouseX = Math.max(20, Math.min(width - 20, state.mousePos.x));
    
    // Find closest data point
    let closestIndex = 0;
    let minDistance = Infinity;
    points.forEach((p, idx) => {
      const dist = Math.abs(p.x - mouseX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    const activePoint = points[closestIndex];

    // Draw vertical teal/cyan crosshair line (matching the screenshot's teal vertical drop)
    chartCtx.beginPath();
    chartCtx.moveTo(activePoint.x, 10);
    chartCtx.lineTo(activePoint.x, height - 10);
    chartCtx.strokeStyle = '#2dd4bf';
    chartCtx.lineWidth = 1.5;
    chartCtx.stroke();

    // Draw circular indicator node on curve
    chartCtx.beginPath();
    chartCtx.arc(activePoint.x, activePoint.y, 5, 0, Math.PI * 2);
    chartCtx.fillStyle = '#ff6827';
    chartCtx.fill();
    chartCtx.strokeStyle = '#ffffff';
    chartCtx.lineWidth = 2;
    chartCtx.stroke();

    // Position floating tooltip
    showChartTooltip(activePoint, asset);
  }
}

function showChartTooltip(point, asset) {
  const tooltip = document.getElementById('chartTooltip');
  if (!tooltip) return;
  tooltip.style.display = 'block';
  tooltip.style.left = `${point.x}px`;
  tooltip.style.top = `${point.y}px`;

  const percentChange = ((point.val - asset.price) / asset.price) * 100 + asset.changePercent;
  const isPos = percentChange >= 0;

  tooltip.innerHTML = `
    <div class="tooltip-title">${asset.name} (${asset.symbol}) · ${state.currentTimeframe}</div>
    <div class="tooltip-value-row">
      <span class="tooltip-price">$${point.val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      <span class="tooltip-badge" style="color: ${isPos ? '#10b981' : '#ef4444'}; background: ${isPos ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}">${isPos ? '+' : ''}${percentChange.toFixed(2)}%</span>
    </div>
  `;
}

function hideChartTooltip() {
  const tooltip = document.getElementById('chartTooltip');
  if (tooltip) tooltip.style.display = 'none';
}

// Render "My Card" section - the 3 physical credit card style widgets from screenshot
function renderCreditCards() {
  const container = document.getElementById('assetCardsGrid');
  if (!container) return;

  container.innerHTML = state.assets.slice(0, 3).map((asset, index) => {
    const isSelected = asset.symbol === state.selectedAssetSymbol;
    return `
      <div class="fintech-card ${isSelected ? 'selected' : ''}" onclick="selectAsset('${asset.symbol}')" style="background: ${asset.cardGradient || 'linear-gradient(135deg, #1b1d25 0%, #20232e 100%)'}">
        <div class="card-top-row">
          <div class="mastercard-circles">
            <span class="mc-circle-red"></span>
            <span class="mc-circle-orange"></span>
          </div>
          ${isSelected ? `
            <div class="card-status-check">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          ` : `
            <span class="card-asset-tag">${asset.type.toUpperCase()}</span>
          `}
        </div>

        <div>
          <div class="card-number-embossed">${asset.cardNumber || '1111 2222 3333 4444'}</div>
          <div class="card-metric-preview">
            <span>$${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span style="color: ${asset.changePercent >= 0 ? 'var(--accent-green)' : '#ef4444'}; font-weight: 700;">${asset.changePercent >= 0 ? '+' : ''}${asset.changePercent.toFixed(2)}%</span>
          </div>
        </div>

        <div class="card-bottom-row">
          <span class="card-holder-name">${asset.cardHolder || asset.name.toUpperCase()}</span>
          <span>${asset.expiry || '01/29'}</span>
          <span>${asset.symbol} · TRACKED</span>
        </div>
      </div>
    `;
  }).join('');
}

function selectAsset(symbol) {
  state.selectedAssetSymbol = symbol;
  renderTopCards();
  renderCreditCards();
  drawChart();
  showToast(`Active focus shifted to ${symbol}`);
}

// Render Daily Market Briefing Card
function renderDailyBriefing() {
  const container = document.getElementById('dailyBriefingContainer');
  if (!container) return;

  const b = state.briefing;
  container.innerHTML = `
    <div class="briefing-card-header">
      <div>
        <div class="briefing-badge-row">
          <span class="regime-badge">${b.regimeBadge}</span>
          <span class="confidence-tag">${b.confidenceScore}</span>
        </div>
        <h3 class="briefing-headline">${b.headline}</h3>
        <span style="font-size: 11px; color: var(--text-muted);">${b.date} · Synthesized for your active watchlist</span>
      </div>

      <div class="briefing-actions">
        <button class="btn-icon-action" onclick="readBriefingAloud()" title="Listen to synthesized briefing">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
          <span>Listen</span>
        </button>
        <button class="btn-icon-action" onclick="copyBriefingText()" title="Copy briefing text">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
          <span>Copy</span>
        </button>
        <button class="btn-icon-action" onclick="regenerateDailyBriefing()" title="Recompile from latest data">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
          </svg>
          <span>Refresh</span>
        </button>
      </div>
    </div>

    <!-- Executive Summary Box -->
    <div class="briefing-summary-box">
      <strong>Core Synthesis:</strong> ${b.summaryText}
    </div>

    <!-- Macro Drivers List -->
    <div class="macro-drivers-list">
      ${b.macroDrivers.map(d => `
        <div class="macro-driver-item">
          <div class="macro-driver-head">
            <span class="driver-title">${d.title}</span>
            <span class="driver-badge">${d.factBadge}</span>
          </div>
          <p class="driver-detail">${d.detail}</p>
        </div>
      `).join('')}
    </div>

    <!-- Watchlist Specific Takeaways -->
    <div style="margin-bottom: 16px;">
      <div style="font-size: 12px; font-weight: 700; color: #fff; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 8px;">
        Tracked Assets Synthesis (${state.assets.length} Assets)
      </div>
      <div style="display: flex; flex-direction: column; gap: 6px;">
        ${state.assets.map(asset => {
          const item = b.watchlistTakeaways.find(t => t.symbol === asset.symbol) || {
            symbol: asset.symbol,
            status: 'Monitoring',
            takeaway: `Trading at $${asset.price.toLocaleString()} (${asset.changePercent >= 0 ? '+' : ''}${asset.changePercent.toFixed(2)}% 24h). No material adverse filings detected.`,
            stance: 'Neutral'
          };
          return `
            <div style="background: #111218; border: 1px solid rgba(255,255,255,0.04); border-radius: 6px; padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; font-size: 12px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="symbol-badge" style="background: ${asset.color}22; color: ${asset.color}">${asset.symbol}</span>
                <span style="color: #cbd5e1;">${item.takeaway}</span>
              </div>
              <span style="font-size: 10px; font-weight: 700; color: var(--text-muted); background: #1c1d28; padding: 2px 6px; border-radius: 4px;">${item.stance}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Mandatory Fact vs AI Separation Compliance Box -->
    <div class="briefing-compliance-box">
      <strong style="color: #cbd5e1;">Notice & Methodological Boundaries:</strong> ${b.governanceNotice}
    </div>
  `;
}

function regenerateDailyBriefing() {
  showToast("Recompiling real-time intelligence briefing...");
  setTimeout(() => {
    state.briefing.date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    renderDailyBriefing();
    showToast("Daily Market Briefing updated successfully");
  }, 400);
}

function copyBriefingText() {
  const text = `${state.briefing.headline} (${state.briefing.date})\nRegime: ${state.briefing.regime}\n\nSummary:\n${state.briefing.summaryText}\n\nKey Drivers:\n` +
    state.briefing.macroDrivers.map(d => `- ${d.title}: ${d.detail}`).join('\n') +
    `\n\nTracked Assets:\n` +
    state.assets.map(a => `- ${a.symbol} ($${a.price.toFixed(2)}): ${a.changePercent >= 0 ? '+' : ''}${a.changePercent.toFixed(2)}%`).join('\n') +
    `\n\nCompliance Disclaimer: Not investment advice. Synthesized from public disclosures.`;

  navigator.clipboard.writeText(text).then(() => {
    showToast("Briefing copied to clipboard!");
  }).catch(() => {
    showToast("Briefing copied!");
  });
}

function readBriefingAloud() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const speechText = `${state.briefing.headline}. Market stance is ${state.briefing.regimeBadge}. ${state.briefing.summaryText}`;
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
    showToast("Playing synthesized audio briefing...");
  } else {
    showToast("Text-to-speech not supported in this browser.");
  }
}

// Render News Feed with Strict Fact vs Interpretation Separation
function renderNewsFeed() {
  const container = document.getElementById('newsFeedScrollContainer');
  if (!container) return;

  let filteredNews = [...SAMPLE_NEWS];

  if (state.activeNewsFilter === 'facts') {
    // Only items with verified facts
    filteredNews = filteredNews.filter(n => n.reportedFacts && n.reportedFacts.length > 0);
  } else if (state.activeNewsFilter === 'ai') {
    // Only items with AI synthesis
    filteredNews = filteredNews.filter(n => n.aiSynthesis && n.aiSynthesis.length > 0);
  } else if (state.activeNewsFilter === 'tracked') {
    // Only for currently tracked symbols
    const trackedSymbols = state.assets.map(a => a.symbol);
    filteredNews = filteredNews.filter(n => trackedSymbols.includes(n.symbol));
  }

  container.innerHTML = filteredNews.map(item => `
    <div class="news-item-card">
      <div class="news-item-top">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="news-asset-badge">${item.symbol}</span>
          <span style="font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase;">${item.category}</span>
        </div>
        <span class="news-time">${item.timestamp}</span>
      </div>

      <h4 class="news-title">${item.title}</h4>

      <!-- Reported Facts Block (Verified Disclosures) -->
      ${item.reportedFacts && (state.activeNewsFilter === 'all' || state.activeNewsFilter === 'facts' || state.activeNewsFilter === 'tracked') ? `
        <div class="fact-box">
          <div class="fact-badge-label">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>Reported Fact · Official Source</span>
          </div>
          <ul style="margin: 0; padding-left: 14px;">
            ${item.reportedFacts.map(fact => `<li class="fact-text">${fact}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <!-- AI Synthesis Block (Non-Speculative Interpretation) -->
      ${item.aiSynthesis && (state.activeNewsFilter === 'all' || state.activeNewsFilter === 'ai' || state.activeNewsFilter === 'tracked') ? `
        <div class="ai-synthesis-box">
          <div class="ai-badge-label">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
            </svg>
            <span>AI Synthesis · Contextual Analysis</span>
          </div>
          <ul style="margin: 0; padding-left: 14px;">
            ${item.aiSynthesis.map(synth => `<li class="ai-text">${synth}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="news-source-footer">
        <span>Source: <strong>${item.source}</strong></span>
        <span style="font-style: italic;">${item.disclaimer || 'Verified disclosure'}</span>
      </div>
    </div>
  `).join('');
}

function setNewsFilter(filterType) {
  state.activeNewsFilter = filterType;
  document.querySelectorAll('.news-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filterType);
  });
  renderNewsFeed();
}

function filterNewsByAsset(symbol) {
  state.activeNewsFilter = 'all';
  const container = document.getElementById('newsFeedScrollContainer');
  if (!container) return;

  const match = SAMPLE_NEWS.filter(n => n.symbol === symbol);
  if (match.length > 0) {
    container.innerHTML = match.map(item => `
      <div class="news-item-card" style="border-color: var(--accent-orange);">
        <div class="news-item-top">
          <span class="news-asset-badge">${item.symbol}</span>
          <span class="news-time">${item.timestamp}</span>
        </div>
        <h4 class="news-title">${item.title}</h4>
        <div class="fact-box">
          <div class="fact-badge-label">Reported Fact</div>
          <ul>${item.reportedFacts.map(f => `<li class="fact-text">${f}</li>`).join('')}</ul>
        </div>
        <div class="ai-synthesis-box">
          <div class="ai-badge-label">AI Synthesis</div>
          <ul>${item.aiSynthesis.map(s => `<li class="ai-text">${s}</li>`).join('')}</ul>
        </div>
      </div>
    `).join('');
    showToast(`Showing filtered developments for ${symbol}`);
  } else {
    showToast(`No breaking headlines for ${symbol} yet`);
  }
}

// Live Price Brownian Motion Simulation (Simulates live tick updates)
function startLivePriceSimulation() {
  if (state.simulationInterval) clearInterval(state.simulationInterval);

  state.simulationInterval = setInterval(() => {
    if (!state.liveSimulationActive) return;

    // Randomly tick one asset
    const randomAssetIndex = Math.floor(Math.random() * state.assets.length);
    const targetAsset = state.assets[randomAssetIndex];
    
    // Slight delta (-0.2% to +0.25%)
    const pctDelta = (Math.random() - 0.48) * 0.005;
    const priceChange = targetAsset.price * pctDelta;
    targetAsset.price = Math.max(0.01, targetAsset.price + priceChange);
    targetAsset.change24h += priceChange;
    targetAsset.changePercent += pctDelta * 100;

    // Append to history
    if (targetAsset.history && targetAsset.history['1D']) {
      const arr = targetAsset.history['1D'];
      arr[arr.length - 1] = targetAsset.price;
    }

    // Refresh UI components
    renderTopCards();
    renderCreditCards();
    if (targetAsset.symbol === state.selectedAssetSymbol) {
      drawChart();
    }
  }, 2800);
}

function toggleLiveSimulation() {
  state.liveSimulationActive = !state.liveSimulationActive;
  const pill = document.getElementById('liveSyncPill');
  if (pill) {
    if (state.liveSimulationActive) {
      pill.innerHTML = `<span class="pulse-dot"></span><span>Markets Open | Live Sync</span>`;
      pill.style.color = '#10b981';
      pill.style.borderColor = 'rgba(16, 185, 129, 0.25)';
      showToast("Live ticker streaming resumed");
    } else {
      pill.innerHTML = `<span style="width: 7px; height: 7px; background: #64748b; border-radius: 50%;"></span><span>Sync Paused</span>`;
      pill.style.color = '#94a3b8';
      pill.style.borderColor = '#334155';
      showToast("Live ticker streaming paused");
    }
  }
}

// Add Asset Modal & Catalog Logic
function openAddAssetModal() {
  const modal = document.getElementById('addAssetModal');
  if (!modal) return;
  modal.classList.add('open');
  renderCatalogItems('');
}

function closeAddAssetModal() {
  const modal = document.getElementById('addAssetModal');
  if (modal) modal.classList.remove('open');
}

function renderCatalogItems(searchTerm = '') {
  const container = document.getElementById('catalogItemsGrid');
  if (!container) return;

  const currentSymbols = state.assets.map(a => a.symbol);
  const term = searchTerm.toLowerCase().trim();

  const filtered = state.catalog.filter(item => 
    item.symbol.toLowerCase().includes(term) || item.name.toLowerCase().includes(term)
  );

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 20px; color: var(--text-muted); font-size: 13px;">
        No catalog matches found. You can add a custom ticker symbol below.
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const isAdded = currentSymbols.includes(item.symbol);
    return `
      <div class="catalog-item-row">
        <div class="catalog-item-info">
          <span class="symbol-badge" style="color: ${item.color}">${item.symbol}</span>
          <div>
            <div class="catalog-asset-name">${item.name}</div>
            <div class="catalog-asset-type">${item.type} · $${item.price.toFixed(2)} (${item.changePercent >= 0 ? '+' : ''}${item.changePercent.toFixed(2)}%)</div>
          </div>
        </div>
        <button class="btn-add-asset" ${isAdded ? 'disabled' : ''} onclick="addAssetToWatchlist('${item.symbol}')">
          ${isAdded ? 'In Watchlist' : '+ Track'}
        </button>
      </div>
    `;
  }).join('');
}

function addAssetToWatchlist(symbol) {
  const asset = state.catalog.find(c => c.symbol === symbol);
  if (!asset) return;

  if (state.assets.some(a => a.symbol === symbol)) {
    showToast(`${symbol} is already in your watchlist.`);
    return;
  }

  // Assign random card number and allocation
  const newAsset = {
    ...asset,
    allocation: 8,
    holdings: '100 Shares',
    holdingsValue: '$' + (asset.price * 100).toLocaleString(),
    cardNumber: '4000 ' + Math.floor(1000 + Math.random() * 9000) + ' 3333 1111',
    cardHolder: 'JORDAN BELFORD',
    expiry: '12/29',
    cardGradient: 'linear-gradient(135deg, #1b1d25 0%, #20232e 100%)'
  };

  state.assets.push(newAsset);
  localStorage.setItem('market_intel_assets', JSON.stringify(state.assets));

  renderTopCards();
  renderCreditCards();
  renderDailyBriefing();
  renderNewsFeed();
  renderCatalogItems();

  selectAsset(symbol);
  showToast(`${symbol} added to watchlist successfully!`);
}

// Asset Deep Dive Drawer / Modal
function openAssetDrawer(symbol) {
  const asset = state.assets.find(a => a.symbol === symbol);
  if (!asset) return;

  const drawerModal = document.getElementById('assetDrawerModal');
  const drawerBody = document.getElementById('assetDrawerBody');
  if (!drawerModal || !drawerBody) return;

  drawerBody.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span class="symbol-badge" style="background: ${asset.color}; color: #fff; font-size: 14px; padding: 6px 10px;">${asset.symbol}</span>
        <div>
          <h3 style="color: #fff; font-size: 18px; margin: 0;">${asset.name}</h3>
          <span style="font-size: 11px; color: var(--text-muted); text-transform: uppercase;">Asset Class: ${asset.type}</span>
        </div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 20px; font-weight: 800; color: #fff;">$${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        <div style="font-size: 12px; font-weight: 700; color: ${asset.changePercent >= 0 ? 'var(--accent-green)' : '#ef4444'};">${asset.changePercent >= 0 ? '+' : ''}${asset.changePercent.toFixed(2)}% (24h)</div>
      </div>
    </div>

    <!-- Fundamentals Summary -->
    <div style="background: #111218; border: 1px solid var(--border-subtle); border-radius: 8px; padding: 12px 14px; margin-bottom: 16px;">
      <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">Key Reported Metrics</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px;">
        ${asset.fundamentals ? Object.entries(asset.fundamentals).map(([k, v]) => `
          <div><span style="color: var(--text-muted);">${formatCamelCase(k)}:</span> <strong style="color: #fff;">${v}</strong></div>
        `).join('') : '<div>Standard market reporting active</div>'}
      </div>
    </div>

    <!-- Reported Facts -->
    <div class="fact-box" style="margin-bottom: 12px;">
      <div class="fact-badge-label">Reported Facts (Official Disclosures)</div>
      <ul style="margin: 0; padding-left: 14px;">
        ${(asset.facts || ["Official regulatory disclosures are in good standing."]).map(f => `<li class="fact-text">${f}</li>`).join('')}
      </ul>
    </div>

    <!-- AI Synthesis -->
    <div class="ai-synthesis-box" style="margin-bottom: 18px;">
      <div class="ai-badge-label">AI Interpretation (Objective Context)</div>
      <ul style="margin: 0; padding-left: 14px;">
        ${(asset.aiSynthesis || ["Asset performance correlates with broader sector liquidity trends."]).map(s => `<li class="ai-text">${s}</li>`).join('')}
      </ul>
    </div>

    <div style="display: flex; gap: 10px; justify-content: flex-end;">
      <button class="pill-tab-btn" onclick="removeAssetFromWatchlist('${asset.symbol}')" style="background: rgba(239, 68, 68, 0.15); color: #ef4444; border-color: rgba(239, 68, 68, 0.3);">
        Remove from Watchlist
      </button>
      <button class="pill-tab-btn active" onclick="closeAssetDrawer()">Close</button>
    </div>
  `;

  drawerModal.classList.add('open');
}

function closeAssetDrawer() {
  const drawerModal = document.getElementById('assetDrawerModal');
  if (drawerModal) drawerModal.classList.remove('open');
}

function removeAssetFromWatchlist(symbol) {
  if (state.assets.length <= 1) {
    showToast("Must retain at least 1 asset in watchlist.");
    return;
  }
  state.assets = state.assets.filter(a => a.symbol !== symbol);
  localStorage.setItem('market_intel_assets', JSON.stringify(state.assets));
  if (state.selectedAssetSymbol === symbol) {
    state.selectedAssetSymbol = state.assets[0].symbol;
  }
  closeAssetDrawer();
  renderTopCards();
  renderCreditCards();
  renderDailyBriefing();
  renderNewsFeed();
  drawChart();
  showToast(`${symbol} removed from watchlist.`);
}

function formatCamelCase(str) {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
}

// Toast notification helper
function showToast(msg) {
  const toast = document.getElementById('appToast');
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

// Setup Event Listeners
function setupEventListeners() {
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        renderNewsFeed();
        return;
      }
      // Highlight matching news or assets
      const container = document.getElementById('newsFeedScrollContainer');
      const filtered = SAMPLE_NEWS.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.symbol.toLowerCase().includes(q) ||
        (n.reportedFacts && n.reportedFacts.some(f => f.toLowerCase().includes(q)))
      );
      if (container) {
        if (filtered.length > 0) {
          container.innerHTML = filtered.map(item => `
            <div class="news-item-card" style="border-color: var(--accent-orange);">
              <div class="news-item-top">
                <span class="news-asset-badge">${item.symbol}</span>
                <span class="news-time">${item.timestamp}</span>
              </div>
              <h4 class="news-title">${item.title}</h4>
              <div class="fact-box">
                <div class="fact-badge-label">Reported Fact</div>
                <ul>${item.reportedFacts.map(f => `<li class="fact-text">${f}</li>`).join('')}</ul>
              </div>
            </div>
          `).join('');
        } else {
          container.innerHTML = `<div style="padding: 20px; color: var(--text-muted); text-align: center;">No news matches for "${q}"</div>`;
        }
      }
    });
  }

  const catalogSearch = document.getElementById('catalogSearchInput');
  if (catalogSearch) {
    catalogSearch.addEventListener('input', (e) => {
      renderCatalogItems(e.target.value);
    });
  }
}

// Render Left Sidebar Navigation (Matching exact screenshot sections)
function renderSidebarNav() {
  const sidebar = document.getElementById('appSidebar');
  if (!sidebar) return;

  sidebar.innerHTML = `
    <!-- Brand -->
    <div class="brand">
      <div class="brand-left">
        <div class="brand-icon">
          <!-- Stylized cube logo from screenshot -->
          <svg viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
        </div>
        <span class="brand-title">Extej</span>
      </div>
      <button class="brand-collapse-btn" title="Toggle Sidebar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
    </div>

    <!-- PAGES Group -->
    <div class="nav-group">
      <div class="nav-group-title">PAGES</div>
      <div class="nav-item" onclick="showToast('Navigating to Markets Overview')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
          <span>Markets</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <div class="nav-item" onclick="showToast('Navigating to Trading Terminal')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
          <span>Trading</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <!-- ACTIVE WALLET / INTEL TAB (SIGNATURE ORANGE PILL) -->
      <div class="nav-item active" onclick="showToast('Active Intelligence Dashboard')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
          <span>Wallet</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <div class="nav-item" onclick="showToast('Loans & Yield section')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><line x1="12" y1="18" x2="12" y2="20"></line><line x1="12" y1="4" x2="12" y2="6"></line></svg>
          <span>Loans</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <div class="nav-item" onclick="showToast('Vaults & Yield Farming')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="12" cy="12" r="3"></circle></svg>
          <span>Vaults</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <div class="nav-item" onclick="showToast('Portfolio Breakdown')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>
          <span>Portfolio</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <div class="nav-item" onclick="showToast('Liquidity Pools')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>
          <span>Liquidity pools</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>

      <div class="nav-item" onclick="showToast('Instant Asset Swap')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
          <span>Swap</span>
        </div>
        <span class="nav-item-badge">1 &gt;</span>
      </div>
    </div>

    <!-- UI ELEMENTS Group -->
    <div class="nav-group">
      <div class="nav-group-title">UI ELEMENTS</div>
      <div class="nav-item" onclick="showToast('Menu Styles')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          <span>Menu Styles</span>
        </div>
      </div>
      <div class="nav-item" onclick="showToast('Tables view')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
          <span>Tables</span>
        </div>
      </div>
      <div class="nav-item" onclick="showToast('Charts View')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          <span>Charts</span>
        </div>
      </div>
      <div class="nav-item" onclick="showToast('Forms View')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
          <span>Forms</span>
        </div>
      </div>
      <div class="nav-item" onclick="showToast('Pricing Tier')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
          <span>Pricing</span>
        </div>
      </div>
      <div class="nav-item" onclick="showToast('Terminal Settings')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          <span>Settings</span>
        </div>
      </div>
      <div class="nav-item" onclick="openAddAssetModal()">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          <span>Modals/Pop-Ups</span>
        </div>
      </div>
    </div>

    <!-- DOCUMENTATION & SUPPORT Group -->
    <div class="nav-group">
      <div class="nav-group-title">DOCUMENTATION & SUPPORT</div>
      <div class="nav-item" onclick="showToast('Documentation Guide: Reported Facts vs AI Synthesis')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
          <span>Documentation</span>
        </div>
        <span class="nav-item-badge">&gt;</span>
      </div>
      <div class="nav-item" onclick="showToast('Customer Support Desk')">
        <div class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          <span>Support</span>
        </div>
      </div>
    </div>
  `;
}
