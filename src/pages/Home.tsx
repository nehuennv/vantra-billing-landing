import Hero from '../components/sections/Hero';
import TrustMarquee from '../components/sections/TrustMarquee';
import ServicesBento from '../components/sections/ServicesBento';
import Metrics from '../components/sections/Metrics';
import BottomCTA from '../components/sections/BottomCTA';

const Home = () => {
    return (
        <main className="flex flex-col min-h-screen">
            <Hero />
            <TrustMarquee />
            <ServicesBento />
            <Metrics />
            <BottomCTA />
        </main>
    );
};

export default Home;
