import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Cloud, PhoneCall, Server, CheckCircle2, ArrowUpRight } from 'lucide-react';
import DotGrid from '../ui/DotGrid';
import { Badge } from '../ui/Badge';

/* ═══════════════════════════════════════════════════════════════════════
   AMBIENT VISUAL ILLUSTRATIONS
   ───────────────────────────────────────────────────────────────────────
   Each service gets a unique, thematic, self-animated illustration.
   – Pure Framer Motion + CSS gradients (no Canvas, no mouse tracking)
   – GPU-optimized: only transform & opacity are animated
   – Beautiful ambient motion that loops forever
   ═══════════════════════════════════════════════════════════════════════ */

const ease = [0.25, 0.46, 0.45, 0.94] as const;

// Shared floating keyframes generator
const float = (y: number, dur: number, delay = 0) => ({
    y: [0, y, 0],
    transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' as const, delay },
});

/** ── 1. Conectividad: Abstract Energy Flow & Nodes ─────────────────
 *  A cleaner, more abstract representation of connectivity.
 *  Uses sweeping energy lines and floating data nodes that orbit
 *  the central icon instead of clashing with it.
 */
const ConnectivityVisual = () => {
    // We'll create a few sweeping SVG curved paths and some floating "data dots"
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full bg-sky-500/[0.08] blur-[80px]" />

            {/* Orbital Rings representing coverage/range */}
            {[1, 2, 3].map((ring) => (
                <div
                    key={`ring-${ring}`}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/10"
                    style={{
                        width: `${ring * 35}%`,
                        height: `${ring * 35}%`,
                    }}
                />
            ))}

            {/* Abstract Energy Waves (SVG Paths crossing the background) */}
            <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 300"
                preserveAspectRatio="none"
                fill="none"
            >
                <defs>
                    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(14, 165, 233, 0)" />
                        <stop offset="50%" stopColor="rgba(14, 165, 233, 0.4)" />
                        <stop offset="100%" stopColor="rgba(14, 165, 233, 0)" />
                    </linearGradient>
                </defs>
                {/* Wave 1 (Top left to bottom right emphasis) */}
                <motion.path
                    d="M-50,100 C150,50 250,250 450,200"
                    stroke="url(#waveGrad)"
                    strokeWidth="2"
                    fill="none"
                    animate={{
                        d: [
                            "M-50,100 C150,50 250,250 450,200",
                            "M-50,120 C180,20 220,280 450,180",
                            "M-50,100 C150,50 250,250 450,200"
                        ]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Wave 2 (Bottom left to top right emphasis) */}
                <motion.path
                    d="M-50,250 C100,280 300,50 450,80"
                    stroke="url(#waveGrad)"
                    strokeWidth="1.5"
                    fill="none"
                    animate={{
                        d: [
                            "M-50,250 C100,280 300,50 450,80",
                            "M-50,230 C150,290 250,30 450,100",
                            "M-50,250 C100,280 300,50 450,80"
                        ]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
            </svg>

            {/* Orbiting Data Nodes */}
            {[
                { size: 6, dur: 4, delay: 0, x: -35, y: -40 },
                { size: 4, dur: 3.5, delay: 0.5, x: 40, y: -25 },
                { size: 8, dur: 4.5, delay: 1, x: 30, y: 35 },
                { size: 5, dur: 4, delay: 1.5, x: -25, y: 30 },
            ].map((node, i) => (
                <motion.div
                    key={`node-${i}`}
                    className="absolute bg-sky-400 rounded-full shadow-[0_0_12px_rgba(14,165,233,0.6)]"
                    style={{
                        width: node.size,
                        height: node.size,
                        left: `calc(50% + ${node.x}%)`,
                        top: `calc(50% + ${node.y}%)`,
                    }}
                    animate={{
                        y: [0, -15, 0],
                        opacity: [0.3, 0.8, 0.3],
                        scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{
                        duration: node.dur,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: node.delay
                    }}
                />
            ))}

            {/* Corner geometric accents (to give it a technical framing) */}
            <div className="absolute top-[10%] left-[10%] w-8 h-8 border-t-2 border-l-2 border-sky-500/20 rounded-tl-xl" />
            <div className="absolute bottom-[10%] right-[10%] w-8 h-8 border-b-2 border-r-2 border-sky-500/20 rounded-br-xl" />
        </div>
    );
};

/** ── 2. Cloud: Ascending Data Layers ────────────────────────────────
 *  Stacked glassmorphic cards floating at different heights with small
 *  data particles rising upward. Represents cloud infrastructure —
 *  ethereal, layered, modern.
 */
const CloudVisual = () => {
    const layers = [
        { w: '70%', h: '28%', bottom: '8%', left: '15%', blur: 'xl', delay: 0, yRange: -8, dur: 4 },
        { w: '60%', h: '24%', bottom: '28%', left: '22%', blur: 'lg', delay: 0.5, yRange: -10, dur: 4.5 },
        { w: '50%', h: '20%', bottom: '48%', left: '28%', blur: 'md', delay: 1, yRange: -12, dur: 5 },
    ];

    const particles = Array.from({ length: 8 }, (_, i) => ({
        left: 20 + Math.random() * 60,
        delay: i * 0.8,
        dur: 4 + Math.random() * 3,
        size: 3 + Math.random() * 3,
    }));

    return (
        <div className="absolute inset-0">
            {/* Background glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-indigo-500/[0.12] blur-[80px]" />

            {/* Rising data particles */}
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-indigo-400"
                    style={{
                        left: `${p.left}%`,
                        bottom: '5%',
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: [0, -(200 + Math.random() * 100)],
                        opacity: [0, 0.5, 0.3, 0],
                        scale: [0.5, 1, 0.8, 0.3],
                    }}
                    transition={{
                        duration: p.dur,
                        repeat: Infinity,
                        ease: 'easeOut',
                        delay: p.delay,
                    }}
                />
            ))}

            {/* Glassmorphic cloud layers */}
            {layers.map((layer, i) => (
                <motion.div
                    key={i}
                    className={`absolute rounded-2xl border border-white/30 backdrop-blur-${layer.blur}`}
                    style={{
                        width: layer.w,
                        height: layer.h,
                        bottom: layer.bottom,
                        left: layer.left,
                        background: `linear-gradient(135deg, rgba(129,140,248,${0.06 + i * 0.03}), rgba(99,102,241,${0.03 + i * 0.02}))`,
                        boxShadow: '0 8px 32px rgba(99,102,241,0.06)',
                    }}
                    animate={float(layer.yRange, layer.dur, layer.delay)}
                >
                    {/* Inner detail lines (like a UI mockup) */}
                    <div className="p-3 h-full flex flex-col justify-center gap-1.5">
                        <div className="h-1.5 rounded-full bg-indigo-300/15 w-3/5" />
                        <div className="h-1.5 rounded-full bg-indigo-300/10 w-2/5" />
                        <div className="h-1.5 rounded-full bg-indigo-300/8 w-4/5" />
                    </div>
                </motion.div>
            ))}

            {/* Top cloud accent */}
            <motion.div
                className="absolute top-[12%] left-1/2 -translate-x-1/2 w-1/3 h-[14%] rounded-full bg-indigo-300/[0.07] blur-2xl"
                animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
        </div>
    );
};

/** ── 3. Comunicaciones: Waveform & Pulse Rings ──────────────────────
 *  Concentric rings expanding from a central hub with a flowing SVG
 *  waveform. Represents voice communication — rhythmic, clear, alive.
 */
const CommsVisual = () => {
    const rings = [0, 1, 2, 3, 4];

    // Generate a smooth waveform path
    const generateWave = (amplitude: number, frequency: number, yOffset: number) => {
        const points: string[] = [];
        for (let x = 0; x <= 100; x += 2) {
            const y = yOffset + Math.sin((x / 100) * Math.PI * frequency) * amplitude;
            points.push(`${x},${y}`);
        }
        return `M ${points.join(' L ')}`;
    };

    return (
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-emerald-500/[0.08] blur-[80px]" />
            {/* Pulse rings expanding from center */}
            {rings.map((ring) => (
                <motion.div
                    key={ring}
                    className="absolute rounded-full border border-emerald-400/20"
                    style={{
                        width: 60 + ring * 50,
                        height: 60 + ring * 50,
                    }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                        scale: [0.8, 1, 1.3, 1.6],
                        opacity: [0, 0.3, 0.12, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeOut',
                        delay: ring * 0.8,
                    }}
                />
            ))}

            {/* Static guide rings */}
            {[90, 140, 190].map((size, i) => (
                <div
                    key={i}
                    className="absolute rounded-full border border-emerald-400/[0.08]"
                    style={{ width: size, height: size }}
                />
            ))}

            {/* SVG Waveforms */}
            <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
            >
                {/* Wave 1 */}
                <motion.path
                    d={generateWave(8, 4, 50)}
                    stroke="rgba(16,185,129,0.2)"
                    strokeWidth="0.4"
                    fill="none"
                    animate={{
                        d: [
                            generateWave(8, 4, 50),
                            generateWave(12, 3.5, 50),
                            generateWave(6, 5, 50),
                            generateWave(8, 4, 50),
                        ],
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Wave 2 (offset) */}
                <motion.path
                    d={generateWave(5, 6, 50)}
                    stroke="rgba(52,211,153,0.12)"
                    strokeWidth="0.3"
                    fill="none"
                    animate={{
                        d: [
                            generateWave(5, 6, 50),
                            generateWave(10, 4.5, 50),
                            generateWave(4, 7, 50),
                            generateWave(5, 6, 50),
                        ],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
            </svg>

            {/* Center hub */}
            <motion.div
                className="relative z-10 w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <div className="w-6 h-6 rounded-full bg-emerald-400/30">
                    <motion.div
                        className="w-full h-full rounded-full bg-emerald-400"
                        animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>
        </div>
    );
};

/** ── 4. Infraestructura: Server Rack Stack ──────────────────────────
 *  Horizontal layered bars with status LEDs and data activity
 *  indicators. A vertical scan line sweeps across periodically.
 *  Represents data center infrastructure — structured, reliable, solid.
 */
const InfraVisual = () => {
    const racks = [
        { top: '14%', width: '72%', leds: 5 },
        { top: '30%', width: '68%', leds: 4 },
        { top: '46%', width: '74%', leds: 6 },
        { top: '62%', width: '66%', leds: 4 },
        { top: '78%', width: '70%', leds: 5 },
    ];

    return (
        <div className="absolute inset-0">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-amber-500/[0.1] blur-[80px]" />

            {/* Vertical scan line */}
            <motion.div
                className="absolute top-[10%] bottom-[10%] w-px bg-gradient-to-b from-transparent via-amber-400/30 to-transparent"
                animate={{ left: ['15%', '85%', '15%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Server rack bars */}
            {racks.map((rack, ri) => (
                <motion.div
                    key={ri}
                    className="absolute left-1/2 -translate-x-1/2 h-[10%] rounded-xl border border-amber-400/10 bg-gradient-to-r from-amber-950/[0.04] to-amber-900/[0.02] flex items-center px-3 gap-1.5"
                    style={{ top: rack.top, width: rack.width }}
                    initial={{ opacity: 0, x: ri % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + ri * 0.1, ease }}
                >
                    {/* Status LEDs */}
                    {Array.from({ length: rack.leds }).map((_, li) => (
                        <motion.div
                            key={li}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                                backgroundColor: li === 0 ? '#22c55e' : '#f59e0b',
                            }}
                            animate={{
                                opacity: [0.3, 0.9, 0.3],
                                scale: [0.8, 1.1, 0.8],
                            }}
                            transition={{
                                duration: 1.5 + Math.random(),
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: li * 0.3 + ri * 0.2,
                            }}
                        />
                    ))}

                    {/* Activity bar */}
                    <div className="flex-1 ml-2 h-1 rounded-full bg-amber-400/[0.06] overflow-hidden">
                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-amber-400/30 to-amber-400/5"
                            animate={{ width: ['20%', '80%', '45%', '70%', '20%'] }}
                            transition={{
                                duration: 4 + ri * 0.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: ri * 0.3,
                            }}
                        />
                    </div>
                </motion.div>
            ))}

            {/* Connecting vertical lines between racks */}
            <div className="absolute left-[28%] top-[18%] bottom-[18%] w-px bg-gradient-to-b from-amber-400/10 via-amber-400/5 to-amber-400/10" />
            <div className="absolute left-[72%] top-[18%] bottom-[18%] w-px bg-gradient-to-b from-amber-400/10 via-amber-400/5 to-amber-400/10" />

            {/* Data flow dots on the vertical lines */}
            {[28, 72].map((leftPct, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full bg-amber-400/50 shadow-sm shadow-amber-400/30"
                    style={{ left: `${leftPct}%` }}
                    animate={{
                        top: ['18%', '82%'],
                        opacity: [0, 0.6, 0.6, 0],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: i * 1.5,
                    }}
                />
            ))}
        </div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
   ICON OVERLAY — Lucide icon centered over each illustration
   ═══════════════════════════════════════════════════════════════════════ */

const IconOverlay = ({ children, color }: { children: React.ReactNode; color: string }) => (
    <motion.div
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.35 }}
    >
        <div className="relative flex items-center justify-center">
            {/* Glow ring — visible on group hover */}
            <div
                className="absolute w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-700 ease-out"
                style={{
                    background: `radial-gradient(circle, ${color}15 0%, ${color}08 50%, transparent 70%)`,
                }}
            />
            {/* Pulse ring on hover */}
            <div
                className="absolute w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full border-2 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-110 transition-all duration-500 ease-out delay-100"
                style={{ borderColor: `${color}20` }}
            />
            {/* Icon circle */}
            <div
                className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-white/90 backdrop-blur-sm rounded-full transition-all duration-500 ease-out group-hover:scale-110 group-hover:bg-white"
                style={{
                    boxShadow: `0 16px 48px -12px ${color}25, 0 4px 12px ${color}10`,
                    color,
                }}
            >
                {/* Icon with subtle rotation on hover */}
                <div className="transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6">
                    {children}
                </div>
            </div>
        </div>
    </motion.div>
);

/* ═══════════════════════════════════════════════════════════════════════
   SERVICE DATA
   ═══════════════════════════════════════════════════════════════════════ */

interface ServiceRow {
    label: string;
    title: string;
    description: string;
    bullets: string[];
    href: string;
    Visual: React.FC;
    icon: React.ReactNode;
    iconColor: string;
}

const services: ServiceRow[] = [
    {
        label: 'Conectividad',
        title: 'Internet Dedicado Simétrico',
        description:
            'Enlace de fibra óptica dedicada con tecnología Active Ethernet, diseñado para operaciones críticas que exigen disponibilidad absoluta y rendimiento constante.',
        bullets: ['Enlace FTTO Simétrico', 'SLA 99.9% Garantizado', 'Soporte proactivo 24/7'],
        href: '/conectividad',
        Visual: ConnectivityVisual,
        icon: <Wifi size={44} strokeWidth={1.4} />,
        iconColor: '#0ea5e9',
    },
    {
        label: 'Cloud',
        title: 'Huawei Cloud — Partnership Estratégico',
        description:
            'La primera nube con presencia física en Latinoamérica. Escalabilidad inmediata, precios competitivos y facturación local para empresas argentinas.',
        bullets: ['Menor latencia de LATAM', 'Facturación local en ARS', 'Máquinas Virtuales e IA'],
        href: '/cloud',
        Visual: CloudVisual,
        icon: <Cloud size={44} strokeWidth={1.4} />,
        iconColor: '#6366f1',
    },
    {
        label: 'Comunicaciones',
        title: 'Comunicaciones Unificadas (UCaaS)',
        description:
            'Plataforma VitalPBX con operadora automática, colas inteligentes y analíticas avanzadas. Elimina la dependencia de hardware físico.',
        bullets: ['Central VitalPBX', 'Grabación y métricas en tiempo real', 'Cero hardware físico'],
        href: '/comunicaciones',
        Visual: CommsVisual,
        icon: <PhoneCall size={44} strokeWidth={1.4} />,
        iconColor: '#10b981',
    },
    {
        label: 'Infraestructura',
        title: 'Data Center & Redes',
        description:
            'Diseño, despliegue y operación de infraestructura física y virtual para telecomunicaciones empresariales de alta exigencia.',
        bullets: ['Tendido de fibra óptica', 'Data Centers virtuales', 'Obras civiles y CCTV'],
        href: '/contacto',
        Visual: InfraVisual,
        icon: <Server size={44} strokeWidth={1.4} />,
        iconColor: '#f59e0b',
    },
];

/* ── Text animation variants ─────────────────────────────────────── */
const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};
const slideIn = {
    hidden: { opacity: 0, x: -14 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

/* ═══════════════════════════════════════════════════════════════════════
   SPOTLIGHT VISUAL CARD — mouse-tracking glow for service illustrations
   ═══════════════════════════════════════════════════════════════════════ */

const SpotlightVisualCard = ({ children, colorHex }: { children: React.ReactNode, colorHex: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className="group aspect-square md:aspect-[4/3] rounded-[2rem] relative overflow-hidden transition-all duration-500 ease-out hover:shadow-2xl"
            style={{
                backgroundColor: `${colorHex}08`, // Very subtle 5% color tint
                boxShadow: `0 8px 32px -8px ${colorHex}15`
            }}
        >
            {/* Radial spotlight glow that follows the cursor */}
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-[1]"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, ${colorHex}25, transparent 40%)`,
                }}
            />
            {/* Dynamic border glow on hover */}
            <div
                className="pointer-events-none absolute inset-0 rounded-[2rem] transition-opacity duration-300 z-[1]"
                style={{ opacity, boxShadow: `inset 0 0 0 1px ${colorHex}66` }}
            />
            {children}
        </div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

const SolutionsShowcase = () => (
    <section className="py-20 relative overflow-hidden">
        {/* Decorative dot grids */}
        <DotGrid cols={10} rows={6} className="absolute -top-2 -right-4" />
        <DotGrid cols={8} rows={5} className="absolute bottom-12 -left-4" />
        <div className="max-w-7xl mx-auto px-6">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center "
            >
                <Badge showPulse={false} className="mb-6 uppercase tracking-[0.2em] text-xs">
                    Nuestras Soluciones
                </Badge>
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                    Infraestructura que impulsa{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">
                        tu operación
                    </span>
                </h2>
            </motion.div>

            {/* Service Rows — Z-Pattern */}
            <div className="flex flex-col divide-y divide-slate-100">
                {services.map((s, i) => (
                    <div
                        key={s.label}
                        className={[
                            'flex flex-col md:flex-row gap-12 lg:gap-16 items-center py-16 md:py-20',
                            i % 2 !== 0 ? 'md:flex-row-reverse' : '',
                        ].join(' ')}
                    >
                        {/* Text Side */}
                        <motion.div
                            className="w-full md:w-1/2"
                            variants={stagger}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <motion.span
                                variants={fadeUp}
                                className="inline-block text-xs font-semibold uppercase tracking-widest text-brand"
                            >
                                {s.label}
                            </motion.span>
                            <motion.h3
                                variants={fadeUp}
                                className="mt-3 text-3xl font-display font-bold text-slate-900 leading-snug"
                            >
                                {s.title}
                            </motion.h3>
                            <motion.p
                                variants={fadeUp}
                                className="mt-4 text-slate-500 text-lg leading-relaxed"
                            >
                                {s.description}
                            </motion.p>
                            <motion.ul variants={stagger} className="mt-6 flex flex-col gap-3">
                                {s.bullets.map((b) => (
                                    <motion.li
                                        key={b}
                                        variants={slideIn}
                                        className="flex items-center gap-3 text-slate-700 font-medium"
                                    >
                                        <CheckCircle2 size={20} className="text-brand flex-shrink-0" />
                                        {b}
                                    </motion.li>
                                ))}
                            </motion.ul>
                            <motion.div variants={fadeUp}>
                                <a
                                    href={s.href}
                                    className="group inline-flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-900 font-semibold rounded-full px-6 py-2.5 mt-6 transition-all duration-300 ease-out hover:border-brand/30 hover:shadow-md hover:shadow-brand/10"
                                >
                                    Conocer más
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Visual Side */}
                        <motion.div
                            className="w-full md:w-1/2"
                            initial={{ opacity: 0, scale: 0.94 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.7, ease }}
                        >
                            <SpotlightVisualCard colorHex={s.iconColor}>
                                <s.Visual />
                                <IconOverlay color={s.iconColor}>{s.icon}</IconOverlay>
                            </SpotlightVisualCard>
                        </motion.div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default SolutionsShowcase;
