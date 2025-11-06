import { DollarSign, Building2, Activity, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const metrics = [
    {
        icon: DollarSign,
        title: 'Market Price',
        description: 'Track real-time stock prices and daily changes'
    },
    {
        icon: Building2,
        title: 'Market Cap',
        description: 'Monitor company valuations and trading volumes'
    },
    {
        icon: Activity,
        title: 'P/E Ratios',
        description: 'Analyze valuation metrics and beta coefficients'
    },
    {
        icon: TrendingUp,
        title: 'Technical Indicators',
        description: 'RSI, MACD, Bollinger Bands, and moving averages'
    }
];

export default function MetricsHighlight() {
    return (
        <section className="py-20 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Comprehensive Market Metrics
                    </h2>
                    <p className="text-base sm:text-lg text-muted-foreground">
                        Track the data that matters most for your investment decisions
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {metrics.map((metric, index) => {
                        const Icon = metric.icon;
                        return (
                            <Card key={index} className="text-center hover:shadow-lg transition-all">
                                <CardHeader>
                                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <Icon className="h-8 w-8 text-primary" />
                                    </div>
                                    <CardTitle className="text-lg">{metric.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{metric.description}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
