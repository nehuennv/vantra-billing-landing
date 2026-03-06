import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Cloud, Laptop, Building2, Home, Wifi, Zap } from 'lucide-react';

/* ─── Sub-componente para Nodos Interactivos con Tooltip ─── */
interface NodeProps {
    icon: React.ReactNode;
    label: string;
    style: React.CSSProperties;
    delay?: number;
}

const InteractiveNode = ({ icon, label, style, delay = 0 }: NodeProps) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            className="absolute z-20 group"
            style={style}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
                opacity: 0.9,
                scale: 1,
                y: [0, isHovered ? -2 : 4, 0]
            }}
            whileHover={{
                scale: 1.05,
                opacity: 1,
                zIndex: 30
            }}
            transition={{
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.5 },
                scale: { type: "spring", stiffness: 400, damping: 25 },
                opacity: { duration: 0.5, delay }
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                className="w-16 h-16 bg-white/95 rounded-2xl flex items-center justify-center relative cursor-pointer shadow-lg transition-all duration-300 ease-out"
                animate={{
                    borderColor: isHovered ? "rgba(2,132,199,0.3)" : "rgba(226,232,240,0.8)",
                    borderWidth: isHovered ? 2 : 1,
                    boxShadow: isHovered ? "0 20px 40px -10px rgba(2,132,199,0.2)" : "0 10px 15px -3px rgba(0,0,0,0.05)"
                }}
            >
                {icon}
                <div className="absolute -bottom-2.5 -right-2.5 w-7 h-7 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center shadow-inner z-10">
                    <Wifi size={12} className="text-emerald-500" />
                </div>
            </motion.div>

            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-700 shadow-xl whitespace-nowrap z-50 pointer-events-none"
                        initial={{ opacity: 0, y: -10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                        <span className="text-[11px] font-bold text-white tracking-wide">{label}</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};


/* ─── Componente Principal Optimizadísimo ─── */
const OficinaInstantaneaVisual = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isCentralHovered, setIsCentralHovered] = useState(false);

    {/* ─── Físicas del Imán (Springs para eliminar el jittering) ─── */ }
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Configuramos un resorte (spring) para que el movimiento sea fluido y no tiemble
    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();

        // Calculamos la distancia desde el centro del contenedor
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Dividimos por un factor (ej. 20) para limitar cuánto se mueve (fuerza del imán)
        const moveX = (e.clientX - centerX) / 20;
        const moveY = (e.clientY - centerY) / 20;

        mouseX.set(moveX);
        mouseY.set(moveY);
    };

    const handlePointerLeave = () => {
        // Al salir, el imán vuelve a cero suavemente gracias al spring
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 flex items-center justify-center overflow-hidden cursor-default bg-slate-50/50"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
        >
            {/* Background Texture & Glows (Fijos para no sobrecargar el render) */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-brand/10 blur-[120px] rounded-full"
                // Efecto parallax invertido para el fondo
                style={{ x: useSpring(useTransform(mouseX, v => -v * 2), springConfig), y: useSpring(useTransform(mouseY, v => -v * 2), springConfig) }}
            />

            <div className="relative w-full h-full flex items-center justify-center z-10">

                {/* 🌐 Network Rings */}
                <motion.div
                    className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] border border-slate-200/60 rounded-full border-dashed"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] border border-slate-200/40 rounded-full border-dashed"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                />

                {/* 📡 Ondas de Despliegue */}
                <motion.div
                    className="absolute w-32 h-32 rounded-full border-2 border-brand/20 pointer-events-none"
                    animate={{ scale: [1, 4], opacity: [0.8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                />

                {/* ☁️ Central Hub (Cloud PBX) - Doble Wrapper para evitar conflictos */}

                {/* Wrapper 1: Se encarga SOLO del "levite" constante (animate) */}
                <motion.div
                    className="absolute z-30"
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                    {/* Wrapper 2: Se encarga SOLO del imán del mouse (style) */}
                    <motion.div
                        className="w-36 h-36 bg-white rounded-[2.5rem] shadow-[0_20px_50px_-10px_rgba(2,132,199,0.15)] border border-slate-200/80 flex flex-col items-center justify-center cursor-pointer will-change-transform relative"
                        style={{ x: smoothX, y: smoothY }}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            boxShadow: isCentralHovered ? "0 30px 60px -10px rgba(2,132,199,0.25)" : "0 20px 50px -10px rgba(2,132,199,0.15)",
                            borderColor: isCentralHovered ? "rgba(2,132,199,0.4)" : "rgba(226,232,240,0.8)"
                        }}
                        whileHover={{ scale: 1.05 }}
                        transition={{
                            scale: { type: "spring", stiffness: 400, damping: 25 },
                            default: { duration: 0.3 }
                        }}
                        onMouseEnter={() => setIsCentralHovered(true)}
                        onMouseLeave={() => setIsCentralHovered(false)}
                    >
                        <motion.div
                            className="absolute -top-3.5 -right-3.5 w-10 h-10 bg-brand rounded-full flex items-center justify-center shadow-lg shadow-brand/25 z-40 border-4 border-white"
                            animate={{ scale: isCentralHovered ? [1, 1.15, 1] : 1 }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Zap size={16} className="text-white" fill="currentColor" />
                        </motion.div>

                        <div className="w-16 h-16 bg-sky-50 rounded-2xl flex items-center justify-center mb-2 border border-sky-100 shadow-inner">
                            <Cloud size={32} className="text-brand" fill="currentColor" fillOpacity={0.1} />
                        </div>
                        <div className="text-[12px] font-bold text-slate-800 tracking-wider">CLOUD PBX</div>
                        <div className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-0.5">GlobalTech</div>
                    </motion.div>
                </motion.div>

                {/* ─── Nodos Interactivos (Ubicaciones) ─── */}
                <InteractiveNode
                    icon={<Building2 size={24} className="text-slate-600 transition-colors group-hover:text-brand" />}
                    label="Sucursal Remota • EXT 201"
                    style={{ top: '15%', right: '15%' }}
                    delay={0.2}
                />

                <InteractiveNode
                    icon={<Home size={24} className="text-slate-600 transition-colors group-hover:text-brand" />}
                    label="Home Office • EXT 202"
                    style={{ top: '45%', left: '10%' }}
                    delay={0.4}
                />

                <InteractiveNode
                    icon={<Laptop size={24} className="text-slate-600 transition-colors group-hover:text-brand" />}
                    label="Nómada Digital • EXT 203"
                    style={{ bottom: '18%', right: '25%' }}
                    delay={0.6}
                />

                {/* Pequeños paquetes de datos viajando */}
                <motion.div
                    className="absolute w-2.5 h-2.5 bg-brand rounded-full shadow-[0_0_10px_rgba(2,132,199,0.5)] z-20 pointer-events-none"
                    animate={{
                        top: ['50%', '15%'],
                        left: ['50%', '85%'],
                        opacity: [0, 1, 0],
                        scale: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0 }}
                />
                <motion.div
                    className="absolute w-2 h-2 bg-sky-400 rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)] z-20 pointer-events-none"
                    animate={{
                        top: ['50%', '45%'],
                        left: ['50%', '10%'],
                        opacity: [0, 1, 0],
                        scale: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
                />
            </div>
        </div>
    );
};

export default OficinaInstantaneaVisual;