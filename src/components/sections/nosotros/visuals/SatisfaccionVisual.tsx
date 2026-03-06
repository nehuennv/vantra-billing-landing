
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const SatisfaccionVisual = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden relative border border-slate-200/60 shadow-lg flex flex-col justify-between"
        >
            <div className="p-12 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="inline-flex items-center gap-2 bg-white border border-slate-200/80 px-4 py-2 rounded-full mb-8 shadow-sm"
                >
                    <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Métrica de Confianza</span>
                </motion.div>

                <div className="space-y-2">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-[4rem] lg:text-[6rem] font-display font-bold text-slate-900 leading-none tracking-tighter"
                    >
                        99.9<span className="text-brand">9%</span>
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg font-semibold text-slate-500 max-w-xs leading-tight"
                    >
                        Uptime Histórico <br />
                        <span className="text-slate-400 font-medium">Garantizado por SLA</span>
                    </motion.p>
                </div>
            </div>

            {/* Premium Chart Visual */}
            <div className="w-full h-56 px-10 relative flex items-end">
                {/* Decorative Grid Lines */}
                <div className="absolute inset-x-10 top-0 bottom-24 border-b border-slate-200/50" />
                <div className="absolute inset-x-10 top-0 bottom-40 border-b border-slate-200/50" />

                <motion.svg
                    width="100%"
                    height="80%"
                    viewBox="0 0 400 100"
                    preserveAspectRatio="none"
                    className="relative z-10 overflow-visible"
                >
                    <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.3" />
                            <stop offset="50%" stopColor="#0EA5E9" />
                            <stop offset="100%" stopColor="#00E5FF" />
                        </linearGradient>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Fill Area */}
                    <motion.path
                        d="M 0 100 L 0 80 Q 50 60 100 70 T 200 40 T 300 30 T 400 10 L 400 100 Z"
                        fill="url(#chartGradient)"
                        fillOpacity="0.05"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2, delay: 0.5 }}
                    />

                    {/* Main Line */}
                    <motion.path
                        d="M 0 80 Q 50 60 100 70 T 200 40 T 300 30 T 400 10"
                        fill="none"
                        stroke="url(#chartGradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        filter="url(#glow)"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                    />

                    {/* Animated Points */}
                    {[0, 100, 200, 300, 400].map((x, i) => {
                        const y = i === 0 ? 80 : i === 1 ? 70 : i === 2 ? 40 : i === 3 ? 30 : 10;
                        return (
                            <motion.circle
                                key={i}
                                cx={x}
                                cy={y}
                                r="4"
                                className="fill-white stroke-brand stroke-2"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 1.5 + (i * 0.1), type: 'spring' }}
                            />
                        );
                    })}
                </motion.svg>
            </div>
        </motion.div>
    );
};

export default SatisfaccionVisual;
