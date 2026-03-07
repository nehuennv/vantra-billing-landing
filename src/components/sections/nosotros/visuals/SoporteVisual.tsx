
import { motion } from 'framer-motion';
import { HeadphonesIcon, MessageSquare, CheckCircle2, Wifi } from 'lucide-react';

const SoporteVisual = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden relative flex items-center justify-center border border-slate-200/60 shadow-2xl"
        >
            {/* Background Mesh/Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#0066FF0a,transparent_70%)]" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />

            {/* Animated Grid */}
            <div className="absolute inset-0 opacity-[0.03] overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                <motion.div
                    animate={{ y: [0, 24] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand/20 to-transparent"
                />
            </div>

            <div className="relative z-10 w-full max-w-lg px-8 py-12 flex flex-col items-center">

                {/* Central Support Core */}
                <div className="relative mb-16">
                    {/* Organic Pulsing Rings */}
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0.5, scale: 0.8 }}
                            animate={{
                                opacity: 0,
                                scale: [1, 2.5],
                                borderWidth: ["1px", "0px"]
                            }}
                            transition={{
                                duration: 3.5,
                                repeat: Infinity,
                                delay: i * 1.2,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="absolute inset-0 rounded-full border border-brand/30 shadow-[0_0_20px_rgba(0,102,255,0.1)]"
                        />
                    ))}

                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-10"
                    >
                        <div className="w-28 h-28 bg-white rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-brand/20 border border-brand/10 group overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            <HeadphonesIcon className="w-12 h-12 text-brand" strokeWidth={1.5} />

                            {/* Live status dot */}
                            <div className="absolute top-4 right-4 flex items-center gap-1.5">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                </span>
                            </div>
                        </div>

                        {/* Floating "Online" indicator */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="absolute -left-20 top-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
                        >
                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-none">Global Link</span>
                            <Wifi className="w-3 h-3 text-slate-400" />
                        </motion.div>

                        {/* Chat Suggestion */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7, duration: 1 }}
                            className="absolute -right-24 bottom-2 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-1 w-32"
                        >
                            <div className="flex gap-1">
                                {[0, 1, 2].map(i => (
                                    <motion.div
                                        key={i}
                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                        className="w-1.5 h-1.5 rounded-full bg-brand/40"
                                    />
                                ))}
                            </div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Analizando ticket...</span>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Dashboard Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full bg-white/60 backdrop-blur-2xl border border-white rounded-[2.5rem] p-8 shadow-[0_40px_100px_-20px_rgba(0,102,255,0.08)] relative"
                >
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-1">Centro de Excelencia</h4>
                            <p className="text-xs font-medium text-slate-500">Monitoreo Proactivo 24/7</p>
                        </div>
                        <div className="px-3 py-1.5 bg-brand/[0.03] border border-brand/10 rounded-xl">
                            <span className="text-[10px] font-bold text-brand uppercase tracking-widest leading-none">Tier 3 Support</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'SLA Cumplimiento', value: '99.99%', icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" /> },
                            { label: 'Tickets Activos', value: '0', icon: <MessageSquare className="w-4 h-4 text-brand" /> }
                        ].map((stat, i) => (
                            <div key={i} className="p-4 bg-white/40 border border-slate-100 rounded-2xl">
                                <div className="flex items-center gap-2 mb-2">
                                    {stat.icon}
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                                </div>
                                <span className="text-xl font-display font-bold text-slate-900">{stat.value}</span>
                            </div>
                        ))}
                    </div>

                    {/* Progress with Micro-animation */}
                    <div className="mt-8">
                        <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-3 px-1">
                            <span className="uppercase tracking-wider">Carga de Infraestructura</span>
                            <span className="text-emerald-500">Saludable</span>
                        </div>
                        <div className="h-3 bg-slate-100/50 rounded-full overflow-hidden border border-slate-200/40 p-[2px] relative">
                            <motion.div
                                initial={{ width: "0%" }}
                                animate={{ width: "42%" }}
                                transition={{ duration: 2, delay: 1, ease: "circOut" }}
                                className="h-full bg-gradient-to-r from-brand to-cyan-400 rounded-full relative"
                            >
                                <motion.div
                                    animate={{ opacity: [0.5, 1, 0.5], x: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute inset-y-0 w-12 bg-white/30 blur-md"
                                />
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SoporteVisual;
