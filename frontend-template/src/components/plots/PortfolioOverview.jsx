'use client'

import { useState, useEffect } from 'react';
import { Loader2, DollarSign, Activity, TrendingUp, TrendingDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import DataService from '@/lib/DataService';

export default function PortfolioOverview({ onSelectStock }) {
    const [isLoading, setIsLoading] = useState(true);
    const [stocks, setStocks] = useState([]);
    const [stockMetrics, setStockMetrics] = useState({});

    useEffect(() => {
        loadPortfolioData();
    }, []);

    const loadPortfolioData = async () => {
        setIsLoading(true);
        try {
            const stockListRes = await DataService.GetStockList();
            const stockList = stockListRes.data;
            setStocks(stockList);

            const metricsPromises = stockList.map(stock =>
                DataService.GetStockMetrics(stock.symbol)
            );
            const metricsResults = await Promise.all(metricsPromises);

            const metricsMap = {};
            metricsResults.forEach(res => {
                metricsMap[res.data.symbol] = res.data;
            });
            setStockMetrics(metricsMap);
        } catch (error) {
            console.error('Error loading portfolio data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const formatNumber = (num) => {
        if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
        if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
        if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
        if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
        return `$${num.toFixed(2)}`;
    };

    const formatVolume = (num) => {
        if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
        if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
        return num.toLocaleString();
    };

    // Calculate portfolio summary
    const portfolioValue = Object.values(stockMetrics).reduce((sum, m) => sum + m.marketCap, 0);
    const avgChange = Object.values(stockMetrics).length > 0
        ? Object.values(stockMetrics).reduce((sum, m) => sum + m.changePercent, 0) / Object.values(stockMetrics).length
        : 0;
    const gainers = Object.values(stockMetrics).filter(m => m.changePercent > 0).length;
    const losers = Object.values(stockMetrics).filter(m => m.changePercent < 0).length;

    // Sector distribution
    const sectorStats = stocks.reduce((acc, stock) => {
        const sector = stock.sector;
        acc[sector] = (acc[sector] || 0) + 1;
        return acc;
    }, {});

    // Performance insights
    const bestPerformer = Object.values(stockMetrics).reduce((best, current) =>
        !best || current.changePercent > best.changePercent ? current : best
    , null);

    const worstPerformer = Object.values(stockMetrics).reduce((worst, current) =>
        !worst || current.changePercent < worst.changePercent ? current : worst
    , null);

    const highestPE = Object.values(stockMetrics).reduce((highest, current) =>
        !highest || current.peRatio > highest.peRatio ? current : highest
    , null);

    const largestMarketCap = Object.values(stockMetrics).reduce((largest, current) =>
        !largest || current.marketCap > largest.marketCap ? current : largest
    , null);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatNumber(portfolioValue)}</div>
                        <p className="text-xs text-muted-foreground">{stocks.length} stocks tracked</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Daily Change</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${avgChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {avgChange >= 0 ? <ArrowUp className="inline h-5 w-5" /> : <ArrowDown className="inline h-5 w-5" />}
                            {Math.abs(avgChange).toFixed(2)}%
                        </div>
                        <p className="text-xs text-muted-foreground">Across portfolio</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{gainers}</div>
                        <p className="text-xs text-muted-foreground">Stocks with gains today</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Underperformers</CardTitle>
                        <TrendingDown className="h-4 w-4 text-red-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600 dark:text-red-400">{losers}</div>
                        <p className="text-xs text-muted-foreground">Stocks with losses today</p>
                    </CardContent>
                </Card>
            </div>

            {/* Stock Holdings Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Stock Holdings</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b bg-muted/50">
                                    <th className="px-4 py-3 text-left text-sm font-semibold">Symbol</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold">Company</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold">Sector</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold">Price</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold">Change</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold">Change %</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold">Market Cap</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold">P/E Ratio</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stocks.map((stock) => {
                                    const metrics = stockMetrics[stock.symbol];
                                    if (!metrics) return null;

                                    return (
                                        <tr
                                            key={stock.symbol}
                                            className="border-b hover:bg-accent/50 cursor-pointer transition-colors"
                                            onClick={() => onSelectStock(stock.symbol)}
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarFallback className="text-xs font-semibold">
                                                            {stock.symbol.substring(0, 2)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <span className="font-semibold">{stock.symbol}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-sm">{stock.name}</td>
                                            <td className="px-4 py-3">
                                                <Badge variant="secondary" className="text-xs">
                                                    {stock.sector}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 text-right font-semibold">
                                                ${metrics.price.toFixed(2)}
                                            </td>
                                            <td className={`px-4 py-3 text-right ${metrics.change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                                {metrics.change >= 0 ? '+' : ''}{metrics.change.toFixed(2)}
                                            </td>
                                            <td className={`px-4 py-3 text-right ${metrics.changePercent >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                                <div className="flex items-center justify-end gap-1">
                                                    {metrics.changePercent >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                                                    {metrics.changePercent >= 0 ? '+' : ''}{metrics.changePercent.toFixed(2)}%
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-right text-sm">
                                                {formatNumber(metrics.marketCap)}
                                            </td>
                                            <td className="px-4 py-3 text-right text-sm">
                                                {metrics.peRatio.toFixed(2)}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onSelectStock(stock.symbol);
                                                    }}
                                                >
                                                    Analyze
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            {/* Sector Distribution */}
            <Card>
                <CardHeader>
                    <CardTitle>Sector Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {Object.entries(sectorStats).map(([sector, count]) => {
                            const percentage = (count / stocks.length * 100).toFixed(1);
                            return (
                                <div key={sector}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-medium">{sector}</span>
                                        <span className="text-sm text-muted-foreground">{count} stocks ({percentage}%)</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div
                                            className="bg-primary rounded-full h-2 transition-all"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Performance Summary */}
            <Card>
                <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bestPerformer && (
                            <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950/20">
                                <div className="text-sm text-muted-foreground mb-1">Best Performer</div>
                                <div className="font-semibold text-lg">{bestPerformer.symbol}</div>
                                <div className="text-green-600 dark:text-green-400 font-bold">
                                    +{bestPerformer.changePercent.toFixed(2)}%
                                </div>
                            </div>
                        )}

                        {worstPerformer && (
                            <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-950/20">
                                <div className="text-sm text-muted-foreground mb-1">Worst Performer</div>
                                <div className="font-semibold text-lg">{worstPerformer.symbol}</div>
                                <div className="text-red-600 dark:text-red-400 font-bold">
                                    {worstPerformer.changePercent.toFixed(2)}%
                                </div>
                            </div>
                        )}

                        {highestPE && (
                            <div className="p-4 border rounded-lg">
                                <div className="text-sm text-muted-foreground mb-1">Highest P/E Ratio</div>
                                <div className="font-semibold text-lg">{highestPE.symbol}</div>
                                <div className="font-bold">{highestPE.peRatio.toFixed(2)}</div>
                            </div>
                        )}

                        {largestMarketCap && (
                            <div className="p-4 border rounded-lg">
                                <div className="text-sm text-muted-foreground mb-1">Largest Market Cap</div>
                                <div className="font-semibold text-lg">{largestMarketCap.symbol}</div>
                                <div className="font-bold">{formatNumber(largestMarketCap.marketCap)}</div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
