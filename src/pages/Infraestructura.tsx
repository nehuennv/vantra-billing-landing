import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, ShieldCheck, Network, Camera, Wifi, Phone, Code2, Cable, CheckCircle2, Flame, TrendingUp } from 'lucide-react';
import { useContactStore } from '../store/useContactStore';
import { Badge } from '../components/ui/Badge';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const INFRA_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
    { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
    { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    {
        id: 'project_type',
        label: 'Tipo de proyecto *',
        type: 'select',
        required: true,
        options: [
            { value: 'cableado', label: 'Cableado Estructurado' },
            { value: 'fibra', label: 'Fibra Óptica / Tendido' },
            { value: 'datacenter', label: 'Centro de Datos' },
            { value: 'obras', label: 'Obras Civiles / Mástiles' },
            { value: 'otro', label: 'Otro' }
        ],
        width: 'half'
    },
    { id: 'size', label: 'Tamaño estimado / Metros', type: 'text', required: false, placeholder: 'Ej: 1000 mts', width: 'half' },
    { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
];
import infraHeroImage from '../img/servicesImages/infraestructure-hero.png';

/* ═══════════════════════════════════════════════════════════════════════
   UI COMPONENTS (Light Theme)
   ═══════════════════════════════════════════════════════════════════════ */

export const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(14,165,233,0.15)", ...motionProps }: any) => {
    const divRef = React.useRef<HTMLDivElement>(null);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = React.useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <motion.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={`group relative overflow-hidden transition-all duration-500 ${className}`}
            {...motionProps}
        >
            {/* El resplandor que sigue al mouse */}
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
                }}
            />
            {/* Borde sutil que se ilumina al acercar el mouse */}
            <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    boxShadow: `inset 0 0 0 1px ${spotlightColor.replace(/[\d.]+\)$/g, '0.4)')}`,
                }}
            />
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </motion.div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
   CUSTOM VISUALS FOR INFRASTRUCTURE
   ═══════════════════════════════════════════════════════════════════════ */

const CivilWorksVisual = () => (
    <div className="absolute inset-0 bg-slate-900 overflow-hidden flex flex-col items-center justify-center p-8">
        {/* Soft Ambient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.08)_0%,transparent_70%)]" />

        {/* Global Grid */}
        <div
            className="absolute inset-x-0 bottom-0 h-1/2 opacity-[0.1]"
            style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                transform: 'perspective(500px) rotateX(60deg) translateY(50px) scale(2)',
                maskImage: 'linear-gradient(transparent, black 50%, transparent)'
            }}
        />

        {/* Structured Infrastructure Scene (Tower & Fiber) */}
        <div className="relative w-full max-w-sm h-64 flex flex-col items-center justify-end pb-8 z-10">

            {/* Structural Telecom Tower */}
            <div className="relative flex flex-col items-center animate-fade-in-up">
                {/* Floating Label */}
                <div className="absolute -top-10 bg-slate-800/80 backdrop-blur-sm border border-slate-700 px-3 py-1.5 rounded-md text-[10px] font-bold tracking-wider text-sky-400 uppercase whitespace-nowrap hidden sm:block">
                    Torre de Señal
                </div>
                {/* Visual Block (Tower structure via SVG) */}
                <div className="w-24 h-40 bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-t-2xl border-b-0 flex flex-col items-center relative overflow-hidden group z-10">
                    <div className="absolute inset-0 bg-gradient-to-t from-sky-500/10 to-transparent" />

                    {/* Tower SVG Graphic */}
                    <svg viewBox="0 0 100 200" className="w-full h-full text-slate-400 opacity-80 mt-2">
                        {/* Base Legs */}
                        <path d="M 20 200 L 40 40 M 80 200 L 60 40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        {/* Cross Beams */}
                        <path d="M 25 180 L 75 180 M 28 150 L 72 150 M 32 120 L 68 120 M 35 90 L 65 90 M 38 60 L 62 60" stroke="currentColor" strokeWidth="2" />
                        <path d="M 25 180 L 72 150 M 75 180 L 28 150 M 28 150 L 68 120 M 72 150 L 32 120 M 32 120 L 65 90 M 68 120 L 35 90 M 35 90 L 62 60 M 65 90 L 38 60" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                        {/* Antenna Top */}
                        <path d="M 50 40 L 50 10 M 40 20 L 60 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    </svg>

                    {/* Signal Waves */}
                    <div className="absolute top-2 w-full flex justify-center z-20">
                        <Network size={16} className="text-sky-400 absolute z-20 bg-slate-900 rounded-full ring-2 ring-slate-900" />

                        <motion.div
                            className="absolute border border-sky-400 rounded-full opacity-0"
                            animate={{ width: [10, 80], height: [10, 80], opacity: [0.8, 0], top: [-4, -39] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0 }}
                        />
                        <motion.div
                            className="absolute border border-sky-400 rounded-full opacity-0"
                            animate={{ width: [10, 80], height: [10, 80], opacity: [0.8, 0], top: [-4, -39] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1 }}
                        />
                    </div>
                </div>
            </div>

            {/* Fiber Optic Trunk (Connecting Line) going across */}
            <div className="absolute bottom-6 w-full h-1 bg-slate-800 rounded-full overflow-hidden flex items-center shadow-[0_0_10px_rgba(14,165,233,0.2)]">
                <motion.div
                    className="h-full w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-[1px]"
                    animate={{ x: ['-200%', '400%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                />

                {/* Data Packets Overlay */}
                <div className="absolute inset-0 flex justify-between px-10">
                    <motion.div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_white]" animate={{ x: [0, 250], opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} />
                    <motion.div className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_white]" animate={{ x: [0, -250], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} />
                </div>

                {/* Central Integration Node (at base of tower) */}
                <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 border-2 border-cyan-500 rounded-full flex items-center justify-center z-30">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                </div>
            </div>

            {/* Base Shadow under everything */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-4 bg-black/40 blur-md rounded-full" />
        </div>
    </div>
);

/* featureSectionsData moved inline */

const Infraestructura = () => {
    const openModal = useContactStore(s => s.openModal);
    const { scrollYProgress } = useScroll();

    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    const corporateSolutions = [
        { icon: Network, title: "Cableado Estructurado", desc: "Diseño e instalación de redes de datos y voz (Cat 6, 6A y 7) para estaciones de trabajo siempre conectadas y ordenadas." },
        { icon: Cable, title: "Redes y Fibra Óptica", desc: "Instalación interna y externa para garantizar internet de alta velocidad y baja latencia constante." },
        { icon: Wifi, title: "WiFi-Max", desc: "Conectividad inalámbrica de alta densidad (radio de 300m por disp.), ideal para depósitos y oficinas abiertas." },
        { icon: Camera, title: "CCTV y Monitoreo", desc: "Cámaras de seguridad de última generación para control total de su predio en la palma de su mano." },
        { icon: ShieldCheck, title: "Control de Accesos", desc: "Gestión y monitoreo del flujo de personal y vehículos en tiempo real con biometría y proximidad." },
        { icon: Phone, title: "Telefonía IP", desc: "Integración de comunicaciones avanzadas sobre su infraestructura de red corporativa existente." },
        { icon: Flame, title: "Prevención de Incendios", desc: "Detección temprana, testeo de sensores de humo, tuberías y rociadores de alta precisión." },
    ];

    const stats = [
        { value: "24/7", label: "Soporte Técnico inmediato" },
        { value: "7 Meses", label: "Garantía asegurada en instalaciones" },
        { value: "1000+", label: "Empresas con infraestructura optimizada" },
        { value: "R.I.", label: "Avalados por entidades de primer nivel" },
    ];

    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>Infraestructura Globaltech | Soluciones Llave en Mano</title>
                <meta name="description" content="Renovamos las instalaciones de tu empresa. Más de 13 años de experiencia en conectividad y obras civiles en Argentina." />
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">

                {/* ──────────── LIGHT HERO ──────────── */}
                <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden border-b border-slate-200">
                    <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none z-0">
                        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-100/50 via-white/0 to-white/0" />
                    </motion.div>

                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                            {/* Left Text Column */}
                            <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                                <Badge delay={0} className="mb-6">
                                    Soluciones "Llave en Mano"
                                </Badge>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                                >
                                    Telecomunicaciones Rápidas y Fluidas<br className="hidden lg:block" /> para <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">tu Empresa.</span>
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl"
                                >
                                    Renovamos las instalaciones de tu empresa para incrementar su rendimiento. Más de 13 años de experiencia asegurando la conectividad de PYMES, corporaciones e instituciones gubernamentales en Argentina.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="mt-10 flex flex-col sm:flex-row items-center gap-6"
                                >
                                    <button
                                        onClick={() => openModal()}
                                        className="group relative inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_15px_40px_rgba(15,23,42,0.25)] hover:bg-slate-800 transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none"
                                    >
                                        Solicitar Cotización Personalizada
                                        <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-300 group-hover:text-white" />
                                    </button>
                                </motion.div>

                            </div>

                            {/* Right Image Column */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="col-span-1 lg:col-span-5 relative w-full aspect-[4/3] md:aspect-auto h-[300px] md:h-[450px]"
                            >
                                <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero bg-white">
                                    <img
                                        src={infraHeroImage}
                                        alt="Infraestructura Globaltech"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105"
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ──────────── INTRO: PROPUESTA DE VALOR ──────────── */}
                {/* ──────────── INTRO: PROPUESTA DE VALOR ──────────── */}
                <section className="relative py-16 md:py-24 border-t border-slate-100/0">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
                            <Badge delay={0.1} className="mb-4">
                                Propuesta de Valor
                            </Badge>

                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.15] mb-6"
                            >
                                ¿Por qué elegir la infraestructura de Globaltech?
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="text-slate-500 text-lg md:text-xl leading-relaxed font-normal"
                            >
                                La demanda de voz y datos sobre redes IP, las teleconferencias y la necesidad de contenido en tiempo real exigen una base sólida. Nos aseguramos de que su empresa nunca se detenga.
                            </motion.p>
                        </div>

                        {/* Premium Value Props Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: Network,
                                    title: 'Estabilidad Absoluta',
                                    desc: 'Arquitectura de red redundante diseñada específicamente para eliminar tiempos de inactividad disruptivos.'
                                },
                                {
                                    icon: ShieldCheck,
                                    title: 'Seguridad Integral',
                                    desc: 'Protección perimetral y cifrado de datos de extremo a extremo para resguardar su información corporativa crítica.'
                                },
                                {
                                    icon: TrendingUp,
                                    title: 'Máxima Escalabilidad',
                                    desc: 'Infraestructura flexible que crece orgánicamente al mismo ritmo que las operaciones de su negocio.'
                                }
                            ].map((item, idx) => (
                                <SpotlightCard
                                    key={idx}
                                    spotlightColor="rgba(14, 165, 233, 0.1)"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2, margin: "50px" }}
                                    transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
                                    className="group relative flex flex-col bg-white/40 backdrop-blur-md border border-slate-200/60 rounded-3xl p-8 hover:border-brand/30 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(14,165,233,0.08)]"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand/10 to-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-brand/20">
                                        <item.icon size={26} className="text-brand" strokeWidth={1.5} />
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h4>
                                    <p className="text-slate-500 leading-relaxed font-medium">
                                        {item.desc}
                                    </p>

                                    {/* Subtle decorative accent */}
                                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none">
                                        <item.icon size={100} />
                                    </div>
                                </SpotlightCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ──────────── CONSOLIDATED BLOCK: OBRAS CIVILES & STATS ──────────── */}
                <section className="relative py-16 md:py-24 mb-10 w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                    <div className="absolute inset-0  pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <SpotlightCard
                            spotlightColor="rgba(14, 165, 233, 0.12)"
                            className="w-full flex flex-col bg-white/60 backdrop-blur-2xl border border-slate-200/80 rounded-[2rem] sm:rounded-[3rem] shadow-[0_8px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_-10px_rgba(14,165,233,0.12)] transition-all duration-500 overflow-hidden group/main"
                        >
                            {/* TOP HALF: Obras Civiles Content & Visual */}
                            <div className="flex flex-col lg:flex-row items-center gap-12 p-6 sm:p-10 lg:p-16 border-b border-slate-200/50">
                                {/* Text Sidebar */}
                                <motion.div
                                    className="w-full lg:w-1/2 relative z-10"
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <Badge className="mb-6 bg-slate-100 border-slate-200">Obras Civiles y Despliegue</Badge>
                                    <h3 className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.1] mb-6">
                                        Despliegue de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">Infraestructura</span>
                                    </h3>
                                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                        Ejecutamos proyectos de infraestructura pesada con capacidad para abarcar desde complejos industriales hasta despliegues de alcance gubernamental. Gestionamos cada desafío técnico integralmente en terreno.
                                    </p>

                                    <div className="space-y-5">
                                        {[
                                            "Tendido de fibra de larga distancia, canalización e integración.",
                                            "Construcción y mimetización de torres estructurales para telecomunicaciones.",
                                            "Datacenters modulares y edge computing en locaciones remotas."
                                        ].map((bullet, i) => (
                                            <div key={i} className="flex items-start gap-4">
                                                <div className="mt-1 w-6 h-6 rounded-full bg-sky-50 border border-sky-100 text-sky-500 flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover/main:scale-110">
                                                    <CheckCircle2 size={14} strokeWidth={3} />
                                                </div>
                                                <span className="text-slate-700 font-medium">{bullet}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Visual Canvas Container */}
                                <motion.div
                                    className="w-full lg:w-1/2 aspect-square sm:aspect-video lg:aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-slate-200/60 shadow-inner relative bg-slate-100/30"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <CivilWorksVisual />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-slate-900/5 pointer-events-none rounded-[2.5rem] z-20" />
                                </motion.div>
                            </div>

                            {/* BOTTOM HALF: Stats / Excellence Guarantee */}
                            <div className="relative z-10 p-6 sm:p-10 lg:p-16 bg-slate-50/50">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="flex flex-col lg:flex-row items-center lg:items-end justify-between mb-12 gap-6 text-center lg:text-left"
                                >
                                    <div>
                                        <Badge showPulse={false} delay={0} className="mb-4 bg-slate-200/50 border-slate-300 text-slate-600">
                                            Respaldo y Confianza
                                        </Badge>
                                        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                                            Nuestra Garantía de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">Excelencia</span>
                                        </h2>
                                    </div>
                                    <p className="text-slate-500 font-medium max-w-sm">
                                        Números que respaldan nuestra capacidad operativa a nivel nacional.
                                    </p>
                                </motion.div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
                                    {stats.map((stat, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                                            className="flex flex-col items-center lg:items-start text-center lg:text-left py-6 sm:py-0 px-4 group/stat"
                                        >
                                            <div className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 mb-2 tracking-tighter group-hover/stat:scale-105 transition-transform duration-500 drop-shadow-sm origin-left">
                                                {stat.value}
                                            </div>
                                            <div className="text-slate-500 text-sm font-medium leading-relaxed group-hover/stat:text-brand transition-colors duration-300">
                                                {stat.label}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </SpotlightCard>
                    </div>
                </section>

                {/* ──────────── GRID DE SERVICIOS (SOLUCIONES CORPORATIVAS) ──────────── */}
                <section className="py-16 md:py-24 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                            className="text-center mb-16 relative"
                        >
                            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                                Soluciones Corporativas de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">Alto Rendimiento</span>
                            </h3>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                            {corporateSolutions.map((feat, idx) => {
                                const isWide = idx === 0 || idx === 5;
                                const spanClass = isWide ? "lg:col-span-2" : "lg:col-span-1";

                                return (
                                    <SpotlightCard
                                        key={idx}
                                        spotlightColor="rgba(14, 165, 233, 0.15)"
                                        initial={{ opacity: 0, y: 30, scale: 0.97 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                        transition={{ duration: 0.6, delay: (idx % 3) * 0.1, ease: 'easeOut' }}
                                        className={`group relative flex flex-col bg-white/40 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(14,165,233,0.1)] hover:border-brand/30 p-8 transition-all duration-500 overflow-hidden ${spanClass}`}
                                    >
                                        <motion.div
                                            className={`w-14 h-14 rounded-2xl bg-white border border-slate-200 text-slate-500 flex items-center justify-center shadow-sm group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:scale-110 group-hover:shadow-[0_10px_20px_rgba(14,165,233,0.3)] transition-all duration-500 mb-6`}
                                            animate={{ rotate: [0, 5, -5, 0] }}
                                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                        >
                                            <feat.icon size={26} strokeWidth={1.5} />
                                        </motion.div>

                                        <div className="flex flex-col flex-1 z-10 relative">
                                            <h4 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand transition-colors duration-300">
                                                {feat.title}
                                            </h4>
                                            <p className={`text-slate-500 leading-relaxed font-medium group-hover:text-slate-600 transition-colors duration-300 ${isWide ? 'max-w-2xl' : ''}`}>
                                                {feat.desc}
                                            </p>
                                        </div>

                                        {/* Subtle background icon for wide cards */}
                                        {isWide && (
                                            <div className="absolute right-8 bottom-8 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none transform translate-x-4 translate-y-4">
                                                <feat.icon size={120} strokeWidth={1} />
                                            </div>
                                        )}
                                    </SpotlightCard>
                                );
                            })}
                        </div>
                    </div>
                </section>



                {/* ──────────── GLOBAL BOTTOM CTA ──────────── */}
                <div className="border-t border-slate-200/60 relative z-20">
                    <BottomCTA
                        badgeText="Proyectos a Medida"
                        title={
                            <>
                                ¿Listo para revolucionar <br className="hidden md:block" /> tu{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    infraestructura?
                                </span>
                            </>
                        }
                        description="Contactanos y recibí asesoramiento técnico especializado en relevamiento e instalación de redes corporativas."
                        buttonText="Hablar con un Especialista"
                        fields={INFRA_FORM_FIELDS}
                    />
                </div>

            </div>
        </main>
    );
};

export default Infraestructura;
