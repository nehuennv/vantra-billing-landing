import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Cpu, LineChart, HeadphonesIcon, CheckCircle2, Activity, GitCommit, Network } from 'lucide-react';
import { Badge } from '../../ui/Badge';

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

    // Renderer para la interfaz visual hiper premium de la derecha - Estilo Minimalista/Apple
    const renderVisual = (id: string) => {
        switch (id) {
            case 'certificada':
                return (
                    <motion.div
                        key="certificada"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden relative flex flex-col items-center justify-center border border-slate-200/60 shadow-inner"
                    >
                        {/* Minimalist Background Grid */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-40" />

                        <div className="relative z-10 flex flex-col items-center gap-12">
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
                                className="w-32 h-32 bg-white rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center justify-center"
                            >
                                <ShieldCheck className="w-12 h-12 text-slate-800" strokeWidth={1.5} />
                            </motion.div>

                            <div className="flex gap-6">
                                {['ISO 27001', 'SOC 2', 'Tier III'].map((cert, i) => (
                                    <motion.div
                                        key={cert}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                                        className="flex flex-col items-center gap-3"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{cert}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                );
            case 'expertos':
                return (
                    <motion.div
                        key="expertos"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full bg-slate-900 rounded-[2.5rem] overflow-hidden relative flex items-center justify-center shadow-2xl"
                    >
                        {/* Soft Ambient Light */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand/10 blur-[100px] rounded-full pointer-events-none" />

                        <div className="relative z-10 w-full max-w-sm flex flex-col gap-6">
                            {[
                                { title: 'Arquitectura Cloud', icon: <Network className="w-5 h-5" /> },
                                { title: 'Seguridad Perimetral', icon: <ShieldCheck className="w-5 h-5" /> },
                                { title: 'Despliegues Complejos', icon: <GitCommit className="w-5 h-5" /> }
                            ].map((node, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.15, ease: "easeOut" }}
                                    className="w-full bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-700/50 p-5 flex items-center gap-5"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300">
                                        {node.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-base font-semibold text-slate-200">{node.title}</h4>
                                        <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">Status: Mastered</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                );
            case 'satisfaccion':
                return (
                    <motion.div
                        key="satisfaccion"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative border border-slate-200/60 shadow-lg flex flex-col justify-between"
                    >
                        <div className="p-12 z-10">
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-6"
                            >
                                <Activity className="w-4 h-4 text-emerald-500" />
                                <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Métrica Clave</span>
                            </motion.div>
                            <div>
                                <h3 className="text-[4rem] lg:text-[5.5rem] font-display font-bold text-slate-900 leading-none tracking-tighter">
                                    99.9<span className="text-brand">9%</span>
                                </h3>
                                <p className="text-lg font-medium text-slate-500 mt-4">Uptime Histórico Garantizado</p>
                            </div>
                        </div>

                        {/* Minimalist Line Chart */}
                        <div className="w-full h-48 px-10 relative flex items-end">
                            {/* Decorative Grid */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_19px,#f1f5f9_20px)] bg-[size:100%_20px]" />

                            <motion.svg
                                width="100%"
                                height="100%"
                                viewBox="0 0 400 100"
                                preserveAspectRatio="none"
                                className="relative z-10 overflow-visible"
                            >
                                <motion.path
                                    d="M 0 80 Q 50 60 100 70 T 200 40 T 300 30 T 400 10"
                                    fill="none"
                                    stroke="url(#gradient)"
                                    strokeWidth="4"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
                                />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#94a3b8" />
                                        <stop offset="100%" stopColor="#00E5FF" />
                                    </linearGradient>
                                </defs>
                            </motion.svg>
                        </div>
                    </motion.div>
                );
            case 'soporte':
                return (
                    <motion.div
                        key="soporte"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full bg-slate-900 rounded-[2.5rem] overflow-hidden relative flex items-center justify-center shadow-2xl"
                    >
                        <div className="relative z-10 flex flex-col items-center gap-12">
                            <div className="relative">
                                {/* Subtle Ripple */}
                                <motion.div
                                    animate={{ scale: [1, 1.5], opacity: [0.1, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                                    className="absolute inset-0 rounded-full bg-white"
                                />
                                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center z-10 relative shadow-[0_0_40px_rgba(255,255,255,0.1)] border border-slate-100">
                                    <HeadphonesIcon className="w-10 h-10 text-slate-800" strokeWidth={1.5} />
                                </div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-slate-800 border border-slate-700/50 rounded-3xl p-8 w-80 shadow-2xl"
                            >
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-sm font-semibold text-slate-400">Estado NOC</span>
                                    <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-xs font-bold text-emerald-500">Activo</span>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-400">Tiempo de Respuesta</span>
                                            <span className="text-white font-mono">&lt; 15m</span>
                                        </div>
                                        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: "95%" }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                                className="h-full bg-brand rounded-full"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-400">Disponibilidad</span>
                                            <span className="text-white font-mono">24/7/365</span>
                                        </div>
                                        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: "100%" }}
                                                transition={{ duration: 1, delay: 0.6 }}
                                                className="h-full bg-white rounded-full"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                );
        }
    };

    return (
        <section className="py-32 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

                <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
                    <Badge delay={0} className="mb-6 uppercase tracking-[0.2em] text-xs">
                        Excelencia Operativa
                    </Badge>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                    >
                        Los pilares de nuestro <br className="hidden md:block" />
                        rendimiento excepcional.
                    </motion.h2>
                </div>

                <div className="flex flex-col-reverse lg:flex-row gap-8 lg:gap-16 items-center">

                    {/* Ventana Visual Dinámica (Ahora a la izquierda) */}
                    <div className="w-full lg:w-7/12 h-[500px] md:h-[600px] mt-8 lg:mt-0 lg:pr-8">
                        <AnimatePresence mode="wait">
                            {renderVisual(activePillar)}
                        </AnimatePresence>
                    </div>

                    {/* Lista Interactiva de Pilares (Ahora a la derecha) */}
                    <div className="w-full lg:w-5/12 flex flex-col gap-4">
                        {PILLARS.map((pillar) => {
                            const isActive = activePillar === pillar.id;
                            return (
                                <div
                                    key={pillar.id}
                                    onClick={() => setActivePillar(pillar.id)}
                                    className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-300 ${isActive ? 'bg-slate-50 border border-slate-200 shadow-sm' : 'hover:bg-slate-50/50 border border-transparent'}`}
                                >
                                    {/* Indicador Activo (Ahora a la derecha) */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activePillarIndicator"
                                            className="absolute right-0 top-6 bottom-6 w-1 bg-brand rounded-l-md"
                                        />
                                    )}

                                    <div className="flex gap-6 items-start">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${isActive ? 'bg-white border border-slate-200 text-brand shadow-sm' : 'bg-slate-100 text-slate-400'}`}>
                                            {pillar.icon}
                                        </div>
                                        <div>
                                            <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${isActive ? 'text-slate-900' : 'text-slate-500'}`}>
                                                {pillar.title}
                                            </h3>
                                            <p className={`text-sm leading-relaxed font-medium transition-colors duration-300 ${isActive ? 'text-slate-600' : 'text-slate-400'}`}>
                                                {pillar.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default ExcellencePillars;
