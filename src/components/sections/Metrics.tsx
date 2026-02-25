import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import DotGrid from '../ui/DotGrid';
import { Building2, Activity, Clock, Headset } from 'lucide-react';

// ==========================================
// 🧠 1. HELPER: CONTADOR ANIMADO MATEMÁTICO
// ==========================================
interface CounterProps {
    to: number;
    prefix?: string;
    suffix?: string;
}

const AnimatedNumber = ({ to, prefix = "", suffix = "" }: CounterProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (!inView || !ref.current) return;

        let startTimestamp: number;
        const duration = 2000; // 2 segundos de animación

        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Función de easing (easeOutExpo) para que empiece rápido y frene suave
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.floor(easeProgress * to);

            if (ref.current) {
                ref.current.textContent = `${prefix}${current.toLocaleString('en-US')}${suffix}`;
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else if (ref.current) {
                ref.current.textContent = `${prefix}${to.toLocaleString('en-US')}${suffix}`;
            }
        };
        window.requestAnimationFrame(step);
    }, [inView, to, prefix, suffix]);

    return <span ref={ref}>{prefix}0{suffix}</span>;
};

// ==========================================
// 🔦 2. HELPER: TARJETA SPOTLIGHT (RASTREA EL MOUSE)
// ==========================================
const SpotlightCard = ({ children, delay }: { children: React.ReactNode, delay: number }) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay, type: "spring", bounce: 0.3 }}
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            // Cristal blanco ultra pulido
            className="group relative flex flex-col items-center p-8 rounded-[2rem] bg-white/60 backdrop-blur-xl border border-slate-200/60 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(14,165,233,0.1)] transition-all duration-500"
        >
            {/* El resplandor que sigue al mouse */}
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    background: `radial-gradient(500px circle at ${position.x}px ${position.y}px, rgba(14,165,233,0.08), transparent 40%)`,
                }}
            />
            {/* Borde celeste que se ilumina al acercar el mouse */}
            <div
                className="pointer-events-none absolute inset-0 rounded-[2rem] transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    boxShadow: `inset 0 0 0 1px rgba(14,165,233,0.2)`,
                }}
            />
            <div className="relative z-10 flex flex-col items-center text-center w-full">
                {children}
            </div>
        </motion.div>
    );
};

// ==========================================
// 🏗️ 3. COMPONENTE PRINCIPAL
// ==========================================
const Metrics = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            {/* Decorative dot grids */}
            <DotGrid cols={9} rows={5} className="absolute top-8 -right-2" />
            <DotGrid cols={7} rows={4} className="absolute bottom-10 left-4" />

            <div className="relative max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold uppercase tracking-[0.2em] text-brand mb-6">
                        La escala de nuestra red
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                        Números que hablan <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">
                            por sí solos
                        </span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Tarjeta 1: Clientes (+2000 RESTAURADO Y ANIMADO) */}
                    <SpotlightCard delay={0}>
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="p-3.5 rounded-2xl bg-brand/5 text-brand mb-6 ring-1 ring-brand/20"
                        >
                            <Building2 size={28} strokeWidth={1.5} />
                        </motion.div>
                        <span className="text-5xl font-display font-extrabold text-slate-900 mb-2 tabular-nums tracking-tighter">
                            <AnimatedNumber to={2000} prefix="+" />
                        </span>
                        <span className="text-lg font-bold text-slate-800 mb-1">Clientes Corporativos</span>
                        <p className="text-sm text-slate-500 leading-relaxed">Empresas e instituciones que confían en nosotros.</p>
                    </SpotlightCard>

                    {/* Tarjeta 2: Fibra */}
                    <SpotlightCard delay={0.15}>
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="p-3.5 rounded-2xl bg-brand/5 text-brand mb-6 ring-1 ring-brand/20"
                        >
                            <Activity size={28} strokeWidth={1.5} />
                        </motion.div>
                        <span className="text-5xl font-display font-extrabold text-slate-900 mb-2 tracking-tighter">
                            FTTO
                        </span>
                        <span className="text-lg font-bold text-slate-800 mb-1">Enlaces Dedicados</span>
                        <p className="text-sm text-slate-500 leading-relaxed">Fibra directa a la oficina con latencia ultra baja.</p>
                    </SpotlightCard>

                    {/* Tarjeta 3: Años de experiencia (ANIMADO) */}
                    <SpotlightCard delay={0.3}>
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                            className="p-3.5 rounded-2xl bg-brand/5 text-brand mb-6 ring-1 ring-brand/20"
                        >
                            <Clock size={28} strokeWidth={1.5} />
                        </motion.div>
                        <span className="text-5xl font-display font-extrabold text-slate-900 mb-2 tabular-nums tracking-tighter">
                            <AnimatedNumber to={26} suffix=" años" />
                        </span>
                        <span className="text-lg font-bold text-slate-800 mb-1">De Experiencia</span>
                        <p className="text-sm text-slate-500 leading-relaxed">Know-how tecnológico operando desde 1996.</p>
                    </SpotlightCard>

                    {/* Tarjeta 4: Soporte */}
                    <SpotlightCard delay={0.45}>
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                            className="p-3.5 rounded-2xl bg-brand/5 text-brand mb-6 ring-1 ring-brand/20"
                        >
                            <Headset size={28} strokeWidth={1.5} />
                        </motion.div>
                        <span className="text-5xl font-display font-extrabold text-slate-900 mb-2 tracking-tighter">
                            24/7
                        </span>
                        <span className="text-lg font-bold text-slate-800 mb-1">Soporte Técnico</span>
                        <p className="text-sm text-slate-500 leading-relaxed">Expertos disponibles para resolver incidencias.</p>
                    </SpotlightCard>
                </div>
            </div>
        </section>
    );
};

export default Metrics;