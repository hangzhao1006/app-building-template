'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';

export default function HeroSection() {
    const scrollToFeatures = () => {
        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative py-20 md:py-32 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary">Professional Market Intelligence</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        Professional Stock Market Analytics for{' '}
                        <span className="text-primary">Smart Investors</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                        Track your portfolio, analyze market trends, and make data-driven investment decisions
                        with real-time charts, technical indicators, and comprehensive market intelligence.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href="/plots">
                            <Button size="lg" className="group">
                                View Portfolio Dashboard
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" onClick={scrollToFeatures}>
                            Explore Features
                        </Button>
                    </div>

                    {/* Visual Element */}
                    <div className="mt-16 relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                        <div className="p-8 rounded-2xl border bg-card/50 backdrop-blur-sm shadow-2xl">
                            {/* Simple chart visualization */}
                            <div className="grid grid-cols-4 gap-2 h-32 items-end">
                                {[65, 85, 45, 95, 75, 55, 90, 70].map((height, i) => (
                                    <div
                                        key={i}
                                        className="bg-gradient-to-t from-primary to-primary/60 rounded-t transition-all hover:opacity-80"
                                        style={{ height: `${height}%` }}
                                    />
                                ))}
                            </div>
                            <div className="mt-4 flex justify-between items-center text-xs text-muted-foreground">
                                <span>Real-time Data</span>
                                <span className="text-green-600 dark:text-green-400 font-semibold">+12.5%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
