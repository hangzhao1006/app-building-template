'use client'

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Loader2, ArrowLeft, TrendingUp, TrendingDown, BarChart3, Activity, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DataService from '@/lib/DataService';

// Dynamic import to avoid SSR issues with Plotly
const Plot = dynamic(() => import('react-plotly.js'), {
    ssr: false,
    loading: () => (
        <div className="flex justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    )
});

export default function StockDashboard({ initialStock, onBack }) {
    const [selectedStock, setSelectedStock] = useState(initialStock || 'AAPL');
    const [stockData, setStockData] = useState([]);
    const [metrics, setMetrics] = useState(null);
    const [movingAverages, setMovingAverages] = useState(null);
    const [technicalIndicators, setTechnicalIndicators] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [timeRange, setTimeRange] = useState('90');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [availableStocks, setAvailableStocks] = useState([]);

    // Detect theme changes
    useEffect(() => {
        const checkTheme = () => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        };
        checkTheme();

        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });

        return () => observer.disconnect();
    }, []);

    // Load available stocks
    useEffect(() => {
        const loadStocks = async () => {
            try {
                const res = await DataService.GetStockList();
                setAvailableStocks(res.data);
            } catch (error) {
                console.error('Error loading stock list:', error);
            }
        };
        loadStocks();
    }, []);

    // Load stock data when selection or time range changes
    useEffect(() => {
        loadStockData();
    }, [selectedStock, timeRange]);

    const loadStockData = async () => {
        setIsLoading(true);
        try {
            const [stockRes, metricsRes, maRes, tiRes] = await Promise.all([
                DataService.GetStockData(selectedStock, parseInt(timeRange)),
                DataService.GetStockMetrics(selectedStock),
                DataService.GetMovingAverages(selectedStock),
                DataService.GetTechnicalIndicators(selectedStock)
            ]);

            setStockData(stockRes.data);
            setMetrics(metricsRes.data);
            setMovingAverages(maRes.data);
            setTechnicalIndicators(tiRes.data);
        } catch (error) {
            console.error('Error loading stock data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const formatNumber = (num) => {
        if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
        if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
        if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
        return `$${num.toFixed(2)}`;
    };

    const formatVolume = (num) => {
        if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
        if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
        return num.toLocaleString();
    };

    // Chart colors
    const colors = {
        text: isDarkMode ? '#e5e7eb' : '#1f2937',
        grid: isDarkMode ? '#374151' : '#e5e7eb',
        paper: 'rgba(0,0,0,0)',
        plot: 'rgba(0,0,0,0)',
        up: '#10b981',
        down: '#ef4444',
        volume: isDarkMode ? '#6366f1' : '#8b5cf6'
    };

    // Candlestick chart data
    const candlestickData = stockData.length > 0 ? [{
        type: 'candlestick',
        x: stockData.map(d => d.date),
        open: stockData.map(d => d.open),
        high: stockData.map(d => d.high),
        low: stockData.map(d => d.low),
        close: stockData.map(d => d.close),
        increasing: { line: { color: colors.up } },
        decreasing: { line: { color: colors.down } },
        name: selectedStock
    }] : [];

    // Volume chart data
    const volumeData = stockData.length > 0 ? [{
        type: 'bar',
        x: stockData.map(d => d.date),
        y: stockData.map(d => d.volume),
        marker: {
            color: stockData.map(d => d.close >= d.open ? colors.up : colors.down)
        },
        name: 'Volume'
    }] : [];

    // Moving averages chart
    const maData = stockData.length > 0 && movingAverages ? [
        {
            type: 'scatter',
            mode: 'lines',
            x: stockData.map(d => d.date),
            y: stockData.map(d => d.close),
            line: { color: colors.text, width: 2 },
            name: 'Close Price'
        },
        {
            type: 'scatter',
            mode: 'lines',
            x: stockData.map(d => d.date),
            y: stockData.map(() => movingAverages.sma20),
            line: { color: '#f59e0b', dash: 'dot', width: 1.5 },
            name: 'SMA 20'
        },
        {
            type: 'scatter',
            mode: 'lines',
            x: stockData.map(d => d.date),
            y: stockData.map(() => movingAverages.sma50),
            line: { color: '#8b5cf6', dash: 'dot', width: 1.5 },
            name: 'SMA 50'
        }
    ] : [];

    const chartLayout = {
        paper_bgcolor: colors.paper,
        plot_bgcolor: colors.plot,
        font: { color: colors.text, family: 'Inter, sans-serif', size: 12 },
        margin: { t: 30, r: 10, b: 40, l: 60 },
        xaxis: { gridcolor: colors.grid, color: colors.text, showgrid: true },
        yaxis: { gridcolor: colors.grid, color: colors.text, showgrid: true },
        hovermode: 'x unified',
        showlegend: false
    };

    const volumeLayout = {
        ...chartLayout,
        yaxis: { ...chartLayout.yaxis, title: 'Volume' },
        height: 150
    };

    const maLayout = {
        ...chartLayout,
        showlegend: true,
        legend: { orientation: 'h', y: -0.2, x: 0 },
        height: 300
    };

    const config = {
        responsive: true,
        displayModeBar: false
    };

    if (isLoading || !metrics) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    const rsiStatus = technicalIndicators?.rsi > 70 ? 'Overbought' :
                      technicalIndicators?.rsi < 30 ? 'Oversold' : 'Neutral';
    const rsiColor = technicalIndicators?.rsi > 70 ? 'text-red-600 dark:text-red-400' :
                     technicalIndicators?.rsi < 30 ? 'text-green-600 dark:text-green-400' :
                     'text-foreground';

    return (
        <div className="space-y-6">
            {/* Header Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="flex items-center gap-4">
                    {onBack && (
                        <Button variant="outline" size="sm" onClick={onBack}>
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back
                        </Button>
                    )}
                    <div>
                        <h2 className="text-2xl font-bold">{metrics.name}</h2>
                        <p className="text-sm text-muted-foreground">{metrics.sector}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Select value={selectedStock} onValueChange={setSelectedStock}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {availableStocks.map(stock => (
                                <SelectItem key={stock.symbol} value={stock.symbol}>
                                    {stock.symbol} - {stock.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select value={timeRange} onValueChange={setTimeRange}>
                        <SelectTrigger className="w-[140px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="30">1 Month</SelectItem>
                            <SelectItem value="90">3 Months</SelectItem>
                            <SelectItem value="180">6 Months</SelectItem>
                            <SelectItem value="365">1 Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Current Price</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${metrics.price.toFixed(2)}</div>
                        <div className={`flex items-center gap-1 text-sm ${metrics.changePercent >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {metrics.changePercent >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                            {metrics.change >= 0 ? '+' : ''}{metrics.change.toFixed(2)} ({metrics.changePercent >= 0 ? '+' : ''}{metrics.changePercent.toFixed(2)}%)
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Market Cap</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatNumber(metrics.marketCap)}</div>
                        <p className="text-xs text-muted-foreground">Volume: {formatVolume(metrics.volume)}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">P/E Ratio</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.peRatio.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">Beta: {metrics.beta.toFixed(2)}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">52-Week Range</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-lg font-bold">
                            ${metrics.week52Low.toFixed(2)} - ${metrics.week52High.toFixed(2)}
                        </div>
                        <p className="text-xs text-muted-foreground">Dividend: {metrics.dividendYield.toFixed(2)}%</p>
                    </CardContent>
                </Card>
            </div>

            {/* Candlestick Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Price Action</CardTitle>
                </CardHeader>
                <CardContent>
                    <Plot
                        data={candlestickData}
                        layout={{ ...chartLayout, height: 400 }}
                        config={config}
                        style={{ width: '100%' }}
                    />
                </CardContent>
            </Card>

            {/* Volume Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Trading Volume</CardTitle>
                </CardHeader>
                <CardContent>
                    <Plot
                        data={volumeData}
                        layout={volumeLayout}
                        config={config}
                        style={{ width: '100%' }}
                    />
                </CardContent>
            </Card>

            {/* Moving Averages Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Moving Averages</CardTitle>
                </CardHeader>
                <CardContent>
                    <Plot
                        data={maData}
                        layout={maLayout}
                        config={config}
                        style={{ width: '100%' }}
                    />
                </CardContent>
            </Card>

            {/* Technical Indicators */}
            <Card>
                <CardHeader>
                    <CardTitle>Technical Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {technicalIndicators && (
                            <>
                                <div className="p-4 border rounded-lg">
                                    <div className="text-sm text-muted-foreground mb-1">RSI (14)</div>
                                    <div className="text-2xl font-bold">{technicalIndicators.rsi.toFixed(2)}</div>
                                    <div className={`text-sm font-medium ${rsiColor}`}>{rsiStatus}</div>
                                </div>

                                <div className="p-4 border rounded-lg">
                                    <div className="text-sm text-muted-foreground mb-1">MACD</div>
                                    <div className="text-lg font-bold">{technicalIndicators.macd.toFixed(2)}</div>
                                    <div className="text-sm">Signal: {technicalIndicators.signal.toFixed(2)}</div>
                                </div>

                                <div className="p-4 border rounded-lg">
                                    <div className="text-sm text-muted-foreground mb-1">Bollinger Bands</div>
                                    <div className="text-sm">Upper: ${technicalIndicators.bollingerUpper.toFixed(2)}</div>
                                    <div className="text-sm">Middle: ${technicalIndicators.bollingerMiddle.toFixed(2)}</div>
                                    <div className="text-sm">Lower: ${technicalIndicators.bollingerLower.toFixed(2)}</div>
                                </div>

                                <div className="p-4 border rounded-lg">
                                    <div className="text-sm text-muted-foreground mb-1">Moving Averages</div>
                                    {movingAverages && (
                                        <>
                                            <div className="text-sm">SMA 20: ${movingAverages.sma20.toFixed(2)}</div>
                                            <div className="text-sm">SMA 50: ${movingAverages.sma50.toFixed(2)}</div>
                                            <div className="text-sm">EMA 12: ${movingAverages.ema12.toFixed(2)}</div>
                                            <div className="text-sm">EMA 26: ${movingAverages.ema26.toFixed(2)}</div>
                                        </>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
