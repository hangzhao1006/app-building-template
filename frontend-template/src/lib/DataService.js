import { BASE_API_URL, uuid } from "./Common";
import axios from 'axios';

console.log("BASE_API_URL:", BASE_API_URL)

// Create an axios instance with base configuration
const api = axios.create({
    baseURL: BASE_API_URL
});

// Helper function to generate random stock data
const generateStockData = (symbol, days, basePrice) => {
    const data = [];
    const today = new Date();
    let price = basePrice;

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        // Random price movement
        const changePercent = (Math.random() - 0.48) * 0.05; // Slight upward bias
        price = price * (1 + changePercent);

        const open = price * (1 + (Math.random() - 0.5) * 0.01);
        const close = price * (1 + (Math.random() - 0.5) * 0.01);
        const high = Math.max(open, close) * (1 + Math.random() * 0.02);
        const low = Math.min(open, close) * (1 - Math.random() * 0.02);
        const volume = Math.floor(30000000 + Math.random() * 50000000);

        data.push({
            date: date.toISOString().split('T')[0],
            open: parseFloat(open.toFixed(2)),
            high: parseFloat(high.toFixed(2)),
            low: parseFloat(low.toFixed(2)),
            close: parseFloat(close.toFixed(2)),
            volume: volume
        });
    }

    return data;
};

// Mock stock list
const stockList = [
    { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', basePrice: 175 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', basePrice: 140 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology', basePrice: 380 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer Cyclical', basePrice: 145 },
    { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', basePrice: 245 },
    { symbol: 'META', name: 'Meta Platforms Inc.', sector: 'Technology', basePrice: 335 },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'Financial', basePrice: 155 },
    { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', basePrice: 160 },
    // Chinese stocks
    { symbol: 'BABA', name: 'Alibaba Group', sector: 'E-commerce', basePrice: 85 },
    { symbol: 'JD', name: 'JD.com Inc.', sector: 'E-commerce', basePrice: 35 },
    { symbol: 'BIDU', name: 'Baidu Inc.', sector: 'Technology', basePrice: 115 },
    { symbol: 'PDD', name: 'Pinduoduo Inc.', sector: 'E-commerce', basePrice: 120 },
    { symbol: 'NIO', name: 'NIO Inc.', sector: 'Automotive', basePrice: 8 },
    { symbol: 'TCEHY', name: 'Tencent Holdings', sector: 'Technology', basePrice: 45 }
];

const DataService = {
    Init: function () {
        // Any application initialization logic comes here
    },

    MockAPICall: async function (formData) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock response data
        const mockResults = {
            success: true
        };

        return Promise.resolve({ data: mockResults });
    },

    GetStockList: async function () {
        await new Promise(resolve => setTimeout(resolve, 300));
        return Promise.resolve({
            data: stockList.map(s => ({
                symbol: s.symbol,
                name: s.name,
                sector: s.sector
            }))
        });
    },

    GetStockData: async function (symbol, days = 30) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const stock = stockList.find(s => s.symbol === symbol);
        if (!stock) {
            return Promise.reject({ error: 'Stock not found' });
        }

        const data = generateStockData(symbol, days, stock.basePrice);
        return Promise.resolve({ data });
    },

    GetStockMetrics: async function (symbol) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const stock = stockList.find(s => s.symbol === symbol);
        if (!stock) {
            return Promise.reject({ error: 'Stock not found' });
        }

        const currentPrice = stock.basePrice * (0.95 + Math.random() * 0.1);
        const previousClose = currentPrice * (0.98 + Math.random() * 0.04);
        const change = currentPrice - previousClose;
        const changePercent = (change / previousClose) * 100;

        return Promise.resolve({
            data: {
                symbol: stock.symbol,
                name: stock.name,
                sector: stock.sector,
                price: parseFloat(currentPrice.toFixed(2)),
                change: parseFloat(change.toFixed(2)),
                changePercent: parseFloat(changePercent.toFixed(2)),
                volume: Math.floor(40000000 + Math.random() * 80000000),
                marketCap: Math.floor(currentPrice * (20 + Math.random() * 100) * 1000000000),
                week52High: parseFloat((currentPrice * 1.25).toFixed(2)),
                week52Low: parseFloat((currentPrice * 0.75).toFixed(2)),
                peRatio: parseFloat((15 + Math.random() * 35).toFixed(2)),
                dividendYield: parseFloat((Math.random() * 3).toFixed(2)),
                beta: parseFloat((0.8 + Math.random() * 0.6).toFixed(2))
            }
        });
    },

    GetMovingAverages: async function (symbol) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const stock = stockList.find(s => s.symbol === symbol);
        if (!stock) {
            return Promise.reject({ error: 'Stock not found' });
        }

        const basePrice = stock.basePrice;
        return Promise.resolve({
            data: {
                sma20: parseFloat((basePrice * 0.98).toFixed(2)),
                sma50: parseFloat((basePrice * 0.96).toFixed(2)),
                sma200: parseFloat((basePrice * 0.92).toFixed(2)),
                ema12: parseFloat((basePrice * 0.99).toFixed(2)),
                ema26: parseFloat((basePrice * 0.97).toFixed(2))
            }
        });
    },

    GetTechnicalIndicators: async function (symbol) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const stock = stockList.find(s => s.symbol === symbol);
        if (!stock) {
            return Promise.reject({ error: 'Stock not found' });
        }

        const basePrice = stock.basePrice;
        const rsi = 30 + Math.random() * 40; // RSI between 30-70

        return Promise.resolve({
            data: {
                rsi: parseFloat(rsi.toFixed(2)),
                macd: parseFloat((Math.random() * 5 - 2).toFixed(2)),
                signal: parseFloat((Math.random() * 5 - 2).toFixed(2)),
                histogram: parseFloat((Math.random() * 2 - 1).toFixed(2)),
                bollingerUpper: parseFloat((basePrice * 1.05).toFixed(2)),
                bollingerMiddle: parseFloat(basePrice.toFixed(2)),
                bollingerLower: parseFloat((basePrice * 0.95).toFixed(2))
            }
        });
    }
}

export default DataService;