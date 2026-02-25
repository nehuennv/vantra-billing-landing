import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
    Layers,
    Zap,
    Network,
    Headset,
    HeartHandshake,
    ShieldCheck,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════════════
   SPOTLIGHT CARD (Agnóstico de color)
   ═══════════════════════════════════════════════════════════════════════ */

const BentoSpotlight = ({
    children,
    delay = 0,
    className = '',
    dark = false,
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
    dark?: boolean;
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const glowColor = dark ? 'rgba(14,165,233,0.15)' : 'rgba(14,165,233,0.06)';
    const borderColor = dark ? 'rgba(14,165,233,0.4)' : 'rgba(14,165,233,0.2)';

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay, type: 'spring', bounce: 0.2 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={`group relative rounded-[2rem] border overflow-hidden transition-all duration-500 flex flex-col ${dark
                ? 'bg-slate-900 border-slate-800 shadow-2xl shadow-brand/5'
                : 'bg-white border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(14,165,233,0.1)]'
                } ${className}`}
        >
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 40%)`,
                }}
            />
            <div
                className="pointer-events-none absolute inset-0 rounded-[2rem] transition-opacity duration-300 z-0"
                style={{ opacity, boxShadow: `inset 0 0 0 1px ${borderColor}` }}
            />
            <div className="relative z-10 flex flex-col h-full w-full">{children}</div>
        </motion.div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

const WhyUs = () => {
    return (
        <section className="py-24 lg:py-32 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="text-center mb-16 lg:mb-20"
                >
                    <span className="inline-block py-1 px-4 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold uppercase tracking-[0.2em] text-brand mb-6">
                        Nuestro Diferencial
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                        Infraestructura seria para empresas <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">
                            que no se detienen.
                        </span>
                    </h2>
                </motion.div>

                {/* ── Bento Grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">

                    {/* ━━━ Card 1: Soluciones (wide — 2 cols) ━━━ */}
                    <BentoSpotlight delay={0} className="md:col-span-2 p-8">
                        <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center ring-1 ring-brand/20 mb-6 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                            <Layers size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Soluciones Integrales</h3>
                        <p className="text-slate-500 text-base leading-relaxed max-w-lg mb-6">
                            Te acompañamos desde el momento cero del proyecto, optimizando la producción en cada etapa de la implementación tecnológica.
                        </p>
                        {/* Step progress bar */}
                        <div className="flex items-center gap-3">
                            {['Diseño', 'Deploy', 'Soporte'].map((step, i) => (
                                <div key={step} className="flex items-center gap-3">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-5 h-5 rounded-full bg-brand/10 text-brand flex items-center justify-center text-[10px] font-bold ring-1 ring-brand/20">{i + 1}</div>
                                        <span className="text-xs font-medium text-slate-500">{step}</span>
                                    </div>
                                    {i < 2 && <div className="w-6 h-px bg-slate-200" />}
                                </div>
                            ))}
                        </div>
                    </BentoSpotlight>

                    {/* ━━━ Card 2: Soporte 24/7 (tall — MOCKUP CELU) ━━━ */}
                    <BentoSpotlight delay={0.1} dark className="md:col-span-1 md:row-span-2 p-2">
                        <div className="w-full h-full rounded-[1.7rem] bg-slate-950 flex flex-col overflow-hidden relative border border-slate-800/80">

                            {/* Dynamic Island */}
                            <div className="absolute top-0 inset-x-0 flex justify-center pt-2.5 z-20">
                                <div className="w-24 h-6 rounded-full bg-black flex items-center justify-between px-2.5 shadow-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                                </div>
                            </div>

                            {/* Header */}
                            <div className="bg-slate-900 px-5 pt-12 pb-4 border-b border-slate-800">
                                <h3 className="text-xl font-display font-bold text-white mb-1">GlobalTech NOC</h3>
                                <p className="text-xs text-slate-400">Monitoreo Activo 24/7</p>
                            </div>

                            {/* Servicios */}
                            <div className="flex-1 px-4 py-4 flex flex-col gap-3 bg-slate-950">
                                {[
                                    { name: 'Fibra Óptica', status: '100% SLA' },
                                    { name: 'Huawei Cloud', status: 'Operativo' },
                                    { name: 'VitalPBX', status: 'Operativo' },
                                ].map((svc, i) => (
                                    <div key={svc.name} className="flex items-center gap-3 bg-slate-900/50 rounded-2xl px-4 py-3 border border-slate-800/50">
                                        <motion.div
                                            className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]"
                                            animate={{ opacity: [1, 0.5, 1] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                                        />
                                        <div className="flex flex-col flex-1">
                                            <span className="text-[13px] font-semibold text-slate-200">{svc.name}</span>
                                            <span className="text-[10px] text-emerald-500">{svc.status}</span>
                                        </div>
                                    </div>
                                ))}

                                <div className="mt-auto px-2 pb-2">
                                    <p className="text-[11px] text-slate-500 leading-relaxed text-center">
                                        Ingenieros listos para accionar ante el primer incidente.
                                    </p>
                                </div>
                            </div>

                            {/* Barra home */}
                            <div className="bg-slate-950 pb-2 pt-1 flex justify-center">
                                <div className="w-1/3 h-1 rounded-full bg-slate-700" />
                            </div>
                        </div>
                    </BentoSpotlight>

                    {/* ━━━ Card 3: Inmediatez ━━━ */}
                    <BentoSpotlight delay={0.2} className="p-8">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center ring-1 ring-amber-500/20 mb-4 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                            <Zap size={20} strokeWidth={2} />
                        </div>
                        <h3 className="text-xl font-display font-bold text-slate-900 mb-2">Inmediatez Operativa</h3>
                        <p className="text-slate-500 text-sm leading-relaxed mb-4">
                            Especialistas dispuestos a solucionar problemas de manera rápida y eficaz.
                        </p>
                        {/* Smooth sliding progress bar */}
                        <div className="w-full h-1 bg-amber-100 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full w-1/3 bg-amber-400 rounded-full"
                                animate={{ x: ['0%', '200%', '0%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        </div>
                    </BentoSpotlight>

                    {/* ━━━ Card 4: Alianzas ━━━ */}
                    <BentoSpotlight delay={0.3} className="p-8">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center ring-1 ring-indigo-500/20 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                            <Network size={20} strokeWidth={2} />
                        </div>
                        <h3 className="text-xl font-display font-bold text-slate-900 mb-2">Alianzas Sólidas</h3>
                        <p className="text-slate-500 text-sm leading-relaxed mb-4">
                            Red de partners tecnológicos de primera línea para soluciones robustas.
                        </p>
                        {/* Static connected nodes */}
                        <div className="flex items-center gap-1">
                            {[0, 1, 2, 3].map((i) => (
                                <React.Fragment key={i}>
                                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                                    {i < 3 && <div className="w-4 h-px bg-indigo-200" />}
                                </React.Fragment>
                            ))}
                        </div>
                    </BentoSpotlight>

                    {/* ━━━ Card 5: Cercanía (wide — 2 cols, gradient) ━━━ */}
                    <BentoSpotlight delay={0.4} className="md:col-span-2 p-8 bg-gradient-to-br from-brand to-cyan-600 border-none shadow-lg shadow-brand/20">
                        <div className="w-12 h-12 rounded-xl bg-white/20 text-white flex items-center justify-center ring-1 ring-white/30 mb-6 backdrop-blur-sm">
                            <HeartHandshake size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-display font-bold text-white mb-3">Cercanía y Orientación</h3>
                        <p className="text-white/80 text-base leading-relaxed max-w-lg">
                            No somos un proveedor más. Escuchamos al cliente y nos integramos como parte de su equipo IT, brindando asistencia humana, rápida y precisa.
                        </p>
                        <HeartHandshake size={200} className="absolute -right-10 -bottom-10 text-white opacity-[0.05] -rotate-12 pointer-events-none" />
                    </BentoSpotlight>

                    {/* ━━━ Card 6: Experiencia ━━━ */}
                    <BentoSpotlight delay={0.5} className="p-8 flex flex-col justify-between">
                        <div>
                            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center ring-1 ring-slate-200 mb-4 group-hover:bg-slate-800 group-hover:text-white transition-colors duration-300">
                                <ShieldCheck size={20} strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-display font-bold text-slate-900 mb-2">Experiencia</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-5">
                                Precisión tecnológica adquirida y perfeccionada año tras año, desde 1996.
                            </p>
                        </div>

                        {/* Looping timeline wave */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-end px-0.5">
                                <span className="text-[10px] font-bold text-slate-400">'96</span>
                                <span className="text-[10px] font-bold text-brand">HOY</span>
                            </div>
                            <div className="flex items-center gap-[3px] w-full">
                                {Array.from({ length: 30 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="flex-1 h-1.5 rounded-full"
                                        style={{ backgroundColor: 'rgb(226,232,240)' }}
                                        animate={{
                                            backgroundColor: [
                                                'rgb(226,232,240)',
                                                'rgb(14,165,233)',
                                                'rgb(226,232,240)',
                                            ],
                                        }}
                                        transition={{
                                            duration: 4,
                                            repeat: Infinity,
                                            delay: i * 0.12,
                                            ease: 'easeInOut',
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </BentoSpotlight>

                </div>
            </div>
        </section>
    );
};

export default WhyUs;