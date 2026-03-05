import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Badge } from '../components/ui/Badge';
import { CheckCircle2, Zap, ShieldCheck, TrendingUp, Globe2, Server, TerminalSquare, ArrowRight } from 'lucide-react';
import BottomCTA from '../components/sections/BottomCTA';
import dataCenterImg from '../img/servicesImages/data-center.webp';

/* ═══════════════════════════════════════════════════════════════════════
   CUSTOM VISUALS FOR CONECTIVIDAD FEATURES
   ═══════════════════════════════════════════════════════════════════════ */

// 1. Fase 1: Corporativo - Speed & Dashboard Visual (Cyan/Cyan)
const CorporateDashboardVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none perspective-[1200px] bg-slate-900">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-cyan-500/10 blur-[80px] rounded-full" />

            <div className="relative w-[85%] h-[70%] flex items-center justify-center z-10">
                {/* Dashboard Card */}
                <motion.div
                    className="absolute w-full h-full bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col p-4 z-10 will-change-transform"
                    variants={{
                        rest: { rotateX: 10, rotateY: -10, scale: 0.95 },
                        hover: { rotateX: 0, rotateY: 0, scale: 1.05, boxShadow: "0 20px 60px rgba(6,182,212,0.3), 0 0 0 1px rgba(103,232,249,0.5)" }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                    <div className="flex gap-2 mb-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                    </div>

                    <div className="flex-1 flex gap-4">
                        {/* Speedometer Left */}
                        <div className="w-1/3 border border-slate-700/50 rounded-xl bg-slate-900/50 flex flex-col items-center justify-center relative overflow-hidden">
                            <TrendingUp size={24} className="text-cyan-400 mb-2 opacity-50" />
                            <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mb-1">Simetría</div>
                            <div className="text-2xl font-black text-white">10<span className="text-xs text-cyan-500 ml-1">Gbps</span></div>

                            {/* Scanning line */}
                            <motion.div
                                className="absolute inset-x-0 h-[2px] bg-cyan-400/50 blur-[1px]"
                                variants={{
                                    rest: { top: "-10%", opacity: 0 },
                                    hover: { top: ["-10%", "110%"], opacity: [0, 1, 0], transition: { duration: 2, repeat: Infinity, ease: "linear" } }
                                }}
                            />
                        </div>

                        {/* Right Flow Chart */}
                        <div className="w-2/3 flex flex-col justify-end gap-2 px-2 pb-2">
                            {[40, 65, 45, 80, 55, 95, 100].map((h, i) => (
                                <motion.div
                                    key={i}
                                    className="w-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-sm relative"
                                    variants={{
                                        rest: { width: `${h * 0.5}%` },
                                        hover: { width: `${h}%`, transition: { type: "spring", delay: 0.1 * i } }
                                    }}
                                    style={{ height: '12%' }}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Floating Metrics */}
                <motion.div
                    className="absolute -right-[15%] -bottom-[10%] bg-slate-800 p-3 rounded-xl border border-cyan-500/40 shadow-2xl z-20 flex items-center gap-3 backdrop-blur-md"
                    variants={{
                        rest: { y: 10, opacity: 0, scale: 0.9 },
                        hover: { y: -10, opacity: 1, scale: 1.1, transition: { delay: 0.2 } }
                    }}
                >
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                        <Zap size={14} className="text-emerald-400" />
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Latencia</div>
                        <div className="text-sm font-bold text-white leading-none">0.8 ms</div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

// 2. Fase 2: Proveedores ISP - Server Rack Flow (Brand/Cyan)
const ISPServerVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none bg-slate-900">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand/10 blur-[100px] rounded-full" />

            <div className="relative w-full h-full flex items-center justify-center gap-4 z-10 px-8 py-4 perspective-[1000px]">

                {/* Server Rack */}
                <motion.div
                    className="w-1/2 h-[90%] bg-slate-800/80 backdrop-blur-xl rounded-xl border border-slate-700 shadow-2xl flex flex-col justify-between p-3"
                    variants={{
                        rest: { rotateY: 15, scale: 0.95, x: -10 },
                        hover: { rotateY: 0, scale: 1, x: 0, borderColor: "rgba(14,165,233,0.4)" }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    {[0, 1, 2, 3].map((rack) => (
                        <div key={rack} className="w-full h-[20%] bg-slate-900 border border-slate-700/50 rounded flex items-center px-3 gap-3 relative overflow-hidden">
                            {/* Blinking lights */}
                            <motion.div
                                className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                                variants={{
                                    rest: { opacity: 0.5 },
                                    hover: { opacity: [0.5, 1, 0.5], transition: { duration: 0.8, repeat: Infinity, delay: rack * 0.2 } }
                                }}
                            />
                            <div className="flex gap-1">
                                {[1, 2, 3].map(dl => (
                                    <motion.div
                                        key={dl}
                                        className="w-1 h-3 bg-brand/50 rounded-sm"
                                        variants={{
                                            rest: { opacity: 0.3 },
                                            hover: { opacity: [0.3, 1, 0.3], transition: { duration: 0.5, repeat: Infinity, delay: (rack * 0.1) + (dl * 0.15) } }
                                        }}
                                    />
                                ))}
                            </div>
                            <Server size={14} className="text-slate-600 ml-auto" />
                        </div>
                    ))}
                </motion.div>

                {/* Packet Flow to Globe */}
                <div className="w-1/2 h-full relative flex items-center justify-center">
                    <motion.div
                        className="w-24 h-24 rounded-full bg-slate-800/50 border border-brand/30 flex items-center justify-center relative shadow-[0_0_30px_rgba(37,99,235,0.2)]"
                        variants={{ rest: { scale: 0.9 }, hover: { scale: 1.1 } }}
                    >
                        <Globe2 size={40} className="text-brand opacity-80" />

                        {/* Orbiting ring */}
                        <motion.div
                            className="absolute inset-[-10px] border border-cyan-500/20 rounded-full border-t-cyan-400"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.div>

                    {/* Flying packets */}
                    {[0, 1, 2].map(i => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-0.5 bg-cyan-400 rounded-full blur-[0.5px] shadow-[0_0_10px_#22d3ee]"
                            style={{ top: `${40 + (i * 10)}%`, left: 0 }}
                            variants={{
                                rest: { opacity: 0, x: -20 },
                                hover: { opacity: [0, 1, 0], x: [-10, 80], transition: { duration: 1, repeat: Infinity, delay: i * 0.3 } }
                            }}
                        />
                    ))}
                </div>

            </div>
        </div>
    );
};

// 3. Ventaja Desleal - Visuals (Terminal, Shield, Blueprint)
const TerminalVisual = () => (
    <div className="absolute inset-0 p-6 font-mono text-sm bg-slate-900 rounded-2xl w-full h-full border border-slate-800 overflow-hidden shadow-inner">
        <div className="absolute top-0 left-0 w-full h-8 bg-slate-800/80 flex items-center px-4 gap-2 border-b border-slate-700/50">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-[10px] text-slate-500 tracking-wider">noc_terminal@globaltech</span>
        </div>
        <div className="mt-8 text-emerald-400/90 leading-relaxed font-bold tracking-tight">
            <p className="opacity-70">{'// INICIALIZANDO MONITOREO 24/7'}</p>
            <p className="mt-2 text-sky-400">root@noc:~# check_network_status --all</p>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-slate-300"
            >
                [OK] Enrutamiento dinámico OSPF...
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-slate-300"
            >
                [OK] Latencia BGP: <span className="text-emerald-400">1.2ms</span>
            </motion.p>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-slate-300"
            >
                [OK] Redundancia anillo fibra óptica activada.
            </motion.p>
            <motion.div
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-emerald-400 mt-2"
            />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" />
    </div>
);

const ShieldVisual = () => (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0,transparent_50%)]" />
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-48 h-48 border border-emerald-500/10 rounded-full border-t-emerald-400/30 border-r-emerald-400/10"
        />
        <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute w-32 h-32 border border-emerald-500/20 rounded-full border-b-emerald-400/40"
        />
        <div className="relative z-10 text-emerald-500/30 group-hover:text-emerald-400/60 transition-colors duration-500">
            <ShieldCheck size={80} strokeWidth={1} />
        </div>
    </div>
);

const BlueprintVisual = () => (
    <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.05)_1px,transparent_1px)] bg-[size:20px_20px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* Nodes and Lines */}
        <div className="relative w-full h-full opacity-60">
            <svg viewBox="0 0 400 300" className="w-full h-full">
                <motion.path
                    d="M 100,200 L 200,150 L 300,100"
                    stroke="rgba(34,211,238,0.3)"
                    strokeWidth="1"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                    d="M 100,100 L 200,150 L 300,250"
                    stroke="rgba(34,211,238,0.3)"
                    strokeWidth="1"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                />

                {[
                    { cx: 100, cy: 100 }, { cx: 100, cy: 200 },
                    { cx: 300, cy: 100 }, { cx: 300, cy: 250 }
                ].map((node, i) => (
                    <motion.circle
                        key={i}
                        cx={node.cx}
                        cy={node.cy}
                        r="3"
                        fill="#22d3ee"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 1 + (i * 0.2) }}
                    />
                ))}
            </svg>
        </div>

        {/* Central Core */}
        <motion.div
            className="absolute p-4 rounded-xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-sm z-10 shadow-[0_0_30px_rgba(6,182,212,0.2)]"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 1 }}
        >
            <Server size={32} className="text-cyan-400" />
        </motion.div>
    </div>
);


const Conectividad = () => {
    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>Internet & Datos Corporativos | Globaltech</title>
                <meta name="description" content="Conectividad de alta capacidad para empresas y ISPs. Fibra óptica de baja latencia y uptime garantizado." />
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">
                {/* ──────────── 1. HERO SECTION ──────────── */}
                <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-50/50 via-white/0 to-white/0 -z-10" />

                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                            {/* Hero Text */}
                            <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                                <Badge className="mb-6 bg-slate-50 border-slate-200 text-slate-600">
                                    Internet & Datos
                                </Badge>
                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
                                >
                                    Velocidad que <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">
                                        no conoce límites.
                                    </span>
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl mb-10"
                                >
                                    Redefinimos la conectividad corporativa con un backbone de fibra óptica diseñado para tolerancia a fallos cero, latencia ultra baja y un rendimiento absoluto en todo momento.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="flex flex-col sm:flex-row gap-6"
                                >
                                    <button className="group relative inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_15px_40px_rgba(15,23,42,0.25)] hover:bg-slate-800 transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none">
                                        Agendar Asesoría
                                        <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-300 group-hover:text-white" />
                                    </button>
                                    <button className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-bold shadow-sm hover:bg-slate-50 transition-colors">
                                        Ver especificaciones
                                    </button>
                                </motion.div>
                            </div>

                            {/* Hero Visual */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="col-span-1 lg:col-span-5 relative w-full aspect-[4/3] md:aspect-auto md:h-[450px]"
                            >
                                <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero bg-gradient-to-br from-slate-100 to-cyan-50/30">
                                    <img
                                        src={dataCenterImg}
                                        alt="Infraestructura de centro de datos"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 opacity-90"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/90 to-transparent z-20 flex items-end p-8">
                                        <div className="text-white">
                                            <div className="font-mono text-cyan-400 text-sm mb-2">{'// ESTADO DEL NODO: EN LINEA'}</div>
                                            <div className="text-2xl font-bold">Data Center Nivel IV</div>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </section>

                {/* ──────────── 2. EL ECOSISTEMA GLOBALTECH (Stacking Feature Sections) ──────────── */}
                <section className="relative py-24 mb-10 w-full overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        {/* Section Header */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="text-center mb-16 md:mb-24"
                        >
                            <Badge showPulse={false} className="mb-6 uppercase tracking-[0.2em] text-xs">
                                Ecosistema
                            </Badge>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
                                Dos mundos.{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">
                                    Una infraestructura implacable.
                                </span>
                            </h2>
                            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                                Ya sea que dirijas una corporación global o alimentes tu propia red ISP, adaptamos la tecnología a tu máxima exigencia.
                            </p>
                        </motion.div>

                        {/* Service Rows — Z-Pattern */}
                        <div className="flex flex-col divide-y divide-slate-100">

                            {/* Fase 1: Corporativo */}
                            <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-center py-16 md:py-20">
                                {/* Text Side (Left) */}
                                <motion.div
                                    className="w-full md:w-1/2"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: '-80px' }}
                                    variants={{
                                        hidden: {},
                                        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                                    }}
                                >
                                    <motion.span
                                        variants={{
                                            hidden: { opacity: 0, y: 16 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                                        }}
                                        className="inline-block text-xs font-semibold uppercase tracking-widest text-brand"
                                    >
                                        Fase 1: Corporativo
                                    </motion.span>
                                    <motion.h3
                                        variants={{
                                            hidden: { opacity: 0, y: 16 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                                        }}
                                        className="mt-3 text-3xl font-display font-bold text-slate-900 leading-snug"
                                    >
                                        "Para empresas que consideran el 'tiempo de inactividad' como una palabra prohibida."
                                    </motion.h3>

                                    <motion.ul
                                        variants={{
                                            hidden: {},
                                            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                                        }}
                                        className="mt-8 flex flex-col gap-4"
                                    >
                                        {[
                                            'Velocidad simétrica y estabilidad absoluta.',
                                            'Redundancia y seguridad de datos.',
                                            'Escalabilidad instantánea.'
                                        ].map((b, idx) => (
                                            <motion.li
                                                key={idx}
                                                variants={{
                                                    hidden: { opacity: 0, x: -14 },
                                                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } }
                                                }}
                                                className="flex items-center gap-3 text-slate-700 font-medium"
                                            >
                                                <CheckCircle2 size={20} className="text-brand flex-shrink-0" />
                                                {b}
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </motion.div>

                                {/* Visual Side (Right) */}
                                <motion.div
                                    className="w-full md:w-1/2"
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                                >
                                    <div className="group aspect-[4/3] rounded-[2rem] relative overflow-hidden transition-all duration-500 ease-out shadow-[0_8px_32px_-8px_rgba(14,165,233,0.15)] bg-slate-900/5">
                                        <div className="absolute -inset-px bg-[radial-gradient(600px_circle_at_50%_50%,rgba(14,165,233,0.15),transparent_40%)]" />
                                        <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_0_0_1px_rgba(14,165,233,0.4)] z-[1]" />
                                        <div className="absolute inset-2 md:inset-4 bg-slate-900 rounded-[1.5rem] overflow-hidden z-[2]">
                                            <CorporateDashboardVisual />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Fase 2: Proveedores ISP */}
                            <div className="flex flex-col md:flex-row-reverse gap-12 lg:gap-16 items-center py-16 md:py-20">
                                {/* Text Side (Right) */}
                                <motion.div
                                    className="w-full md:w-1/2"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: '-80px' }}
                                    variants={{
                                        hidden: {},
                                        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                                    }}
                                >
                                    <motion.span
                                        variants={{
                                            hidden: { opacity: 0, y: 16 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                                        }}
                                        className="inline-block text-xs font-semibold uppercase tracking-widest text-brand"
                                    >
                                        Fase 2: Proveedores ISP
                                    </motion.span>
                                    <motion.h3
                                        variants={{
                                            hidden: { opacity: 0, y: 16 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                                        }}
                                        className="mt-3 text-3xl font-display font-bold text-slate-900 leading-snug"
                                    >
                                        "Para ISPs que necesitan un backbone de acero para sostener a sus propios clientes."
                                    </motion.h3>

                                    <motion.ul
                                        variants={{
                                            hidden: {},
                                            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                                        }}
                                        className="mt-8 flex flex-col gap-4"
                                    >
                                        {[
                                            'Conectividad mayorista de alta capacidad.',
                                            'Uptime garantizado. Cero cuellos de botella.',
                                            'Expansión de mercado sin límites físicos.'
                                        ].map((b, idx) => (
                                            <motion.li
                                                key={idx}
                                                variants={{
                                                    hidden: { opacity: 0, x: -14 },
                                                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } }
                                                }}
                                                className="flex items-center gap-3 text-slate-700 font-medium"
                                            >
                                                <CheckCircle2 size={20} className="text-brand flex-shrink-0" />
                                                {b}
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </motion.div>

                                {/* Visual Side (Left) */}
                                <motion.div
                                    className="w-full md:w-1/2"
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                                >
                                    <div className="group aspect-[4/3] rounded-[2rem] relative overflow-hidden transition-all duration-500 ease-out shadow-[0_8px_32px_-8px_rgba(14,165,233,0.15)] bg-slate-900/5">
                                        <div className="absolute -inset-px bg-[radial-gradient(600px_circle_at_50%_50%,rgba(14,165,233,0.15),transparent_40%)]" />
                                        <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_0_0_1px_rgba(14,165,233,0.4)] z-[1]" />
                                        <div className="absolute inset-2 md:inset-4 bg-slate-900 rounded-[1.5rem] overflow-hidden z-[2]">
                                            <ISPServerVisual />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ──────────── 3. LA VENTAJA DESLEAL (Bento Box) ──────────── */}
                <section className="py-24 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="mb-16">
                            <Badge className="mb-4 bg-white border-slate-200 text-slate-600">Por qué somos superiores</Badge>
                            <h2 className="text-4xl font-display font-bold text-slate-900">La Ventaja Desleal</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">

                            {/* Tarjeta 1 (Horizontal) */}
                            <motion.div
                                className="col-span-1 md:col-span-2 lg:col-span-3 bg-white rounded-3xl p-8 border border-slate-200/60 shadow-sm flex flex-col md:flex-row border-opacity-50 hover:shadow-md transition-shadow"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="md:w-1/2 flex flex-col justify-center mb-8 md:mb-0 md:pr-8">
                                    <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6">
                                        <TerminalSquare className="text-cyan-600" size={24} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Soporte Técnico 24/7 de Nivel Experto</h3>
                                    <p className="text-slate-500">Nunca hablas con un bot o un nivel 1. Resolución ultra-rápida y monitoreo proactivo para que tu red nunca duerma.</p>
                                </div>
                                <div className="md:w-1/2 relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
                                    <TerminalVisual />
                                </div>
                            </motion.div>

                            {/* Tarjeta 2 (Cuadrado Vertical) */}
                            <motion.div
                                className="col-span-1 md:col-span-1 lg:col-span-1 min-h-[400px] md:min-h-0 bg-white rounded-3xl p-8 border border-slate-200/60 shadow-sm flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[1]" />
                                <div className="relative z-20 flex-1">
                                    <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
                                        <ShieldCheck className="text-emerald-600" size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-4">Conectividad Inquebrantable</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">Topología en anillo y múltiple redundancia para garantizar uptime continuo sin interrupciones perceptibles.</p>
                                </div>
                                <div className="absolute -bottom-10 -right-10 w-64 h-64 z-10 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                                    <ShieldVisual />
                                </div>
                            </motion.div>

                            {/* Tarjeta 3 (Horizontal en Desktop) */}
                            <motion.div
                                className="col-span-1 md:col-span-1 lg:col-span-2 min-h-[400px] md:min-h-0 bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl flex flex-col lg:flex-row relative overflow-hidden group hover:border-cyan-500/30 transition-colors"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[1]" />

                                <div className="lg:w-1/2 relative z-20 flex flex-col justify-center mb-8 lg:mb-0">
                                    <Badge className="self-start mb-6 bg-cyan-950/50 border-cyan-800 text-cyan-400">Diseño a medida</Badge>
                                    <h3 className="text-2xl font-bold text-white mb-4">Arquitectura Personalizada</h3>
                                    <p className="text-slate-400">Implementamos hardware y enrutamiento específico según los requerimientos únicos de tu operación crítica.</p>
                                </div>

                                <div className="lg:w-1/2 relative z-10 flex items-center justify-center">
                                    <BlueprintVisual />
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </section>

                <BottomCTA />
            </div>
        </main>
    );
};

export default Conectividad;
