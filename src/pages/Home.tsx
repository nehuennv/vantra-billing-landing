import Hero from '../components/sections/Hero';
import TrustMarquee from '../components/sections/TrustMarquee';
import SolutionsShowcase from '../components/sections/SolutionsShowcase';
import Metrics from '../components/sections/Metrics';
import BottomCTA from '../components/sections/BottomCTA';
import WhyUs from '../components/sections/WhyUs';
import InfrastructureGallery from '../components/sections/InfrastructureGallery';

const Home = () => {
    return (
        <main className="relative flex flex-col min-h-screen bg-white">
            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

            <div className="relative z-10 flex flex-col">
                <Hero />
                <TrustMarquee />
                <InfrastructureGallery />
                <SolutionsShowcase />
                <WhyUs />
                <Metrics />
                <BottomCTA />
            </div>
        </main>
    );
};

export default Home;
