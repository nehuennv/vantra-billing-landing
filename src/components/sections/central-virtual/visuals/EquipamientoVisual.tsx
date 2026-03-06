
import { motion } from 'framer-motion';
import { Monitor, Phone, BarChart2, Globe2, Signal, Mic } from 'lucide-react';

const EquipamientoVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none perspective-[1200px] bg-slate-50/30">
            {/* Ambient Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-emerald-500/10 blur-[100px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] rounded-full bg-emerald-300/10 blur-[80px]" />

            <div className="relative w-full h-full flex items-center justify-center gap-4 sm:gap-8 z-10 px-4 sm:px-8">

                {/* 💻 Desktop App (Central de Monitoreo) */}
                <motion.div
                    className="w-[55%] h-[65%] bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-200/60 shadow-[0_20px_50px_-10px_rgba(2,132,199,0.1)] flex flex-col overflow-hidden will-change-transform"
                    initial={{ rotateY: 12, rotateX: 4, x: 20, opacity: 0 }}
                    animate={{
                        rotateY: 12,
                        rotateX: 4,
                        x: 0,
                        opacity: 1,
                        y: [-5, 5, -5]
                    }}
                    transition={{
                        y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                        opacity: { duration: 0.8 },
                        x: { type: "spring", stiffness: 100, damping: 20 }
                    }}
                >
                    {/* Mac-style Window Header */}
                    <div className="h-10 border-b border-slate-100 flex items-center px-4 gap-2 bg-slate-50/80">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        </div>
                        <div className="mx-auto flex items-center gap-1.5 bg-white px-3 py-1 rounded-md shadow-sm border border-slate-100">
                            <Globe2 size={12} className="text-emerald-500" />
                            <span className="text-[10px] font-semibold text-slate-500">GlobalSuite Dashboard</span>
                        </div>
                    </div>

                    {/* App Body - Dashboard Layout */}
                    <div className="flex-1 flex p-3 gap-3 bg-slate-50/30">
                        {/* Sidebar */}
                        <div className="w-12 rounded-xl bg-slate-100/50 border border-slate-100 flex flex-col items-center py-3 gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center border border-slate-200/50">
                                <Monitor size={16} className="text-emerald-500" />
                            </div>
                            <div className="w-6 h-6 rounded-md bg-slate-200/50" />
                            <div className="w-6 h-6 rounded-md bg-slate-200/50" />
                        </div>

                        {/* Main Content Area */}
                        <div className="flex-1 flex flex-col gap-3">
                            {/* Top Stats */}
                            <div className="flex gap-3">
                                <div className="flex-1 h-14 bg-white rounded-xl border border-slate-100 shadow-sm p-2 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                                        <Signal size={14} className="text-emerald-500" />
                                    </div>
                                    <div className="space-y-1.5 flex-1">
                                        <div className="w-1/2 h-2 bg-slate-200 rounded-full" />
                                        <div className="w-3/4 h-2 bg-slate-100 rounded-full" />
                                    </div>
                                </div>
                                <div className="flex-1 h-14 bg-white rounded-xl border border-slate-100 shadow-sm p-2 flex items-center justify-center">
                                    <BarChart2 size={24} className="text-slate-300" />
                                </div>
                            </div>
                            {/* Main Chart Placeholder */}
                            <div className="flex-1 bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex flex-col justify-end">
                                {/* Simulated chart bars */}
                                <div className="flex items-end justify-between h-full gap-2 px-2 opacity-40">
                                    {[40, 70, 45, 90, 60, 85].map((height, i) => (
                                        <motion.div
                                            key={i}
                                            className="w-full bg-emerald-500 rounded-t-sm"
                                            initial={{ height: "10%" }}
                                            animate={{ height: `${height}%` }}
                                            transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* 📱 Mobile App (Softphone VoIP) */}
                <motion.div
                    className="w-[30%] max-w-[160px] h-[55%] bg-slate-900 rounded-[2rem] border-[6px] border-slate-800 shadow-2xl relative overflow-hidden will-change-transform"
                    initial={{ rotateY: -15, rotateX: 5, x: -20, y: 15, opacity: 0 }}
                    animate={{
                        rotateY: -15,
                        rotateX: 5,
                        x: 0,
                        opacity: 1,
                        y: [10, 20, 10]
                    }}
                    transition={{
                        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                        opacity: { duration: 0.8, delay: 0.2 },
                        x: { type: "spring", stiffness: 100, damping: 20, delay: 0.2 }
                    }}
                >
                    {/* Dynamic Island */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[40%] h-4 bg-black rounded-full z-20 flex items-center justify-end px-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> {/* Status dot - este sí puede ser verde por ser semántica de "En línea" */}
                    </div>

                    {/* Screen Content */}
                    <div className="absolute inset-0 bg-slate-950 p-3 pt-10 flex flex-col">
                        {/* Active Call UI */}
                        <div className="text-center mb-4">
                            <p className="text-slate-400 text-[9px] font-medium uppercase tracking-wider mb-1">Ext 204 • Conectado</p>
                            <h3 className="text-white text-lg font-display font-light">00:14:23</h3>
                        </div>

                        {/* Dialpad Grid */}
                        <div className="grid grid-cols-3 gap-2 flex-1 place-content-center px-1">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((key, i) => (
                                <div key={i} className="aspect-square bg-slate-800/80 rounded-full flex items-center justify-center text-slate-300 font-medium text-sm border border-slate-700/50 shadow-inner">
                                    {key}
                                </div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-3 mt-4 mb-2">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                                <Mic size={14} className="text-slate-400" />
                            </div>
                            {/* Hang up / Call button */}
                            <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center border border-rose-500/30">
                                <Phone size={14} className="text-rose-400" style={{ transform: 'rotate(135deg)' }} />
                            </div>
                        </div>
                    </div>

                    {/* Screen Glare reflection */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent pointer-events-none" />
                </motion.div>

                {/* Network connection badge (Flotando entre ambos) */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 py-1.5 rounded-full shadow-lg border border-emerald-100 flex items-center gap-2 z-20"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, y: [-2, 2, -2] }}
                    transition={{ delay: 0.6, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[11px] font-bold text-slate-700 tracking-wide uppercase">Sincronizado</span>
                </motion.div>
            </div>
        </div>
    );
};

export default EquipamientoVisual;