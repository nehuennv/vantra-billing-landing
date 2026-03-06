import { Helmet } from 'react-helmet-async';
import BottomCTA from '../components/sections/BottomCTA';

import SoporteHero from '../components/sections/soporte-tecnico/SoporteHero';
import ServiciosEspecializados from '../components/sections/soporte-tecnico/ServiciosEspecializados';
import MarcasSoportadas from '../components/sections/soporte-tecnico/MarcasSoportadas';
import DecisionEstrategica from '../components/sections/soporte-tecnico/DecisionEstrategica';
import PlanRenove from '../components/sections/soporte-tecnico/PlanRenove';
import type { FormField } from '../components/sections/BottomCTA';

const SOPORTE_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre *', type: 'text', required: true, placeholder: 'Tu nombre o empresa', width: 'half' },
    { id: 'phone', label: 'Teléfono / WhatsApp *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    { id: 'email', label: 'Email', type: 'email', required: false, placeholder: 'opcional@correo.com', width: 'full' },
    { id: 'marca', label: 'Marca y modelo de la central *', type: 'text', required: true, placeholder: 'Ej: Avaya IP500, Panasonic KX-TES824...', width: 'full' },
    { id: 'internos', label: 'Cantidad de internos / líneas', type: 'text', required: false, placeholder: 'Ej: 10 internos, 2 líneas', width: 'full' },
    {
        id: 'falla',
        label: 'Descripción de la falla *',
        type: 'select',
        required: true,
        options: [
            { value: 'no_enciende', label: 'No enciende' },
            { value: 'no_da_tono', label: 'No da tono' },
            { value: 'falla_preatendedor', label: 'Falla pre atendedor' },
            { value: 'otros', label: 'Otros / Fallas múltiples' }
        ],
        width: 'full'
    },
    {
        id: 'urgencia',
        label: 'Nivel de urgencia *',
        type: 'select',
        required: true,
        options: [
            { value: 'baja', label: 'Baja (Para mantenimiento programado)' },
            { value: 'media', label: 'Media (Afecta parcialmente la operación)' },
            { value: 'critica', label: 'Crítica (Equipo inoperativo / Planta parada)' }
        ],
        width: 'full'
    },
    { id: 'comentarios', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles si es necesario...', width: 'full' }
];

/* ═══════════════════════════════════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

const SoporteTecnico = () => {
    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>Soporte Técnico de Centrales Telefónicas | Globaltech</title>
                <meta name="description" content="Especialistas en reparación, programación y mantenimiento de centrales multimarca. Soporte técnico urgente presencial y remoto." />
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">

                {/* ──────────── LIGHT HERO ──────────── */}
                <SoporteHero />

                {/* ──────────── SERVICIOS TÉCNICOS ESPECIALIZADOS (BENTO GRID) ──────────── */}
                <ServiciosEspecializados />

                {/* ──────────── CONSOLIDATED BLOCK: ¿REPARAR O EVOLUCIONAR? (Desafío Legacy vs Solución IP) ──────────── */}
                <DecisionEstrategica />

                {/* ──────────── MARCAS Y SISTEMAS SOPORTADOS ──────────── */}
                <MarcasSoportadas />


                {/* ──────────── PLAN RENOVE GLOBALTECH ──────────── */}
                <PlanRenove />

                {/* ──────────── GLOBAL BOTTOM CTA ──────────── */}
                <div className="relative z-20">
                    <BottomCTA
                        badgeText="Soporte y Mantenimiento"
                        title={
                            <>
                                ¿Urgencia con tu central? <br className="hidden md:block" /> Hablá con{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    nuestros técnicos
                                </span>
                            </>
                        }
                        description="Estamos listos para evaluar tu equipo in-situ o de manera remota. Garantizamos un diagnóstico rápido y soluciones eficientes."
                        buttonText="Solicitar Soporte Técnico"
                        formTitle="Formulario de Relevamiento Técnico"
                        formSubtitle="Completá estos datos para agilizar el diagnóstico."
                        fields={SOPORTE_FORM_FIELDS}
                    />
                </div>

            </div>
        </main>
    );
};

export default SoporteTecnico;
