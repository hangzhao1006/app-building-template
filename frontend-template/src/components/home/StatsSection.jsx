import { BarChart3, Zap, Calendar, Activity } from 'lucide-react';

const stats = [
    {
        icon: BarChart3,
        value: '8',
        label: 'Major Stocks Tracked',
        suffix: '+'
    },
    {
        icon: Zap,
        value: 'Real-time',
        label: 'Data Updates'
    },
    {
        icon: Calendar,
        value: '4',
        label: 'Time Ranges',
        suffix: '+'
    },
    {
        icon: Activity,
        value: '10',
        label: 'Technical Indicators',
        suffix: '+'
    }
];

export default function StatsSection() {
    return (
        <section className="py-16 md:py-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="text-center p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
                                <Icon className="h-8 w-8 text-primary mx-auto mb-4" />
                                <div className="text-3xl font-bold mb-2">
                                    {stat.value}{stat.suffix}
                                </div>
                                <div className="text-sm text-muted-foreground">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
