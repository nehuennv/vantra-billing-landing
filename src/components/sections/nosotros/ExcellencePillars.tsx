import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Cpu, LineChart, HeadphonesIcon } from 'lucide-react';
import { Badge } from '../../ui/Badge';

// Import Modular Visuals
import CertificadaVisual from './visuals/CertificadaVisual';
import ExpertosVisual from './visuals/ExpertosVisual';
import SatisfaccionVisual from './visuals/SatisfaccionVisual';
import SoporteVisual from './visuals/SoporteVisual';

const PILLARS = [
    {
        id: 'certificada',
        title: 'Compañía Certificada',
        description: 'Operamos bajo estrictos estándares globales y normativas vigentes, garantizando seguridad y cumplimiento.',
        icon: <ShieldCheck className="w-6 h-6" />
    },
    {
        id: 'expertos',
        title: 'Expertos en el Rubro',
        description: 'Más de dos décadas de know-how tecnológico resolviendo desafíos complejos para empresas de primer nivel.',
        icon: <Cpu className="w-6 h-6" />
    },
    {
        id: 'satisfaccion',
        title: 'Satisfacción Garantizada',
        description: 'Compromiso inquebrantable con la estabilidad de tus operaciones y la excelencia en cada entregable.',
        icon: <LineChart className="w-6 h-6" />
    },
    {
        id: 'soporte',
        title: 'Soporte al Cliente',
        description: 'Acompañamiento integral 24/7 en cada fase: desde la consultoría inicial hasta el mantenimiento evolutivo.',
        icon: <HeadphonesIcon className="w-6 h-6" />
    }
];

const ExcellencePillars = () => {
    const [activePillar, setActivePillar] = useState(PILLARS[0].id);

    const renderVisual = (id: string) => {
        switch (id) {
            case 'certificada': return <CertificadaVisual />;
            case 'expertos': return <ExpertosVisual />;
            case 'satisfaccion': return <SatisfaccionVisual />;
            case 'soporte': return <SoporteVisual />;
            default: return null;
        }
    };

    return (
        <section className="py-32 relative overflow-hidden bg-white">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
                    <Badge delay={0} className="mb-6 uppercase tracking-[0.2em] text-[10px] bg-slate-50 border-slate-200 text-slate-500 font-bold">
                        Excelencia Operativa
                    </Badge>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-slate-900 tracking-tight leading-[1.05] mb-8"
                    >
                        Los pilares de nuestro <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-cyan-500 to-brand bg-[length:200%_auto] animate-gradient-x underline-offset-8 decoration-brand/20">
                            rendimiento excepcional.
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-lg text-slate-500 font-medium max-w-2xl"
                    >
                        Combinamos rigor técnico, innovación constante y un compromiso inquebrantable con el éxito de cada cliente.
                    </motion.p>
                </div>

                <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-24 items-center">

                    {/* Ventana Visual Dinámica */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full lg:w-7/12 h-[500px] md:h-[650px] relative"
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activePillar}
                                initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full h-full"
                            >
                                {renderVisual(activePillar)}
                            </motion.div>
                        </AnimatePresence>

                        {/* Decorative background glow */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
                    </motion.div>

                    {/* Lista Interactiva de Pilares */}
                    <div className="w-full lg:w-5/12 flex flex-col gap-5">
                        {PILLARS.map((pillar, idx) => {
                            const isActive = activePillar === pillar.id;
                            return (
                                <motion.div
                                    key={pillar.id}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * idx, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    onClick={() => setActivePillar(pillar.id)}
                                    className={`relative cursor-pointer rounded-[2rem] p-8 transition-all duration-500 group ${isActive
                                            ? 'bg-slate-50 border border-slate-200 shadow-sm'
                                            : 'hover:bg-slate-50/50 border border-transparent'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activePillarIndicator"
                                            className="absolute inset-0 border-2 border-brand/20 rounded-[2rem] pointer-events-none"
                                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                        />
                                    )}

                                    <div className="flex gap-8 items-start relative z-10">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${isActive
                                                ? 'bg-white border border-slate-200 text-brand shadow-md scale-110'
                                                : 'bg-slate-100 text-slate-400 group-hover:text-slate-600'
                                            }`}>
                                            {pillar.icon}
                                        </div>
                                        <div className="pt-1">
                                            <h3 className={`text-xl lg:text-2xl font-bold mb-3 transition-colors duration-500 ${isActive ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'
                                                }`}>
                                                {pillar.title}
                                            </h3>
                                            <p className={`text-sm lg:text-base leading-relaxed font-medium transition-colors duration-500 ${isActive ? 'text-slate-600' : 'text-slate-400'
                                                }`}>
                                                {pillar.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Small arrow indicator */}
                                    <div className={`absolute right-8 top-1/2 -translate-y-1/2 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                                        }`}>
                                        <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center shadow-lg shadow-brand/20">
                                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                                <path d="M5 12h14m-7-7l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default ExcellencePillars;

