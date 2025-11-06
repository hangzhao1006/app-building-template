import { PieChart, BarChart3, Activity, TrendingUp, Target, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
    {
        icon: PieChart,
        title: 'Comprehensive Portfolio Tracking',
        description: 'Monitor all your stock holdings in one place with real-time metrics, performance summaries, and sector distribution analysis.'
    },
    {
        icon: BarChart3,
        title: 'Professional-Grade Charts',
        description: 'Analyze stocks with interactive candlestick charts, volume analysis, and customizable time ranges powered by Plotly.'
    },
    {
        icon: Activity,
        title: 'Technical Analysis Tools',
        description: 'Access RSI, MACD, Bollinger Bands, and moving averages to identify trends and trading opportunities.'
    },
    {
        icon: TrendingUp,
        title: 'Live Market Data',
        description: 'Stay updated with real-time stock prices, market cap, P/E ratios, and daily changes across your portfolio.'
    },
    {
        icon: Target,
        title: 'Performance Analytics',
        description: 'Track top performers, identify underperformers, and analyze sector allocation to optimize your investment strategy.'
    },
    {
        icon: Layers,
        title: 'Compare Multiple Stocks',
        description: 'Easily switch between stocks, compare metrics, and analyze different companies within your portfolio.'
    }
];

export default function FeaturesSection() {
    return (
        <section id="features" className="py-20 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Everything You Need for Smart Investing
                    </h2>
                    <p className="text-base sm:text-lg text-muted-foreground">
                        Powerful tools and insights to help you make informed investment decisions
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <CardHeader>
                                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
