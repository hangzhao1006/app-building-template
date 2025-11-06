# StockAnalyzer Pro - Setup Instructions

## Overview
A comprehensive stock market analysis platform with real-time charts, technical indicators, and portfolio management.

## Installation Steps

### Method 1: Using Docker (Recommended)

#### 1. Navigate to the project directory
```bash
cd /Users/apple/Downloads/class16/app-building-template/frontend-template
```

#### 2. Run the Docker shell script
```bash
sh docker-shell.sh
```

This will:
- Build a Docker image with Node.js 20
- Mount your project directory into the container
- Expose port 3001 (mapped from container's 3000)

#### 3. Inside the Docker container, install dependencies
```bash
npm install
npm install plotly.js react-plotly.js
```

#### 4. Run the development server
```bash
npm run dev
```

#### 5. Open your browser
Navigate to: `http://localhost:3001`

---

### Method 2: Local Installation (Alternative)

If you prefer to run without Docker:

#### 1. Navigate to the project directory
```bash
cd /Users/apple/Downloads/class16/app-building-template/frontend-template
```

#### 2. Install dependencies
```bash
npm install
npm install plotly.js react-plotly.js
```

#### 3. Run the development server
```bash
npm run dev
```

#### 4. Open your browser
Navigate to: `http://localhost:3000`

## Features Implemented

### 🎨 Sunset Theme
- Warm, professional color palette
- Dark mode support with theme toggle
- Custom fonts (Roboto for headings, Inter for body)
- Responsive design across all devices

### 📊 Portfolio Dashboard (`/plots`)
- **Portfolio Overview**:
  - 4 KPI cards (Portfolio Value, Avg Daily Change, Top Performers, Underperformers)
  - Comprehensive stock holdings table
  - Sector distribution visualization
  - Performance summary with best/worst performers

- **Stock Dashboard**:
  - Interactive candlestick charts (Plotly.js)
  - Volume analysis
  - Moving averages (SMA 20, SMA 50)
  - Technical indicators (RSI, MACD, Bollinger Bands)
  - Multiple timeframe selection (1M, 3M, 6M, 1Y)
  - Stock selector dropdown

### 🏠 Landing Page (`/`)
- Hero section with animated chart visualization
- Features showcase (6 key features)
- How It Works section (3-step guide)
- Statistics showcase
- Metrics highlight cards
- Call-to-action banner

### 📈 Mock Data Service
8 major stocks tracked:
- AAPL (Apple Inc.)
- GOOGL (Alphabet Inc.)
- MSFT (Microsoft Corporation)
- AMZN (Amazon.com Inc.)
- TSLA (Tesla Inc.)
- META (Meta Platforms Inc.)
- JPM (JPMorgan Chase & Co.)
- JNJ (Johnson & Johnson)

Each with realistic mock data including:
- Historical OHLCV data
- Real-time metrics
- Technical indicators
- Moving averages

## Project Structure

```
frontend-template/
├── src/
│   ├── app/
│   │   ├── layout.jsx          # Updated with StockAnalyzer metadata
│   │   ├── page.jsx            # New landing page
│   │   ├── plots/
│   │   │   └── page.jsx        # Portfolio dashboard page
│   │   └── globals.css         # Sunset theme styles
│   ├── components/
│   │   ├── home/               # Landing page components
│   │   │   ├── HeroSection.jsx
│   │   │   ├── FeaturesSection.jsx
│   │   │   ├── HowItWorksSection.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   ├── MetricsHighlight.jsx
│   │   │   └── CTABanner.jsx
│   │   ├── plots/              # Dashboard components
│   │   │   ├── PortfolioOverview.jsx
│   │   │   └── StockDashboard.jsx
│   │   ├── layout/
│   │   │   └── Header.jsx      # Updated with navigation
│   │   └── ui/                 # Existing UI components
│   └── lib/
│       └── DataService.js      # Mock data service with 5 methods
```

## Navigation

- **Home**: `/` - Landing page with features and information
- **Portfolio Dashboard**: `/plots` - Main dashboard with portfolio overview and stock analysis

## Technical Details

### Dependencies Added
- `plotly.js`: Interactive charting library
- `react-plotly.js`: React wrapper for Plotly

### Theme Colors (Sunset)
- **Light Mode**: Warm tones with coral/orange primary
- **Dark Mode**: Deep warm tones with maintained sunset palette

### Key Components

1. **PortfolioOverview**: Displays all stocks with metrics, sector distribution, and performance insights
2. **StockDashboard**: Detailed analysis with interactive charts and technical indicators
3. **DataService**: Mock API service with realistic stock data generation

### Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark mode support
- ✅ Interactive charts with zoom and pan
- ✅ Real-time data simulation
- ✅ Professional financial color coding (green for gains, red for losses)
- ✅ Smooth transitions and animations
- ✅ Accessible UI with proper ARIA labels

## Usage

1. **View Portfolio**: Click "Portfolio Dashboard" in the header or "View Portfolio Dashboard" button on the home page
2. **Analyze Stock**: Click any row in the portfolio table or the "Analyze" button
3. **Change Stock**: Use the stock selector dropdown in the dashboard
4. **Change Timeframe**: Select 1M, 3M, 6M, or 1Y from the timeframe dropdown
5. **Return to Portfolio**: Click the "Back" button in the stock dashboard

## Notes

- All data is mock data generated on the fly
- Charts update dynamically based on theme changes
- The app is fully functional without a backend API
- Plotly charts are loaded dynamically to avoid SSR issues

## Next Steps

To connect to real stock data:
1. Replace the mock methods in `DataService.js` with API calls
2. Consider using a stock market API (Alpha Vantage, Yahoo Finance, etc.)
3. Add authentication if needed
4. Implement data caching for performance

---

Enjoy using StockAnalyzer Pro! 📊📈
