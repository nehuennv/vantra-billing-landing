import Hero from '../components/sections/Hero';
import TrustMarquee from '../components/sections/TrustMarquee';
import SolutionsShowcase from '../components/sections/SolutionsShowcase';
import Metrics from '../components/sections/Metrics';
import BottomCTA from '../components/sections/BottomCTA';
import WhyUs from '../components/sections/WhyUs';

const Home = () => {
    return (
        <main className="flex flex-col min-h-screen bg-white">
            <Hero />
            <TrustMarquee />
            <SolutionsShowcase />
            <Metrics />
            <WhyUs />
            <BottomCTA />
        </main>
    );
};

export default Home;
