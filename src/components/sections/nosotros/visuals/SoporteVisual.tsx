
import { motion } from 'framer-motion';
import { HeadphonesIcon } from 'lucide-react';

const SoporteVisual = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative flex items-center justify-center border border-slate-200/60 shadow-xl"
        >
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30" />

            <div className="relative z-10 flex flex-col items-center gap-10">
                <div className="relative">
                    {/* Ripple Effect */}
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 1, opacity: 0.3 }}
                            animate={{ scale: 1.8, opacity: 0 }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full bg-brand/20 border border-brand/10"
                        />
                    ))}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="w-24 h-24 bg-white rounded-full flex items-center justify-center z-10 relative shadow-xl border border-slate-100 group"
                    >
                        <HeadphonesIcon className="w-10 h-10 text-slate-800 transition-colors duration-300 group-hover:text-brand" strokeWidth={1.5} />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
                    className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] p-8 w-80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)]"
                >
                    <div className="flex justify-between items-center mb-10">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Centro de Monitoreo</span>
                            <span className="text-sm font-bold text-slate-800">Estado del Sistema NOC</span>
                        </div>
                        <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 shadow-sm">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Activo</span>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {[
                            { label: 'Tiempo de Respuesta', value: '< 15m', progress: '95%', color: 'bg-brand' },
                            { label: 'Disponibilidad Global', value: '24/7/365', progress: '100%', color: 'bg-emerald-500' }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between text-[11px] mb-3">
                                    <span className="text-slate-500 font-semibold uppercase tracking-wider">{item.label}</span>
                                    <span className="text-slate-900 font-bold">{item.value}</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50 p-[1px]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: item.progress }}
                                        transition={{ duration: 1.5, delay: 0.8 + (idx * 0.2), ease: [0.16, 1, 0.3, 1] }}
                                        className={`h-full ${item.color} rounded-full`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between"
                    >
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center">
                                    <div className="w-full h-full rounded-full bg-slate-200 overflow-hidden" />
                                </div>
                            ))}
                            <div className="w-6 h-6 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center text-[8px] font-bold text-slate-400">
                                +12
                            </div>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingenieros de Turno</span>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SoporteVisual;
