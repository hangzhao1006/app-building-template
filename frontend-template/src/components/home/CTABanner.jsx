import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTABanner() {
    return (
        <section className="py-20 md:py-24">
            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary/90 to-primary/80 p-12 md:p-16 text-center">
                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0" style={{
                            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                            backgroundSize: '40px 40px'
                        }} />
                    </div>

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                            Ready to Elevate Your Investment Strategy?
                        </h2>
                        <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8">
                            Access professional-grade stock analysis tools and real-time market data today
                        </p>
                        <Link href="/plots">
                            <Button size="lg" variant="secondary" className="group">
                                Open Portfolio Dashboard
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
