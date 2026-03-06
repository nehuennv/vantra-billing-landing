import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Activity, MousePointer2, BarChart3, Clock } from 'lucide-react';
import { useState } from 'react';

const MotionActivity = motion.create(Activity);

const BAR_HEIGHTS = [40, 65, 45, 80, 55, 95];

const CorporateDashboardVisual = () => {
    const [hoveredBar, setHoveredBar] = useState<number | null>(null);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);

    // Interactive mouse tracking
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    return (
        <motion.div
            className="absolute inset-0 flex flex-col p-6 items-center justify-center bg-gradient-to-br from-white/20 via-slate-50/10 to-transparent cursor-none overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Ambient Background Aura */}
            <motion.div
                className="absolute w-64 h-64 bg-brand/10 blur-[100px] rounded-full pointer-events-none"
                style={{
                    x: useTransform(mouseX, [-0.5, 0.5], [100, -100]),
                    y: useTransform(mouseY, [-0.5, 0.5], [100, -100]),
                }}
            />

            {/* Custom Interactive Scan Lines */}
            <motion.div
                className="absolute left-0 right-0 h-px bg-brand/20 z-[1] pointer-events-none"
                style={{ top: useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']) }}
            />
            <motion.div
                className="absolute top-0 bottom-0 w-px bg-brand/20 z-[1] pointer-events-none"
                style={{ left: useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']) }}
            />

            <motion.div
                className="w-full h-full flex flex-col justify-center relative z-10"
            >
                {/* Metrics Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between mb-8"
                    style={{ translateZ: 50 }}
                >
                    <div
                        className="flex flex-col group/header cursor-pointer"
                        onMouseEnter={() => setIsHeaderHovered(true)}
                        onMouseLeave={() => setIsHeaderHovered(false)}
                    >
                        <motion.span
                            className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 transition-colors ${isHeaderHovered ? 'text-brand' : 'text-slate-400'}`}
                            animate={isHeaderHovered ? { scale: 1.05 } : { scale: 1 }}
                        >
                            Capacidad Red
                        </motion.span>
                        <div className="flex items-baseline gap-1.5 overflow-hidden">
                            <motion.span
                                className="text-4xl md:text-5xl font-display font-black text-slate-900"
                                animate={isHeaderHovered ? { y: [0, -5, 0] } : {}}
                            >
                                10
                            </motion.span>
                            <motion.span
                                className="text-xl font-bold text-brand"
                                animate={isHeaderHovered ? { scale: 1.2 } : {}}
                            >
                                Gbps
                            </motion.span>
                        </div>
                    </div>

                    <motion.div
                        className="flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 group/uptime cursor-help"
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(16,185,129,0.2)' }}
                    >
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest group-hover/uptime:text-emerald-800">99.9% Uptime</span>
                    </motion.div>
                </motion.div>

                {/* Main Graph Area */}
                <div className="flex items-end gap-2 md:gap-4 h-36 w-full px-2" style={{ translateZ: 30 } as any}>
                    {BAR_HEIGHTS.map((h, i) => (
                        <div key={i} className="flex-1 h-full flex flex-col justify-end relative">
                            <AnimatePresence>
                                {hoveredBar === i && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.5, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.5, y: 10 }}
                                        className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-3 py-1.5 rounded-lg shadow-2xl z-30 whitespace-nowrap flex items-center gap-2"
                                    >
                                        <BarChart3 size={10} className="text-brand" />
                                        VAL_{h}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.div
                                className={`w-full rounded-t-2xl relative overflow-hidden transition-all duration-500 ${hoveredBar === i ? 'bg-brand' : 'bg-gradient-to-t from-slate-200 to-slate-100 group-hover:from-brand/20'
                                    }`}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                onMouseEnter={() => setHoveredBar(i)}
                                onMouseLeave={() => setHoveredBar(null)}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 1.5,
                                    delay: i * 0.1,
                                    ease: [0.16, 1, 0.3, 1]
                                }}
                                whileHover={{ height: `${Math.min(h + 10, 100)}%`, scaleX: 1.1 }}
                            >
                                <motion.div
                                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/20 to-transparent"
                                    animate={{ opacity: hoveredBar === i ? 0.8 : 0.2 }}
                                />
                                {hoveredBar === i && (
                                    <motion.div
                                        className="absolute inset-0 bg-white/30"
                                        animate={{ y: ['100%', '-100%'] }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    />
                                )}
                            </motion.div>
                        </div>
                    ))}
                </div>

                {/* Info Footer */}
                <div className="mt-10 flex items-center justify-between" style={{ translateZ: 60 } as any}>
                    <motion.div
                        className="flex items-center gap-4 group/lat cursor-pointer"
                        whileHover={{ scale: 1.05, x: 10 }}
                    >
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white transition-all group-hover/lat:bg-brand group-hover/lat:rotate-6 shadow-xl">
                            <Clock size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover/lat:text-brand transition-colors">Latencia</p>
                            <div className="flex items-baseline gap-1">
                                <p className="text-xl font-black text-slate-900">0.8</p>
                                <p className="text-xs font-bold text-slate-400">ms</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex items-center gap-2 px-4 py-2 bg-white/80 rounded-xl border border-slate-100 shadow-sm transition-all hover:border-brand/50 hover:shadow-md cursor-default group/active"
                        whileHover={{ y: -5 }}
                    >
                        <MotionActivity
                            size={14}
                            className="text-brand transition-transform duration-300 group-hover/active:scale-125"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                        />
                        <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Active Link</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Hint for interactivity */}
            <motion.div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-30 hover:opacity-100 transition-opacity cursor-none select-none"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
            >
                <div className="flex items-center gap-1.5 bg-slate-900/5 px-3 py-1.5 rounded-full backdrop-blur-sm border border-slate-900/5">
                    <MousePointer2 size={12} className="text-brand" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-900">Modo Explorer</span>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default CorporateDashboardVisual;