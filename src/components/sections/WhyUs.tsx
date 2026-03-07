import { motion } from 'framer-motion';
import { Layers, Clock, Network, Headset, HeartHandshake, Trophy, CheckCircle2, Server } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';

/* ═══════════════════════════════════════════════════════════════════════
   MICRO-UI COMPONENTS (Ingeniería visual para cada tarjeta)
   ═══════════════════════════════════════════════════════════════════════ */

// 1. UI para "Soluciones" (Flujo de proyecto)
const UISoluciones = () => (
    <div className="flex flex-col gap-4 w-full px-4">
        {[
            { step: 'Fase 0', label: 'Análisis de Requerimientos', status: 'done' },
            { step: 'Fase 1', label: 'Despliegue de Infraestructura', status: 'done' },
            { step: 'Fase 2', label: 'Optimización y Producción', status: 'active' },
        ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 group/step hover:translate-x-2 transition-transform duration-300 cursor-default">
                <div className="relative flex flex-col items-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2, type: "spring" }}
                        className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 bg-white transition-colors duration-300",
                            item.status === 'done' ? "border-sky-500 text-sky-500 group-hover/step:bg-sky-50 group-hover/step:shadow-sm" : "border-sky-200 text-sky-300 group-hover/step:border-sky-400 group-hover/step:text-sky-500 group-hover/step:shadow-sm"
                        )}
                    >
                        {item.status === 'done' ? <CheckCircle2 size={16} /> : <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />}
                    </motion.div>
                    {i !== 2 && <div className="absolute top-8 w-0.5 h-8 bg-sky-100 group-hover/step:bg-sky-300 transition-colors duration-300" />}
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-500/70 transition-colors duration-300 group-hover/step:text-sky-600">{item.step}</span>
                    <span className="text-sm font-semibold text-slate-700 transition-colors duration-300 group-hover/step:text-slate-900">{item.label}</span>
                </div>
            </div>
        ))}
    </div>
);

// 2. UI para "Soporte" (Status Dashboard)
const UISoporte = () => (
    <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-inner transition-colors duration-500 group-hover:bg-sky-50/50 group-hover:border-sky-200/60">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">NOC GlobalTech</span>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full border border-emerald-100 hover:bg-emerald-100 hover:scale-105 transition-all cursor-default shadow-sm hover:shadow-emerald-500/10">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold">ONLINE</span>
            </div>
        </div>
        <div className="space-y-4">
            {['Servidores Core', 'Enlaces Dedicados', 'Sistemas Cloud'].map((lbl, i) => (
                <div key={i} className="flex items-center justify-between group/item hover:bg-white p-2 -mx-2 rounded-lg transition-all duration-300 hover:shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] cursor-default">
                    <div className="flex items-center gap-2.5">
                        <Server size={14} className="text-slate-400 group-hover/item:text-sky-500 transition-colors" />
                        <span className="text-xs font-semibold text-slate-600 group-hover/item:text-slate-900 transition-colors">{lbl}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-sky-600 group-hover/item:scale-110 group-hover/item:text-cyan-600 transition-all origin-right">99.9%</span>
                </div>
            ))}
        </div>
    </div>
);

// 3. UI para "Inmediatez" (Reloj SLA)
const UIInmediatez = () => (
    <div className="relative flex items-center justify-center h-full w-full group/clock cursor-default">
        {/* Circulo animado */}
        <svg width="160" height="160" viewBox="0 0 160 160" className="transform -rotate-90 drop-shadow-md transition-transform duration-700 group-hover/clock:scale-[1.15]">
            <circle cx="80" cy="80" r="70" stroke="#f1f5f9" strokeWidth="8" fill="none" className="transition-colors duration-500 group-hover/clock:stroke-sky-50" />
            <motion.circle
                cx="80" cy="80" r="70"
                stroke="#0ea5e9" strokeWidth="8" fill="none"
                strokeDasharray="440"
                initial={{ strokeDashoffset: 440 }}
                whileInView={{ strokeDashoffset: 40 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
                strokeLinecap="round"
                className="transition-colors duration-500 group-hover/clock:stroke-cyan-400 group-hover/clock:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
            />
        </svg>
        <div className="absolute flex flex-col items-center transition-transform duration-500 group-hover/clock:scale-110">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 group-hover/clock:text-sky-500 transition-colors">SLA RESPUESTA</span>
            <span className="text-4xl font-display font-black text-slate-800 tracking-tighter group-hover/clock:text-slate-900">&lt;15<span className="text-xl text-sky-500 group-hover/clock:text-cyan-500 transition-colors">m</span></span>
        </div>
    </div>
);

// 4. UI para "Alianzas" (Red de Nodos)
const UIAlianzas = () => (
    <div className="relative w-full h-full flex items-center justify-center min-h-[180px] group/network cursor-default">
        {/* Nodo Central */}
        <div className="absolute w-16 h-16 bg-white border border-slate-200 shadow-xl rounded-2xl z-20 flex items-center justify-center transition-all duration-500 group-hover/network:scale-110 group-hover/network:border-sky-300 group-hover/network:shadow-sky-500/20">
            <Network size={24} className="text-sky-500 transition-transform duration-500 group-hover/network:rotate-12" />
        </div>
        {/* Nodos Orbitales */}
        {[0, 120, 240].map((deg, i) => (
            <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                className="absolute w-10 h-10 bg-sky-50 border border-sky-100 rounded-full z-10 flex items-center justify-center shadow-sm transition-all duration-500 group-hover/network:bg-sky-100 group-hover/network:scale-125 group-hover/network:border-sky-300"
                style={{ transform: `rotate(${deg}deg) translateY(-65px) rotate(-${deg}deg)` }}
            >
                <div className="w-4 h-4 bg-sky-200 rounded-full transition-all duration-500 group-hover/network:bg-sky-400 group-hover/network:scale-[1.5]" />
            </motion.div>
        ))}
        {/* Líneas conectoras (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <motion.circle cx="50%" cy="50%" r="65" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="transition-all duration-500 group-hover/network:stroke-sky-300 group-hover/network:scale-110 origin-center" />
        </svg>
    </div>
);

// 5. UI para "Cercanía" (Chat/Integración)
const UICercania = () => (
    <div className="w-full flex flex-col gap-4 group/chat border border-transparent hover:border-sky-100/50 p-4 -m-4 rounded-2xl transition-colors duration-300">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="self-start max-w-[85%] bg-slate-100 text-slate-600 text-xs p-3 rounded-2xl rounded-tl-sm leading-relaxed transition-all duration-300 hover:bg-slate-200 hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-sm cursor-default">
            "Necesitamos escalar el clúster antes del evento de mañana."
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="self-end max-w-[85%] bg-sky-500 text-white text-xs p-3 rounded-2xl rounded-tr-sm leading-relaxed shadow-md shadow-sky-500/20 transition-all duration-300 hover:bg-sky-400 hover:shadow-sky-400/40 hover:scale-[1.03] hover:-translate-y-1 cursor-default group-hover/chat:shadow-lg">
            "Recibido. Asignando un ingeniero al equipo ahora mismo. En 10 minutos lo resolvemos juntos."
        </motion.div>
    </div>
);

// 6. UI para "Experiencia" (Timeline Track)
const UIExperiencia = () => (
    <div className="w-full flex flex-col h-full justify-center group/timeline cursor-default p-4 -mx-4 rounded-2xl hover:bg-slate-50/50 transition-colors duration-500">
        <div className="flex items-end justify-between mb-3 px-1 transition-transform duration-300 group-hover/timeline:-translate-y-1">
            <span className="text-sm font-bold text-slate-400 group-hover/timeline:text-slate-600 transition-colors">1996</span>
            <span className="text-xl font-display font-black text-sky-500 group-hover/timeline:scale-110 group-hover/timeline:text-cyan-500 transition-all origin-right">HOY</span>
        </div>
        <div className="relative h-3 w-full bg-slate-100 rounded-full overflow-hidden transition-all duration-300 group-hover/timeline:h-4 group-hover/timeline:shadow-inner">
            <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-sky-300 to-sky-500 rounded-full relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/timeline:translate-x-[200%] transition-transform duration-[1.5s] ease-in-out" />
            </motion.div>
        </div>
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-4 text-center transition-all duration-300 group-hover/timeline:text-sky-600 group-hover/timeline:tracking-[0.2em]">
            3 DÉCADAS DE PRECISIÓN
        </p>
    </div>
);

/* ═══════════════════════════════════════════════════════════════════════
   DATA & CONFIGURATION
   ═══════════════════════════════════════════════════════════════════════ */

const pillars = [
    {
        title: 'Soluciones Integrales',
        description: 'Ingeniería End-to-End. Diseñamos e implementamos arquitecturas completas, acompañando todo el ciclo de vida de tu infraestructura IT.',
        icon: Layers,
        UI: UISoluciones
    },
    {
        title: 'Soporte Técnico',
        description: 'Monitoreo Proactivo (NOC). Ingenieros de guardia 24/7/365. Detectamos y resolvemos incidentes críticos antes de que afecten tu operación.',
        icon: Headset,
        UI: UISoporte
    },
    {
        title: 'Inmediatez Operativa',
        description: 'SLA de Respuesta estricto. Sin tickets burocráticos ni niveles interminables. Acceso directo a especialistas Nivel 2 y 3 para resoluciones inmediatas.',
        icon: Clock,
        UI: UIInmediatez
    },
    {
        title: 'Alianzas Estratégicas',
        description: 'Partnerships Globales. Somos socios certificados de los principales vendors tecnológicos (Huawei Cloud, Microsoft) para garantizar robustez de clase mundial.',
        icon: Network,
        UI: UIAlianzas
    },
    {
        title: 'Cercanía y Orientación',
        description: 'Extensión de tu gerencia IT. No somos un proveedor transaccional; actuamos como tu socio tecnológico estratégico con consultoría constante y directa.',
        icon: HeartHandshake,
        UI: UICercania
    },
    {
        title: 'Experiencia Comprobada',
        description: 'El know-how tecnológico perfeccionado operando redes críticas desde 1996. Sabemos qué funciona y qué no en entornos de alta demanda.',
        icon: Trophy,
        UI: UIExperiencia
    },
];

/* ═══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT: STICKY STACKING DECK
   ═══════════════════════════════════════════════════════════════════════ */

const WhyUs = () => {
    return (
        <section className="py-24 lg:py-32  relative">

            {/* Ambient Glow */}
            <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-sky-200/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">

                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 md:mb-32"
                >
                    <Badge showPulse={false} className="mb-6 uppercase tracking-[0.2em] text-xs">
                        El Diferencial GlobalTech
                    </Badge>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                        Construido para empresas <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-400">
                            que no se detienen.
                        </span>
                    </h2>
                </motion.div>

                {/* ── Mazo Apilable (Stacking Deck) ── */}
                {/* La magia está acá: flex-col + gap gigante.
                    Al darle 'sticky' a cada hijo y un 'top' calculado, se superponen al scrollear,
                    dejando a la vista la barra superior de cada tarjeta.
                */}
                <div className="flex flex-col gap-12 pb-[10vh]">
                    {pillars.map((pillar, index) => {
                        const Icon = pillar.icon;
                        const MicroUI = pillar.UI;

                        // Cálculo para que cada tarjeta se fije un poquito más abajo que la anterior.
                        // Ajustado para móvil para evitar solapamiento excesivo.
                        const stickyTop = `calc(8vh + ${index * 48}px)`;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
                                className="sticky w-full"
                                style={{ top: stickyTop, zIndex: index }}
                            >
                                {/* La Tarjeta en sí: Blanco inmaculado, sombras profundas, bordes refinados.
                                */}
                                <div className="group bg-white rounded-[2rem] border border-slate-200/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] hover:border-sky-300 hover:shadow-[0_30px_80px_-15px_rgba(14,165,233,0.15)] transition-all duration-500 overflow-hidden flex flex-col relative hover:-translate-y-1">

                                    {/* Barra de Índice (Lo que queda visible al apilarse) */}
                                    <div className="h-14 bg-slate-50/50 backdrop-blur-md border-b border-slate-100 transition-colors duration-500 group-hover:bg-sky-50/50 flex items-center px-6 md:px-10 shrink-0">
                                        <div className="flex items-center gap-4">
                                            <span className="text-sky-500 font-mono font-bold text-sm transition-transform duration-300 group-hover:scale-110">
                                                0{index + 1}
                                            </span>
                                            <div className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-sky-400 transition-colors duration-300" />
                                            <span className="text-slate-500 text-xs font-bold uppercase tracking-[0.15em] group-hover:text-slate-800 transition-colors duration-300">
                                                {pillar.title}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Cuerpo de la Tarjeta (Grid 2 columnas en Desktop) */}
                                    <div className="p-6 md:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 min-h-[300px] md:min-h-[340px] items-center">

                                        {/* Izquierda: Texto Principal */}
                                        <div className="md:col-span-7 flex flex-col">
                                            <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-500 flex items-center justify-center mb-8 border border-sky-100/50 shadow-inner group-hover:bg-sky-500 group-hover:text-white group-hover:scale-110 group-hover:shadow-sky-500/30 group-hover:shadow-lg transition-all duration-500">
                                                <Icon size={32} strokeWidth={1.5} className="transition-colors duration-500" />
                                            </div>
                                            <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-5 leading-tight group-hover:text-sky-950 transition-colors duration-300">
                                                {pillar.title}
                                            </h3>
                                            <p className="text-lg text-slate-600 leading-relaxed max-w-lg group-hover:text-slate-800 transition-colors duration-300">
                                                {pillar.description}
                                            </p>
                                        </div>

                                        {/* Derecha: Sub-contenedor de Micro-UI Dinámica */}
                                        <div className="md:col-span-5 flex items-center justify-center h-full min-h-[180px] md:min-h-[220px]">
                                            <div className="w-full max-w-sm h-full flex items-center justify-center">
                                                <MicroUI />
                                            </div>
                                        </div>

                                    </div>

                                    {/* Resplandor interno de la tarjeta */}
                                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-50 rounded-full blur-[100px] pointer-events-none -z-10" />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default WhyUs;