import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Target, Eye, ArrowRight } from 'lucide-react';
import { Badge } from '../../ui/Badge';

/* ═══════════════════════════════════════════════════════════════════════
   HOOKS & UTILS (Ingeniería para el Spotlight Dinámico)
   ═══════════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════════
   SUB-COMPONENTES (Tarjetas con luz interactiva y fondos vectoriales)
   ═══════════════════════════════════════════════════════════════════════ */

interface StatementCardProps {
    title: string;
    subtitle: string;
    content: React.ReactNode;
    icon: React.ElementType;
    features: string[];
    index: number;
    decorativeText: string;
}

const StatementCard: React.FC<StatementCardProps> = ({ title, subtitle, content, icon: Icon, features, index, decorativeText }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [localMousePos, setLocalMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            setLocalMousePos({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            });
        }
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative w-full bg-white rounded-[2rem] md:rounded-[3rem] border border-slate-200 overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all duration-700"
        >
            {/* ── Spotlight de Fondo (Revela la grilla) ── */}
            <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
                style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(800px circle at ${localMousePos.x}px ${localMousePos.y}px, rgba(14, 165, 233, 0.04), transparent 40%)`,
                }}
            />

            {/* ── Grilla Arquitectónica Invisible (Se ilumina con el hover) ── */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(14, 165, 233, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 165, 233, 0.05) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    maskImage: `radial-gradient(circle at ${localMousePos.x}px ${localMousePos.y}px, black 0%, transparent 50%)`,
                    WebkitMaskImage: `radial-gradient(circle at ${localMousePos.x}px ${localMousePos.y}px, black 0%, transparent 50%)`,
                }}
            />

            <div className="relative z-10 p-6 sm:p-10 lg:p-16 flex flex-col h-full">

                {/* Cabecera de la tarjeta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-brand shadow-sm group-hover:bg-brand group-hover:text-white group-hover:scale-105 group-hover:rotate-3 transition-all duration-500">
                            <Icon size={32} strokeWidth={1.5} />
                        </div>
                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">
                                {subtitle}
                            </span>
                            <h3 className="text-3xl font-display font-bold text-slate-900">
                                {title}
                            </h3>
                        </div>
                    </div>
                    <div className="hidden md:flex text-slate-200 font-display text-5xl lg:text-6xl font-black opacity-20 select-none tracking-tighter">
                        {decorativeText}
                    </div>
                </div>

                {/* Cuerpo del Texto (Tipografía Masiva) */}
                <div className="flex-1 mb-12">
                    {content}
                </div>

                {/* Footer de la tarjeta: Micro-Features */}
                <div className="pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            <span className="text-sm font-semibold text-slate-600">{feature}</span>
                        </div>
                    ))}
                </div>

            </div>
        </motion.div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT: MISSION VISION (STICKY STORYTELLING)
   ═══════════════════════════════════════════════════════════════════════ */

const MissionVision = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Pequeño paralaje para la línea de conexión
    const lineHeight = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="py-24 lg:py-40 relative">

            {/* ── Luces ambientales sutiles ── */}
            <div className="absolute top-0 left-1/4 w-full max-w-[800px] h-[500px] bg-brand/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />

            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                <div className="flex flex-col xl:flex-row gap-16 xl:gap-24">

                    {/* ── COLUMNA IZQUIERDA: Header Pegajoso (Sticky) ── */}
                    <div className="xl:w-1/3 xl:py-16 relative">
                        <div className="xl:sticky xl:top-40 flex flex-col items-start">

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <Badge delay={0} className="mb-6 uppercase tracking-[0.2em] text-xs">
                                    ADN GlobalTech
                                </Badge>

                                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
                                    El norte de <br />
                                    nuestra <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">operación.</span>
                                </h2>

                                <p className="text-base md:text-lg lg:text-xl text-slate-600 leading-relaxed font-medium max-w-md mb-10">
                                    No somos un proveedor transaccional. Construimos tecnología con un propósito claro: ser la base inquebrantable que sostiene el crecimiento de tu empresa.
                                </p>

                                <a
                                    href="#contacto"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-brand text-white font-bold rounded-2xl shadow-lg shadow-brand/20 hover:bg-brand/90 hover:scale-[1.02] transition-all duration-300"
                                >
                                    Contactar ahora
                                    <ArrowRight size={18} className="ml-2" strokeWidth={2.5} />
                                </a>
                            </motion.div>

                        </div>
                    </div>

                    {/* ── COLUMNA DERECHA: El Contenido (Misión y Visión) ── */}
                    <div className="xl:w-2/3 flex flex-col gap-12 relative">

                        {/* Línea conectora vertical (Se dibuja al scrollear) */}
                        <div className="absolute left-8 top-16 bottom-16 w-px bg-slate-200 hidden md:block z-0">
                            <motion.div
                                className="w-full bg-gradient-to-b from-brand to-cyan-400"
                                style={{ height: lineHeight }}
                            />
                        </div>

                        {/* 01. LA MISIÓN */}
                        <StatementCard
                            index={0}
                            title="Misión"
                            subtitle="Lo que hacemos hoy"
                            decorativeText="MISIÓN"
                            icon={Target}
                            features={['Ventajas Competitivas', 'Innovación Tecnológica', 'Soporte de Excelencia']}
                            content={
                                <p className="text-xl sm:text-2xl md:text-[2rem] text-slate-700 leading-snug font-medium">
                                    Desarrollar infraestructura, servicios y soluciones que otorguen ventajas competitivas reales. Priorizamos el <span className="text-brand font-bold bg-brand/5 px-2 py-1 rounded-lg">crecimiento continuo</span> de nuestros clientes a través de la innovación tecnológica y un soporte de excelencia.
                                </p>
                            }
                        />

                        {/* 02. LA VISIÓN */}
                        <StatementCard
                            index={1}
                            title="Visión"
                            subtitle="Hacia dónde vamos"
                            decorativeText="VISIÓN"
                            icon={Eye}
                            features={['Estándar de Calidad', 'Confiabilidad Absoluta', 'Respaldo Tecnológico']}
                            content={
                                <p className="text-xl sm:text-2xl md:text-[2rem] text-slate-700 leading-snug font-medium">
                                    Posicionarnos como el <span className="text-cyan-500 font-bold bg-cyan-500/5 px-2 py-1 rounded-lg">estándar de calidad y servicio</span> en el mundo corporativo. Ser la empresa elegida por brindar absoluta confiabilidad, diferenciación en la gestión y respaldo tecnológico.
                                </p>
                            }
                        />

                    </div>

                </div>
            </div>
        </section>
    );
};

export default MissionVision;