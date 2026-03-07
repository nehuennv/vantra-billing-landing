import React from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
    Mic, BarChart3, Monitor,
    Headphones, GitBranch, ArrowRight, ShieldCheck, Activity
} from 'lucide-react';
import { useContactStore } from '../store/useContactStore';
import { Badge } from '../components/ui/Badge';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const CALLCENTER_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
    { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
    { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    { id: 'agents', label: 'Cantidad de posiciones / agentes', type: 'text', required: false, placeholder: 'Ej: 50 agentes', width: 'full' },
    {
        id: 'service',
        label: 'Servicio actual *',
        type: 'select',
        required: true,
        options: [
            { value: 'new', label: 'Busco implementar desde cero' },
            { value: 'improve', label: 'Quiero mejorar mi solución actual' },
            { value: 'crm', label: 'Necesito integración con CRM' }
        ],
        width: 'full'
    },
    { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
];
import infraHeroImage from '../img/servicesImages/call-center-hero.webp';

/* ═══════════════════════════════════════════════════════════════════════
   UI COMPONENTS (Light Theme)
   ═══════════════════════════════════════════════════════════════════════ */

export const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(56, 189, 248, 0.1)", ...motionProps }: any) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const opacity = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { currentTarget, clientX, clientY } = e;
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseEnter={() => opacity.set(1)}
            onMouseLeave={() => opacity.set(0)}
            className={`relative overflow-hidden ${className}`}
            {...motionProps}
        >
            <motion.div
                className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-in-out"
                style={{
                    opacity,
                    background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 40%)`
                }}
            />
            {children}
        </motion.div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
/* ═══════════════════════════════════════════════════════════════════════
   CUSTOM VISUALS FOR CALL CENTER FEATURES (LIGHT / FLUID MODE)
   ═══════════════════════════════════════════════════════════════════════ */

// 2. GlobalSuite Recordings - Audio waves / Spectrogram (Rose)
const RecordingsVisual = () => {
    const bars = Array.from({ length: 24 });
    return (
        <div className="absolute inset-0 flex items-center justify-center gap-[5px] overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-rose-200/40 blur-[90px]" />
            <div className="flex items-end gap-[5px] h-32 relative z-10 px-8">
                {bars.map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-2 rounded-t-full bg-gradient-to-t from-rose-500 via-rose-400 to-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.25)]"
                        initial={{ height: 10 }}
                        animate={{ height: [10, 20 + Math.random() * 80, 10] }}
                        transition={{ duration: 1 + Math.random() * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
                    />
                ))}
            </div>
            {/* Horizontal timeline axis */}
            <div className="absolute top-1/2 left-[10%] right-[10%] h-px bg-rose-500/20 mt-16" />
        </div>
    );
};

// 3. GlobalSuite Stats - Animated Bar Chart with Floating Nodes (Emerald)
const StatsVisual = () => {
    const bars = [40, 75, 50, 95, 65, 85];
    return (
        <div className="absolute inset-0 flex items-end justify-between px-10 pb-16 pt-24 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-emerald-200/40 blur-[80px] -z-10" />

            {/* Animated Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between p-10 opacity-20 z-0">
                {[1, 2, 3, 4, 5].map((i) => <div key={i} className="w-full h-px bg-emerald-500 border-dashed border-b" />)}
            </div>

            {/* Dynamic Curve Behind */}
            <svg className="absolute inset-0 w-full h-full p-10 z-0" preserveAspectRatio="none">
                <motion.path
                    d="M 10 90 Q 30 30, 50 60 T 90 20"
                    fill="none"
                    stroke="rgba(16, 185, 129, 0.4)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    animate={{ d: ["M 10 90 Q 30 30, 50 60 T 90 20", "M 10 80 Q 30 50, 50 40 T 90 10", "M 10 90 Q 30 30, 50 60 T 90 20"] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
            </svg>

            {/* 3D-ish Bars */}
            {bars.map((height, i) => (
                <motion.div
                    key={i}
                    className="relative w-8 lg:w-10 bg-gradient-to-t from-emerald-500 via-emerald-400 to-emerald-300 rounded-t-xl shadow-[0_0_20px_rgba(16,185,129,0.2)] z-10"
                    initial={{ height: 0, opacity: 0 }}
                    whileInView={{ height: `${height}%`, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2, margin: "100px" }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                >
                    <div className="absolute inset-0 bg-white/20 rounded-t-xl" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
                </motion.div>
            ))}

            {/* Floating Data Card */}
            <motion.div
                className="absolute top-[15%] right-[10%] bg-white/90 backdrop-blur-xl rounded-2xl border border-emerald-200/80 p-5 shadow-[0_15px_40px_rgba(16,185,129,0.12)] z-20 flex items-center gap-4"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
                <motion.div
                    className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shadow-inner"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                >
                    <BarChart3 size={20} strokeWidth={2} />
                </motion.div>
                <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">Conversión</div>
                    <div className="text-xl font-display font-extrabold text-slate-900">+84.2%</div>
                </div>
            </motion.div>
        </div>
    );
};

// 4. GlobalSuite Switchboard - Isometric Control Panel (Blue)
const SwitchboardVisual = () => (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-blue-200/50 blur-[80px]" />

        {/* Abstract dashboard wireframes in isometric view */}
        <motion.div
            className="relative w-[300px] h-[200px] preserve-3d"
            style={{ transform: 'rotateX(60deg) rotateZ(-45deg)' }}
        >
            {/* Base Grid */}
            <div className="absolute inset-0 border border-blue-300/40 rounded-xl bg-white/60 backdrop-blur-sm shadow-[0_20px_40px_rgba(59,130,246,0.05)]"
                style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}
            />
            {/* Floating Panels */}
            {[
                { w: '40%', h: '30%', t: '10%', l: '10%', z: 40, delay: 0 },
                { w: '30%', h: '30%', t: '10%', l: '60%', z: 60, delay: 0.2 },
                { w: '80%', h: '40%', t: '50%', l: '10%', z: 50, delay: 0.4 },
            ].map((panel, i) => (
                <motion.div
                    key={i}
                    className="absolute border border-blue-300/40 rounded-xl bg-white/90 backdrop-blur-md shadow-[0_20px_40px_rgba(59,130,246,0.15)] flex items-center justify-center overflow-hidden"
                    style={{ width: panel.w, height: panel.h, top: panel.t, left: panel.l, transform: `translateZ(${panel.z}px)` }}
                    animate={{ transform: [`translateZ(${panel.z}px)`, `translateZ(${panel.z + 15}px)`, `translateZ(${panel.z}px)`] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: panel.delay }}
                >
                    <div className="w-1/2 h-1/2 rounded bg-blue-400/20 animate-pulse" />
                </motion.div>
            ))}
            {/* Scanning line */}
            <motion.div
                className="absolute inset-x-0 h-1 bg-blue-400/60 shadow-[0_0_15px_rgba(96,165,250,0.5)]"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ transform: 'translateZ(70px)' }}
            />
        </motion.div>
    </div>
);

const featureSectionsData = [
    {
        label: 'Gestión de Grabaciones',
        title: 'GlobalSuite Recordings',
        description: 'Agregue información útil a sus grabaciones: separe por equipos, asigne banderas, referencias y notas. Convierta automáticamente de WAV a MP3 y mueva a almacenamiento en red vía FTP.',
        bullets: [
            'Informes PDF Interactivos: Exportación para uso offline.',
            'Gestión de Almacenamiento: Conversión WAV a MP3 y FTP.',
            'Políticas de Retención: Eliminación automática programada.'
        ],
        Visual: RecordingsVisual,
        icon: Mic,
        colorClass: 'text-rose-600',
        bgClass: 'bg-rose-50',
        borderClass: 'border-rose-300',
        spotlightColor: 'rgba(225,29,72,0.15)',
    },
    {
        label: 'Estadísticas e Informes',
        title: 'GlobalSuite Stats',
        description: 'Múltiples informes para medir su centro de llamadas y tomar las decisiones correctas. Consultas ultrarrápidas y rastreo de llamadas por eventos y recorrido.',
        bullets: [
            'Métricas Completas: Tráfico, agentes, llamadas y colas.',
            'Consultas Ultrarrápidas: Datos al instante sin uso excesivo de recursos.',
            'Exportación Universal: Todos los informes en Excel, CSV o PDF.'
        ],
        Visual: StatsVisual,
        icon: BarChart3,
        colorClass: 'text-emerald-600',
        bgClass: 'bg-emerald-50',
        borderClass: 'border-emerald-300',
        spotlightColor: 'rgba(16,185,129,0.15)',
    },
    {
        label: 'Supervisión en Tiempo Real',
        title: 'GlobalSuite Switchboard',
        description: 'La torre de control definitiva. Administre extensiones, telefónicas interactivas, realice seguimiento de llamadas por eventos y vea el recorrido exacto de cada interacción.',
        bullets: [
            'Spy and Whisper: Coaching silencioso y asistencia de supervisor.',
            'Gestión Dinámica: Transferencias y control interactivo.',
            'Control Total: Widgets para extensiones, colas y parqueos.'
        ],
        Visual: SwitchboardVisual,
        icon: Monitor,
        colorClass: 'text-blue-600',
        bgClass: 'bg-blue-50',
        borderClass: 'border-blue-300',
        spotlightColor: 'rgba(37,99,235,0.15)',
    }
];

const CallCenter = () => {
    const openModal = useContactStore(s => s.openModal);
    const { scrollYProgress } = useScroll();

    // Parallax effect for hero background
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    const extraFeatures = [
        { icon: Headphones, title: "Coaching Activo", desc: "Funciones avanzadas de Spy & Whisper para auditar y asistir a sus agentes en tiempo real sin interrupciones." },
        { icon: GitBranch, title: "Enrutamiento Inteligente", desc: "Distribución algorítmica de llamadas basada en habilidades (Skills), disponibilidad y horarios comerciales." },
        { icon: ShieldCheck, title: "Alta Disponibilidad", desc: "Clústeres redundantes geográficamente distribuidos para garantizar un uptime del 99.99% en su operación." },
        { icon: Activity, title: "Monitoreo Proactivo", desc: "Alertas automáticas ante degradaciones de servicio o picos de tráfico inusuales en sus troncales." },
    ];

    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>Call Center Command | Vantra Cloud</title>
                <meta name="description" content="Centro de comando en la nube para operaciones de Call Center críticas." />
            </Helmet>

            {/* Global Ambient Dot Background to span entire page */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">

                {/* ──────────── LIGHT HERO (LEFT ALIGNED - LIKE NOSOTROS) ──────────── */}
                <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden ">
                    <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none z-0">
                        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-100/50 via-white/0 to-white/0" />
                    </motion.div>

                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                            {/* Left Text Column */}
                            <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                                <Badge delay={0} className="mb-6">
                                    Infraestructura Crítica
                                </Badge>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                                >
                                    El mejor <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">Call Center</span><br className="hidden lg:block" /> {''}
                                    para grandes volúmenes.
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl"
                                >
                                    Gestión total, visibilidad absoluta. Potenciamos centros de contacto de alta demanda con herramientas de control en tiempo real y latencia cero.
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
                                        Desplegar Plataforma
                                        <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-300 group-hover:text-white" />
                                    </button>
                                </motion.div>
                            </div>

                            {/* Right Image Placeholder Column */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="col-span-1 lg:col-span-5 relative w-full aspect-[4/3] md:aspect-auto h-[300px] md:h-[450px]"
                            >
                                <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero">
                                    <img
                                        src={infraHeroImage}
                                        alt="Infraestructura Call Center"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105"
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ──────────── FLUID STORYTELLING LAYOUT (LIGHT MODE) ──────────── */}
                <section className="relative py-12 md:py-20  ">
                    <div className="max-w-6xl mx-auto px-6 relative z-10">

                        {/* ──────────── INTRO: PLATAFORMA INTEGRAL (CENTERED) ──────────── */}
                        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-32">

                            <Badge delay={0.1} className="mb-4">
                                Plataforma Integral
                            </Badge>

                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.15] mb-6"
                            >
                                Libertad y Flexibilidad
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="text-slate-500 text-base md:text-xl leading-relaxed font-normal mb-10"
                            >
                                Experimente la libertad de operar su Call Center con total facilidad y sin hardware heredado. Instalación rápida, escalabilidad infinita y acceso remoto total desde cualquier lugar del mundo.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="flex flex-wrap justify-center gap-4 text-left w-full"
                            >
                                {[
                                    '100% Cloud Native: Implementación en minutos.',
                                    'Alta Disponibilidad: Arquitectura redundante N+1.',
                                    'Cero Mantenimiento: Olvídese de servidores locales.'
                                ].map((bullet, idx) => (
                                    <div key={idx} className="bg-white/60 backdrop-blur-sm border border-slate-200/60 shadow-sm rounded-full px-5 py-2.5 flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
                                            <svg className="w-3.5 h-3.5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-semibold text-slate-700">{bullet}</span>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* ──────────── REST OF FEATURE GRID ──────────── */}
                        {featureSectionsData.map((s, i) => (
                            <div key={s.label} className="relative min-h-[50vh] lg:min-h-[70vh] flex flex-col justify-center py-12 lg:py-20 group/section">

                                <div className={`flex flex-col-reverse lg:flex-row${i % 2 === 0 ? '' : '-reverse'} items-center gap-10 lg:gap-24 relative z-10`}>

                                    {/* Abstract Visual Container */}
                                    <SpotlightCard
                                        spotlightColor={s.spotlightColor}
                                        className={`w-full md:w-1/2 aspect-square relative flex items-center justify-center bg-white/40 border ${s.borderClass} rounded-[2rem] sm:rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] backdrop-blur-md group-hover/section:border-${s.colorClass.split('-')[1]}-400 group-hover/section:shadow-[0_30px_80px_-15px_${s.spotlightColor}] transition-all duration-700`}
                                        initial={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
                                        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                        viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                    >
                                        <div className="absolute inset-0 z-10 w-full h-full rounded-[3rem] overflow-hidden">
                                            <s.Visual />
                                        </div>
                                        <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/80 to-transparent opacity-0 group-hover/section:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />
                                    </SpotlightCard>

                                    {/* Text Content */}
                                    <motion.div
                                        className="w-full md:w-1/2 space-y-6"
                                        initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                    >
                                        <motion.div
                                            className="flex items-center gap-4 mb-5"
                                            whileHover={{ x: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <div className={`w-14 h-14 rounded-2xl ${s.bgClass} border border-slate-200/50 flex items-center justify-center shadow-inner group-hover/section:scale-110 group-hover/section:shadow-lg transition-all duration-500`}>
                                                <s.icon size={26} className={s.colorClass} strokeWidth={1.8} />
                                            </div>
                                            <span className={`text-sm font-bold uppercase tracking-widest ${s.colorClass}`}>
                                                {s.label}
                                            </span>
                                        </motion.div>

                                        <h3 className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.15]">
                                            {s.title}
                                        </h3>
                                        <p className="text-slate-500 text-lg leading-relaxed font-normal">
                                            {s.description}
                                        </p>

                                        <ul className="space-y-4 pt-4">
                                            {s.bullets.map((b, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    className="flex items-start gap-4 text-slate-700 font-medium group cursor-default"
                                                    initial={{ opacity: 0, y: 10 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                                    transition={{ delay: 0.4 + (idx * 0.1) }}
                                                    whileHover={{ x: 5 }}
                                                >
                                                    <div className={`mt-1.5 min-w-[6px] h-[6px] rounded-full ${s.bgClass} shadow-[0_0_8px_currentColor] ${s.colorClass} transition-all duration-300 group-hover:scale-150 group-hover:bg-current`} />
                                                    <span className="leading-relaxed group-hover:text-slate-900 transition-colors">{b}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </motion.div>

                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ──────────── FLOATING CAPABILITIES GRID (LIGHT MODE) ──────────── */}
                <section className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                            className="text-center mb-20 relative"
                        >
                            <h3 className="text-2xl sm:text-3xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight">
                                Arquitectura de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">Alto Rendimiento</span>
                            </h3>
                            <p className="text-slate-500 mt-6 text-lg md:text-xl max-w-2xl mx-auto font-normal">
                                Diseñado para soportar miles de llamadas concurrentes sin degradación de la calidad de audio ni retrasos en la operatoria.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                            {extraFeatures.map((feat, idx) => (
                                <SpotlightCard
                                    key={idx}
                                    spotlightColor="rgba(14, 165, 233, 0.1)"
                                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                    transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                                    whileHover={{ y: -6 }}
                                    className="group/card relative bg-white/60 backdrop-blur-xl border border-sky-100 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_-12px_rgba(14,165,233,0.12)] hover:border-brand/50 p-6 sm:p-10 lg:p-14 transition-all duration-500 cursor-default"
                                >
                                    {/* Subtler Hover glow effect behind content */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 via-white/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                    <div className="relative z-10">
                                        <motion.div
                                            className="w-16 h-16 rounded-2xl bg-white border border-slate-200/60 text-slate-400 flex items-center justify-center mb-8 shadow-sm group-hover/card:bg-brand group-hover/card:text-white group-hover/card:scale-110 group-hover/card:border-brand group-hover/card:shadow-[0_10px_20px_rgba(14,165,233,0.3)] transition-all duration-500"
                                            animate={{ rotate: [0, 5, -5, 0] }}
                                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                        >
                                            <feat.icon size={28} strokeWidth={1.8} />
                                        </motion.div>
                                        <h4 className="text-2xl font-bold text-slate-900 mb-4 group-hover/card:text-brand transition-colors duration-300">{feat.title}</h4>
                                        <p className="text-slate-500 leading-relaxed font-normal group-hover/card:text-slate-600 transition-colors duration-300">{feat.desc}</p>
                                    </div>
                                </SpotlightCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ──────────── GLOBAL BOTTOM CTA ──────────── */}
                <div className="border-t border-slate-200/60 relative z-20">
                    <BottomCTA
                        badgeText="Optimización Continua"
                        title={
                            <>
                                ¿Listo para escalar <br className="hidden md:block" /> tu{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    call center?
                                </span>
                            </>
                        }
                        description="Contactanos y recibí asesoramiento técnico personalizado. Construyamos la infraestructura de comunicación que tu empresa necesita para maximizar la productividad."
                        buttonText="Hablar con un Especialista"
                        fields={CALLCENTER_FORM_FIELDS}
                    />
                </div>

            </div>
        </main>
    );
};

export default CallCenter;