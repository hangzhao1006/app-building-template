import { Eye, Search, CheckCircle } from 'lucide-react';

const steps = [
    {
        icon: Eye,
        title: 'Access Dashboard',
        description: 'View your complete portfolio with key metrics, performance summaries, and market insights at a glance.'
    },
    {
        icon: Search,
        title: 'Deep Dive Analysis',
        description: 'Click on any stock to access detailed charts, technical indicators, and historical performance data.'
    },
    {
        icon: CheckCircle,
        title: 'Trade with Confidence',
        description: 'Use professional analytics and real-time data to make informed investment decisions and optimize returns.'
    }
];

export default function HowItWorksSection() {
    return (
        <section className="py-20 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        How It Works
                    </h2>
                    <p className="text-base sm:text-lg text-muted-foreground">
                        Three simple steps to professional stock analysis
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div key={index} className="relative">
                                {/* Connector line (hidden on mobile) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-primary/20 -z-10" />
                                )}

                                <div className="text-center">
                                    {/* Icon circle */}
                                    <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 border-4 border-background mb-6">
                                        <Icon className="h-10 w-10 text-primary" />
                                        {/* Step number */}
                                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                                            {index + 1}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
