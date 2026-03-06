import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Globe2, Zap, ShieldCheck, Cpu, Activity } from 'lucide-react';

const SERVERS = [
    { label: 'Core-01', load: '42%', type: 'Processing', icon: Cpu },
    { label: 'Edge-02', load: '65%', type: 'Storage', icon: Server },
    { label: 'Cloud-X', load: '28%', type: 'Network', icon: Zap },
];

// Radio de la órbita en porcentaje (responsivo)
const RADIUS = 32;

const ISPServerVisual = () => {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
    const [globeHover, setGlobeHover] = useState(false);

    // Función para calcular posiciones X e Y en base a un círculo
    const getCoords = (index: number, total: number) => {
        // -90 para que el primer elemento empiece exactamente arriba (12 en punto)
        const angle = (index * (360 / total) - 90) * (Math.PI / 180);
        return {
            x: 50 + Math.cos(angle) * RADIUS,
            y: 50 + Math.sin(angle) * RADIUS
        };
    };

    return (
        <div className="absolute inset-0 flex items-center justify-center p-4 bg-slate-50/50 overflow-hidden select-none">

            {/* Background Texture & Glows */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative w-full h-full max-w-2xl max-h-[600px] flex items-center justify-center">

                {/* ─── 1. CAPA SVG: Conexiones de Red ─── */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    {SERVERS.map((_, i) => {
                        const { x, y } = getCoords(i, SERVERS.length);
                        const isHovered = hoveredIdx === i;

                        return (
                            <g key={`connection-${i}`}>
                                {/* Línea Base (Inactiva) */}
                                <line
                                    x1="50%" y1="50%"
                                    x2={`${x}%`} y2={`${y}%`}
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeDasharray="4 4"
                                    className="text-slate-200"
                                />

                                {/* Línea Activa (Iluminada al Hover) */}
                                <motion.line
                                    x1="50%" y1="50%"
                                    x2={`${x}%`} y2={`${y}%`}
                                    stroke="currentColor"
                                    strokeWidth={isHovered ? "2.5" : "0"}
                                    className="text-brand"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{
                                        pathLength: isHovered ? 1 : 0,
                                        opacity: isHovered ? 1 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                />
                            </g>
                        );
                    })}
                </svg>

                {/* ─── 2. DATA PACKETS: Flujo de datos animado ─── */}
                {SERVERS.map((_, i) => {
                    const { x, y } = getCoords(i, SERVERS.length);
                    const isHovered = hoveredIdx === i || globeHover;

                    return (
                        <motion.div
                            key={`packet-${i}`}
                            className="absolute w-2 h-2 rounded-full bg-brand shadow-[0_0_8px_rgba(2,132,199,0.8)] z-10 pointer-events-none"
                            initial={{ top: '50%', left: '50%', opacity: 0 }}
                            animate={{
                                top: isHovered ? [`50%`, `${y}%`] : '50%',
                                left: isHovered ? [`50%`, `${x}%`] : '50%',
                                opacity: isHovered ? [0, 1, 0] : 0,
                                scale: isHovered ? [0.5, 1, 0.5] : 0
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "linear",
                                delay: i * 0.2 // Desfase para que no salgan todos a la vez
                            }}
                        />
                    );
                })}

                {/* ─── 3. CENTRAL HUB: ISP Core ─── */}
                <motion.div
                    className="absolute z-20 w-28 h-28 md:w-36 md:h-36 cursor-pointer"
                    onMouseEnter={() => setGlobeHover(true)}
                    onMouseLeave={() => setGlobeHover(false)}
                    animate={{ y: [-4, 4, -4] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    {/* Anillos de Órbita Decorativos */}
                    <motion.div
                        className="absolute inset-[-30%] border border-slate-200/60 rounded-full border-dashed pointer-events-none"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Main Sphere */}
                    <motion.div
                        className="w-full h-full bg-white rounded-full shadow-[0_20px_50px_-10px_rgba(2,132,199,0.15)] border border-slate-200 flex items-center justify-center relative overflow-hidden group"
                        animate={{
                            boxShadow: globeHover ? "0 25px 60px -10px rgba(2,132,199,0.25)" : "0 20px 50px -10px rgba(2,132,199,0.15)",
                            borderColor: globeHover ? "rgba(2,132,199,0.3)" : "rgba(226,232,240,1)"
                        }}
                    >
                        <Globe2
                            size={44}
                            strokeWidth={1.5}
                            className="text-brand z-10"
                        />
                        {/* Escaneo interno */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-sky-100/50 to-transparent w-full h-full"
                            animate={{ x: ['-200%', '200%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                    </motion.div>
                </motion.div>

                {/* ─── 4. NODOS SATÉLITES: Servidores ─── */}
                {SERVERS.map((server, i) => {
                    const { x, y } = getCoords(i, SERVERS.length);
                    const isHovered = hoveredIdx === i;

                    return (
                        <motion.div
                            key={`node-${i}`}
                            className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                            style={{ left: `${x}%`, top: `${y}%` }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.2 + 0.3, type: 'spring', stiffness: 200, damping: 20 }}
                        >
                            <motion.div
                                className="flex flex-col items-center gap-2 p-3 bg-white/90 backdrop-blur-xl rounded-2xl border shadow-lg cursor-pointer group/node"
                                animate={{
                                    y: isHovered ? -8 : 0,
                                    borderColor: isHovered ? "rgba(2,132,199,0.4)" : "rgba(226,232,240,0.8)",
                                    boxShadow: isHovered ? "0 20px 40px -10px rgba(2,132,199,0.2)" : "0 10px 15px -3px rgba(0,0,0,0.05)"
                                }}
                                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                                onMouseEnter={() => setHoveredIdx(i)}
                                onMouseLeave={() => setHoveredIdx(null)}
                            >
                                {/* Icon Container */}
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 bg-slate-50 border border-slate-100 group-hover/node:bg-brand group-hover/node:border-brand">
                                    <server.icon size={22} className="text-slate-500 group-hover/node:text-white transition-colors duration-300" />
                                </div>

                                {/* Contenido Expandible (Load & Stats) */}
                                <AnimatePresence mode="wait">
                                    {isHovered ? (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                            animate={{ opacity: 1, height: 'auto', marginTop: 4 }}
                                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                            className="flex flex-col items-center overflow-hidden w-full px-2"
                                        >
                                            <span className="text-[11px] font-bold tracking-wide text-slate-800">{server.label}</span>
                                            <span className="text-[9px] font-medium text-slate-400 mb-2">{server.type}</span>

                                            {/* Progress Bar Premium */}
                                            <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden relative">
                                                <motion.div
                                                    className="absolute top-0 left-0 h-full bg-brand rounded-full"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: server.load }}
                                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                                />
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-[10px] font-semibold text-slate-500 group-hover/node:text-brand px-2"
                                        >
                                            {server.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </motion.div>
                    );
                })}

                {/* ─── 5. BADGE INFERIOR: Backbone Security ─── */}
                <motion.div
                    className="absolute bottom-12 bg-white text-slate-700 text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full shadow-lg shadow-slate-200/50 flex items-center gap-2 border border-slate-200 cursor-pointer z-40"
                    whileHover={{ scale: 1.05, borderColor: 'rgba(2,132,199,0.3)' }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    <ShieldCheck size={14} className="text-brand" />
                    Tier-III Backbone
                </motion.div>

                {/* ─── 6. INFO DE RED (Esquina) ─── */}
                <div className="absolute bottom-4 right-6 flex items-center gap-2 opacity-60">
                    <Activity size={12} className="text-brand animate-pulse" />
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        OS Red: v2.4.0
                    </span>
                </div>

            </div>
        </div>
    );
};

export default ISPServerVisual;