import HeroNosotros from '../components/sections/nosotros/HeroNosotros';
import GlobalPresence from '../components/sections/nosotros/GlobalPresence';
import ExcellencePillars from '../components/sections/nosotros/ExcellencePillars';
import MissionVision from '../components/sections/nosotros/MissionVision';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const NOSOTROS_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
    { id: 'company', label: 'Empresa / Institución *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
    { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    {
        id: 'motivo',
        label: 'Motivo de contacto *',
        type: 'select',
        required: true,
        options: [
            { value: 'comercial', label: 'Consulta Comercial' },
            { value: 'alianzas', label: 'Alianzas Estratégicas' },
            { value: 'rrhh', label: 'Sumarse al equipo' },
            { value: 'otro', label: 'Otro' }
        ],
        width: 'full'
    },
    { id: 'message', label: 'Mensaje', type: 'textarea', placeholder: '¿En qué te podemos ayudar?', width: 'full' }
];

const Nosotros = () => {
    return (
        <div className="relative min-h-screen bg-white selection:bg-brand/20 selection:text-brand-dark flex flex-col overflow-hidden">
            <main className="flex-grow relative flex flex-col">
                {/* Global Ambient Dot Background */}
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col">
                    <HeroNosotros />
                    <MissionVision />
                    <ExcellencePillars />
                    <GlobalPresence />

                    {/* BottomCTA con Textos Personalizados para Nosotros */}
                    <BottomCTA
                        badgeText="Hablemos"
                        title={
                            <>
                                ¿Listo para potenciar <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    tu infraestructura?
                                </span>
                            </>
                        }
                        description="Dejanos tus datos y un especialista analizará tus requerimientos para ofrecerte la arquitectura exacta que tu empresa necesita."
                        buttonText="Solicitar atención personalizada"
                        fields={NOSOTROS_FORM_FIELDS}
                    />
                </div>
            </main>
        </div>
    );
};

export default Nosotros;
