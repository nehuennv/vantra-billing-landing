import { useScroll, useTransform } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const CONECTIVIDAD_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
    { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
    { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    { id: 'location', label: 'Ubicación / Dirección', type: 'text', required: false, placeholder: 'Para verificar cobertura', width: 'full' },
    {
        id: 'service_type',
        label: 'Tipo de servicio *',
        type: 'select',
        required: true,
        options: [
            { value: 'dedicado', label: 'Internet Dedicado Corporativo' },
            { value: 'p2p', label: 'Enlace de Datos P2P' },
            { value: 'evento', label: 'Eventos / Internet Temporal' },
            { value: 'otro', label: 'Otro' }
        ],
        width: 'half'
    },
    { id: 'bandwidth', label: 'Ancho de banda estimado', type: 'text', required: false, placeholder: 'Ej: 100 Mbps', width: 'half' },
    { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
];
import HeroSection from '../components/sections/conectividad/HeroSection';
import EcosistemaSection from '../components/sections/conectividad/EcosistemaSection';
import VentajaDeslealSection from '../components/sections/conectividad/VentajaDeslealSection';

// Re-export SpotlightCard for any legacy consumers
export { SpotlightCard } from '../components/ui/MotionSpotlightCard';

const Conectividad = () => {
    const { scrollYProgress } = useScroll();
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>Internet & Datos Corporativos | Globaltech</title>
                <meta name="description" content="Conectividad de alta capacidad para empresas y ISPs. Fibra óptica de baja latencia y uptime garantizado." />
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">
                <HeroSection heroY={heroY} heroOpacity={heroOpacity} />
                <EcosistemaSection />
                <VentajaDeslealSection />
                <BottomCTA fields={CONECTIVIDAD_FORM_FIELDS} />
            </div>
        </main>
    );
};

export default Conectividad;
