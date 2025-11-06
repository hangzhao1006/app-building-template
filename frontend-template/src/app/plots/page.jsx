'use client'

import { useState } from 'react';
import PortfolioOverview from '@/components/plots/PortfolioOverview';
import StockDashboard from '@/components/plots/StockDashboard';

export default function PlotsPage() {
    const [view, setView] = useState('portfolio'); // 'portfolio' or 'detail'
    const [selectedStock, setSelectedStock] = useState(null);

    const handleSelectStock = (symbol) => {
        setSelectedStock(symbol);
        setView('detail');
    };

    const handleBack = () => {
        setView('portfolio');
        setSelectedStock(null);
    };

    return (
        <div className="container mx-auto px-4 pt-20 pb-12">
            {view === 'portfolio' ? (
                <>
                    <div className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                            Portfolio Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            Track your stock holdings with real-time metrics and insights
                        </p>
                    </div>
                    <PortfolioOverview onSelectStock={handleSelectStock} />
                </>
            ) : (
                <>
                    <div className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                            Stock Analysis
                        </h1>
                        <p className="text-muted-foreground">
                            Detailed technical analysis with interactive charts
                        </p>
                    </div>
                    <StockDashboard initialStock={selectedStock} onBack={handleBack} />
                </>
            )}
        </div>
    );
}
