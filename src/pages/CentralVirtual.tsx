import { motion, useScroll, useTransform } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
    ArrowRight, LayoutDashboard, Phone, Monitor, Bot,
    SlidersHorizontal, ShieldCheck, CheckCircle2
} from 'lucide-react';
import { useContactStore } from '../store/useContactStore';
import { Badge } from '../components/ui/Badge';
import { SpotlightCard } from '../components/ui/MotionSpotlightCard';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const CENTRALVIRTUAL_FORM_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
    { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
    { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    { id: 'extensions', label: 'Cantidad de internos', type: 'text', required: false, placeholder: 'Ej: 15 internos', width: 'full' },
    {
        id: 'portable',
        label: '¿Tienen números portables? *',
        type: 'select',
        required: true,
        options: [
            { value: 'yes', label: 'Sí' },
            { value: 'no', label: 'No' },
            { value: 'unsure', label: 'No estoy seguro' }
        ],
        width: 'full'
    },
    { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
];
import centralVirtualHeroImg from '../img/servicesImages/central-virtual.webp';

import OficinaInstantaneaVisual from '../components/sections/central-virtual/visuals/OficinaInstantaneaVisual';
import LineaIPVisual from '../components/sections/central-virtual/visuals/LineaIPVisual';
import EquipamientoVisual from '../components/sections/central-virtual/visuals/EquipamientoVisual';

/* ═══════════════════════════════════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

const CentralVirtual = () => {
    const openModal = useContactStore(s => s.openModal);
    const { scrollYProgress } = useScroll();

    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>Central Telefónica Virtual | Globaltech</title>
                <meta name="description" content="Integra y organiza la telefonía de tu empresa utilizando el poder de Internet. Oficina instantánea, ahorro operativo y escalabilidad." />
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">

                {/* ──────────── LIGHT HERO ──────────── */}
                <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden">
                    <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none z-0">
                        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sky-100/50 via-white/0 to-white/0" />
                    </motion.div>

                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                            {/* Left Text Column */}
                            <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                                <Badge delay={0} className="mb-6">
                                    Conectividad Global sin Límites
                                </Badge>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                                >
                                    Central Telefónica Virtual: <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">Tu oficina donde vos estés.</span>
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl"
                                >
                                    Integrá y organizá la telefonía de tu empresa utilizando el poder de Internet. Comunicate desde cualquier lugar, eliminando equipos físicos, mantenimiento complejo y costosas infraestructuras.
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
                                        Solicitar Cotización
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
                                <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero bg-gradient-to-br from-slate-100 to-sky-50">
                                    <img
                                        src={centralVirtualHeroImg}
                                        alt="Central Virtual Telefónica"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 opacity-90"
                                        onError={(e) => { // Fallback to unsplash if missing image
                                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop';
                                        }}
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ──────────── CONSOLIDATED BLOCK: ¿QUÉ ES? (Desafío Físico vs Solución Virtual) ──────────── */}
                <section className="relative py-16 md:py-24 mb-10 w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <SpotlightCard
                            spotlightColor="rgba(14, 165, 233, 0.08)"
                            className="w-full flex flex-col border border-slate-200/80 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_80px_-10px_rgba(14,165,233,0.15)] transition-all duration-500 overflow-hidden group/main"
                        >
                            <div className="flex flex-col lg:flex-row items-stretch">

                                {/* ── LEFT HALF: El Problema Físico (Dark) ── */}
                                <motion.div
                                    className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-slate-900 relative overflow-hidden"
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.7 }}
                                >
                                    <div className="absolute -top-20 -left-20 w-[300px] h-[300px] rounded-full bg-red-500/10 blur-[100px] pointer-events-none" />
                                    <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

                                    <div className="relative z-10">
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5 }}
                                            className="inline-flex items-center gap-2 rounded-full bg-red-500/10 text-red-400 px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-red-500/20 mb-8 self-start"
                                        >
                                            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                                            Telefonía Tradicional
                                        </motion.div>

                                        <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-display font-extrabold text-white leading-[1.1] mb-5 tracking-tight">
                                            Infraestructuras <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Rígidas y Costosas</span>
                                        </h3>

                                        <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-10 max-w-lg">
                                            Instalaciones complejas impiden el crecimiento ágil. Las empresas se enfrentan constantemente a:
                                        </p>

                                        <div className="space-y-4">
                                            {[
                                                'Costosos equipos in-situ que se vuelven obsoletos.',
                                                'Mantenimientos complejos y técnicos presenciales.',
                                                'Inflexibilidad para sumar nuevas líneas rápidamente.',
                                                'Empleados atados a escritorios por cableado físico.'
                                            ].map((bullet, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -15 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                                                    className="flex items-start gap-3.5 group/bullet"
                                                >
                                                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-red-500/15 border border-red-500/20 text-red-400 flex items-center justify-center shrink-0 group-hover/bullet:bg-red-500/25 group-hover/bullet:scale-110 transition-all duration-300">
                                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </div>
                                                    <span className="text-slate-300 font-medium text-sm lg:text-[15px] leading-relaxed group-hover/bullet:text-white transition-colors duration-300">{bullet}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>

                                {/* ── RIGHT HALF: La Solución Cloud (Light) ── */}
                                <motion.div
                                    className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white via-sky-50/30 to-emerald-50/20 relative overflow-hidden"
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.7, delay: 0.15 }}
                                >
                                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand/6 blur-[100px] pointer-events-none" />

                                    <div className="relative z-10">
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.1 }}
                                            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-600 px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-emerald-200 mb-8 self-start shadow-sm"
                                        >
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            Central Virtual
                                        </motion.div>

                                        <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-display font-extrabold text-slate-900 leading-[1.1] mb-5 tracking-tight">
                                            Comunicaciones 100% <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">Cloud VoIP</span>
                                        </h3>

                                        <p className="text-slate-500 text-base lg:text-lg leading-relaxed mb-10 max-w-lg">
                                            Una plataforma web centralizada y aplicaciones VoIP que liberan tu presupuesto y a tu equipo.
                                        </p>

                                        <div className="space-y-4">
                                            {[
                                                'Oficina Instantánea: Activación de extensiones en minutos.',
                                                'Ahorro Operativo radical: Cero equipos que se deprecien.',
                                                'Escalamiento Inteligente: Crece junto a la demanda.',
                                                'Conexión Remota: Aplicaciones para llevar el teléfono en la PC o celular.'
                                            ].map((bullet, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: 15 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                                                    className="flex items-start gap-3.5 group/bullet"
                                                >
                                                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-brand/10 border border-brand/20 text-brand flex items-center justify-center shrink-0 shadow-sm group-hover/bullet:bg-brand group-hover/bullet:text-white group-hover/bullet:scale-110 transitiion-all duration-300">
                                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </div>
                                                    <span className="text-slate-700 font-medium text-sm lg:text-[15px] leading-relaxed group-hover/bullet:text-slate-900 transition-colors duration-300">{bullet}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>

                            </div>
                        </SpotlightCard>
                    </div>
                </section>

                {/* ──────────── Z-PATTERN ECOSYSTEM: FUNCIONES Y ARQUITECTURA ──────────── */}
                <section className="relative py-12 md:py-20">
                    <div className="max-w-6xl mx-auto px-6 relative z-10">

                        {[
                            {
                                label: 'Despliegue Rápido',
                                title: 'Oficina Instantánea',
                                description: 'Despliega nuevas oficinas y suma empleados al sistema telefónico en tiempo récord, sin importar su ubicación geográfica. Solo necesitas acceso a Internet.',
                                bullets: [
                                    'Escalabilidad en segundos sin configuraciones de red complejas.',
                                    'Eliminación total de hardware telefónico en sede.',
                                    'Monitoreo centralizado para toma de decisiones.'
                                ],
                                Visual: OficinaInstantaneaVisual,
                                icon: LayoutDashboard,
                                colorClass: 'text-sky-600',
                                bgClass: 'bg-sky-50',
                                borderClass: 'border-sky-300',
                                spotlightColor: 'rgba(14,165,233,0.15)',
                            },
                            {
                                label: 'Estructura Lógica',
                                title: 'Línea IP y Múltiples Internos',
                                description: 'Una arquitectura diseñada para flexibilidad total. Múltiples llamadas bajo un único número telefónico y numeración jerárquica para tu staff.',
                                bullets: [
                                    'Comunicación interna gratuita mediante código de 3 dígitos (Ej. INT 201).',
                                    'Gestión de Disponibilidad: Función "No Molestar" (DND) inteligente.',
                                    'Correo de Voz a PC: Recibí audios en formatos digitales de inmediato.'
                                ],
                                Visual: LineaIPVisual,
                                icon: Phone,
                                colorClass: 'text-indigo-600',
                                bgClass: 'bg-indigo-50',
                                borderClass: 'border-indigo-300',
                                spotlightColor: 'rgba(99,102,241,0.15)',
                            },
                            {
                                label: 'Flexibilidad de Interfaz',
                                title: 'Equipamiento & Apps Nativas',
                                description: 'Llevá tu oficina en el bolsillo o en el escritorio. El sistema se acopla a lo que tu equipo ya utiliza a diario.',
                                bullets: [
                                    'App PC/Celular: Software nativo de alto rendimiento con listados sincronizados.',
                                    'Teléfonos IP High-End: Compatibilidad con equipos físicos vía Wi-Fi o Cable.',
                                    'Soporte VitalPBX: Interfaz avanzada con tecnología aprobada a nivel Global.'
                                ],
                                Visual: EquipamientoVisual,
                                icon: Monitor,
                                colorClass: 'text-emerald-600',
                                bgClass: 'bg-emerald-50',
                                borderClass: 'border-emerald-300',
                                spotlightColor: 'rgba(16,185,129,0.15)',
                            }
                        ].map((s, i) => (
                            <motion.div
                                key={s.label}
                                className="relative min-h-[50vh] lg:min-h-[70vh] flex flex-col justify-center py-12 lg:py-20 group/section"
                                initial="hidden"
                                whileInView="rest"
                                whileHover="hover"
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                variants={{
                                    hidden: { opacity: 0 },
                                    rest: { opacity: 1 },
                                    hover: { opacity: 1 }
                                }}
                            >
                                <div className={`flex flex-col-reverse lg:flex-row${i % 2 === 0 ? '' : '-reverse'} items-center gap-10 lg:gap-24 relative z-10`}>

                                    <motion.div
                                        className="w-full md:w-1/2 perspective-[1000px] will-change-transform"
                                        variants={{
                                            hidden: { opacity: 0, x: i % 2 === 0 ? -40 : 40, rotateY: i % 2 === 0 ? -10 : 10 },
                                            rest: { opacity: 1, x: 0, rotateY: 0 },
                                            hover: { opacity: 1, x: 0, rotateY: 0 }
                                        }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                    >
                                        <SpotlightCard
                                            spotlightColor={s.spotlightColor}
                                            className={`w-full aspect-[4/3] md:aspect-square relative flex items-center justify-center bg-white/40 border ${s.borderClass} rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] backdrop-blur-md group-hover/section:border-${s.colorClass.split('-')[1]}-400 group-hover/section:shadow-[0_30px_80px_-15px_${s.spotlightColor}] transition-all duration-700`}
                                        >
                                            <div className="absolute inset-0 z-10 w-full h-full rounded-[2rem] overflow-hidden">
                                                <s.Visual />
                                            </div>
                                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/80 to-transparent opacity-0 group-hover/section:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />
                                        </SpotlightCard>
                                    </motion.div>

                                    <motion.div
                                        className="w-full md:w-1/2 space-y-6 will-change-transform"
                                        variants={{
                                            hidden: { opacity: 0, x: i % 2 === 0 ? 40 : -40 },
                                            rest: { opacity: 1, x: 0 },
                                            hover: { opacity: 1, x: 0 }
                                        }}
                                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                    >
                                        <motion.div
                                            className="flex items-center gap-4 mb-5"
                                            variants={{
                                                rest: { x: 0 },
                                                hover: { x: 10 }
                                            }}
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
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ──────────── FUNCIONES AVANZADAS GRID (BENTO MINI) ──────────── */}
                <section className="py-16 md:py-24 relative overflow-hidden ">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                            className="text-center mb-16 relative"
                        >
                            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                                Funcionalidades <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">Avanzadas Incluidas</span>
                            </h3>
                            <p className="mt-4 text-slate-500 text-lg max-w-2xl mx-auto">Herramientas de última generación para una gestión telefónica profesional, sin costos extras.</p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { category: 'Automatización y Routing', icon: Bot, items: ['IVR (Operadora automática)', 'Música en espera', 'Identificador de llamadas'] },
                                { category: 'Gestión de Tráfico', icon: SlidersHorizontal, items: ['Colas de recepción', 'Grupos de anillo', 'Transferencia y Estacionamiento'] },
                                { category: 'Supervisión Activa', icon: ShieldCheck, items: ['Llamada Espía (Monitoreo)', 'Salas de conferencia', 'Intercomunicador y DISA'] }
                            ].map((feat, idx) => (
                                <SpotlightCard
                                    key={idx}
                                    spotlightColor="rgba(14, 165, 233, 0.1)"
                                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                    transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                                    className="group relative flex flex-col bg-white/60 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(14,165,233,0.08)] hover:border-brand/30 p-8 transition-all duration-500"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 text-slate-500 flex items-center justify-center shadow-sm group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:scale-110 transition-all duration-500 mb-6">
                                        <feat.icon size={26} strokeWidth={1.5} />
                                    </div>

                                    <h4 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-brand transition-colors duration-300">
                                        {feat.category}
                                    </h4>

                                    <ul className="space-y-3 z-10 relative">
                                        {feat.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-slate-600 font-medium text-[15px]">
                                                <CheckCircle2 size={16} className="text-brand shrink-0" />
                                                <span className="group-hover:text-slate-900 transition-colors">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </SpotlightCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ──────────── GLOBAL BOTTOM CTA ──────────── */}
                <div className=" relative z-20 ">
                    <BottomCTA
                        badgeText="Proyectos a Medida"
                        title={
                            <>
                                ¿Listo para transformar <br className="hidden md:block" /> tu{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    telefonía corporativa?
                                </span>
                            </>
                        }
                        description="Contactanos y recibí asesoramiento técnico especializado para integrar nuestra Central Virtual. Soluciones de conectividad y telefonía con el respaldo de GlobalTech."
                        buttonText="Quiero Contactar a un Experto"
                        fields={CENTRALVIRTUAL_FORM_FIELDS}
                    />
                </div>

            </div>
        </main>
    );
};

export default CentralVirtual;
