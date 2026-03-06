import Hero from '../components/sections/Hero';
import TrustMarquee from '../components/sections/TrustMarquee';
import SolutionsShowcase from '../components/sections/SolutionsShowcase';
import Metrics from '../components/sections/Metrics';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const HOME_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    { id: 'email', label: 'Email', type: 'email', required: false, placeholder: 'tu@correo.com', width: 'full' },
    {
        id: 'interest',
        label: 'Área de Interés *',
        type: 'select',
        required: true,
        options: [
            { value: 'telecom', label: 'Telecomunicaciones y Enlaces' },
            { value: 'it', label: 'Infraestructura IT y Cloud' },
            { value: 'software', label: 'Desarrollo de Software' },
            { value: 'otro', label: 'Desarrollo Personalizado / Otro' }
        ],
        width: 'full'
    },
    { id: 'message', label: 'Mensaje', type: 'textarea', placeholder: '¿En qué te podemos ayudar?', width: 'full' }
];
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
                <BottomCTA fields={HOME_FORM_FIELDS} />
            </div>
        </main>
    );
};

export default Home;
