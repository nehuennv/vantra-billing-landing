// src/components/sections/conectividad/visuals/ShieldVisual.tsx
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

// Stable particle positions — no Math.random() in render
const PARTICLES = [
    { x: 35, y: -30, delay: 0, dur: 2.5 },
    { x: -40, y: 25, delay: 0.6, dur: 3 },
    { x: 20, y: 40, delay: 1.2, dur: 2.8 },
    { x: -30, y: -35, delay: 1.8, dur: 3.2 },
    { x: 45, y: 15, delay: 0.3, dur: 2.6 },
];

const ShieldVisual = () => (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-emerald-50/20 to-white group">
        {/* Ambient radial glow layers */}
        <div className="absolute w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0%,transparent_60%)] animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.04)_0%,transparent_40%)]" />

        {/* Enhanced Radar Sweep */}
        <motion.div
            className="absolute w-56 h-56 origin-center z-10"
            style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, rgba(16,185,129,0.15) 30deg, rgba(16,185,129,0.03) 90deg, transparent 180deg)',
                borderRadius: '50%',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Orbit Rings with varying characteristics */}
        <motion.div
            className="absolute w-64 h-64 border border-slate-200/30 rounded-full border-dashed"
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
            className="absolute w-48 h-48 border-[1.5px] border-emerald-300/20 rounded-full"
            style={{ borderTopColor: 'rgba(16,185,129,0.5)', borderRightColor: 'transparent' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
            className="absolute w-36 h-36 border border-emerald-200/30 rounded-full border-dotted"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />

        {/* Central Shield Glow & Protection Effect */}
        <div className="relative z-20">
            <motion.div
                className="absolute inset-0 bg-emerald-400/20 rounded-full blur-2xl"
                animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* The Icon */}
            <motion.div
                className="relative z-20 text-emerald-500"
                initial={{ scale: 0, rotate: -45, opacity: 0 }}
                whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
            >
                <div className="bg-white p-6 rounded-[2rem] shadow-[0_20px_40px_-10px_rgba(16,185,129,0.25)] border border-emerald-50 transition-transform duration-500 group-hover:scale-110">
                    <ShieldCheck size={56} strokeWidth={1.5} className="fill-emerald-50/50 drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]" />
                </div>
            </motion.div>
        </div>

        {/* Status Label with enhanced styling */}
        <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-5 py-2 rounded-full shadow-xl border border-emerald-100 z-30 flex items-center gap-2.5 transition-transform group-hover:-translate-y-1"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 20 }}
        >
            <div className="relative">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <motion.div
                    className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400"
                    animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            </div>
            <span className="text-[11px] font-black text-emerald-800 uppercase tracking-[0.15em] font-sans">Sistema Protegido</span>
        </motion.div>

        {/* Floating Particles — more numerous and varied */}
        {PARTICLES.map((p, i) => (
            <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] z-10 pointer-events-none"
                animate={{
                    opacity: [0, 0.9, 0],
                    scale: [0, 1.4, 0],
                    x: [0, p.x * 1.5],
                    y: [0, p.y * 1.5],
                }}
                transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeOut' }}
            />
        ))}
    </div>
);

export default ShieldVisual;
