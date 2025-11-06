import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import StatsSection from '@/components/home/StatsSection';
import MetricsHighlight from '@/components/home/MetricsHighlight';
import CTABanner from '@/components/home/CTABanner';

export default function Home() {
    return (
        <div className="min-h-screen bg-background">
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection />
            <StatsSection />
            <MetricsHighlight />
            <CTABanner />
        </div>
    );
}
