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
        <section className="py-32 relative overflow-hidden ">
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
                                initial={{ opacity: 0, scale: 0.9, y: 20, filter: 'blur(15px)' }}
                                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, scale: 1.1, y: -20, filter: 'blur(15px)' }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full h-full"
                            >
                                {renderVisual(activePillar)}
                            </motion.div>
                        </AnimatePresence>

                        {/* Decorative background glow */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
                    </motion.div>

                    {/* Lista Interactiva de Pilares */}
                    <div className="w-full lg:w-5/12 flex flex-col gap-4">
                        {PILLARS.map((pillar, idx) => {
                            const isActive = activePillar === pillar.id;
                            return (
                                <motion.div
                                    key={pillar.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: 0.1 * idx,
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1]
                                    }}
                                    onClick={() => setActivePillar(pillar.id)}
                                    className={`relative cursor-pointer rounded-[2rem] p-6 lg:p-8 transition-all duration-500 group overflow-hidden ${isActive
                                        ? 'bg-slate-50 shadow-sm'
                                        : 'hover:bg-slate-50/50'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activePillarIndicator"
                                            className="absolute inset-0 border border-brand/20 rounded-[2rem] pointer-events-none"
                                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                        />
                                    )}

                                    {/* Active background glow */}
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 1.1 }}
                                                className="absolute -right-20 -top-20 w-64 h-64 bg-brand/5 blur-[80px] rounded-full pointer-events-none"
                                            />
                                        )}
                                    </AnimatePresence>

                                    <div className="flex gap-6 lg:gap-8 items-start relative z-10">
                                        <motion.div
                                            animate={{
                                                scale: isActive ? 1.1 : 1,
                                                rotate: isActive ? 5 : 0
                                            }}
                                            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${isActive
                                                ? 'bg-white border border-slate-200 text-brand shadow-md'
                                                : 'bg-slate-100 text-slate-400 group-hover:bg-white group-hover:border-slate-200 group-hover:text-slate-600'
                                                }`}
                                        >
                                            {pillar.icon}
                                        </motion.div>

                                        <div className="pt-1 flex-1">
                                            <h3 className={`text-xl lg:text-2xl font-bold mb-2 transition-colors duration-500 ${isActive ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'
                                                }`}>
                                                {pillar.title}
                                            </h3>

                                            <motion.div
                                                initial={false}
                                                animate={{
                                                    height: isActive ? 'auto' : '0px',
                                                    opacity: isActive ? 1 : 0,
                                                    marginTop: isActive ? 4 : 0
                                                }}
                                                className="overflow-hidden"
                                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                            >
                                                <p className="text-sm lg:text-base leading-relaxed font-medium text-slate-600">
                                                    {pillar.description}
                                                </p>
                                            </motion.div>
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

