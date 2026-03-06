
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

const CertificadaVisual = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full bg-slate-50/50 rounded-[2.5rem] overflow-hidden relative flex flex-col items-center justify-center border border-slate-200/60 shadow-inner group"
        >
            {/* Minimalist Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-40 group-hover:opacity-60 transition-opacity duration-700" />

            {/* Soft Ambient Light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand/5 blur-[80px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center gap-12">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.1
                    }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    className="w-32 h-32 bg-white rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center justify-center relative"
                >
                    <ShieldCheck className="w-12 h-12 text-slate-800" strokeWidth={1.5} />

                    {/* Decorative Ring */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-brand/10 scale-110 animate-[ping_3s_ease-in-out_infinite]" />
                </motion.div>

                <div className="flex gap-6">
                    {['ISO 27001', 'SOC 2', 'Tier III'].map((cert, i) => (
                        <motion.div
                            key={cert}
                            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            transition={{
                                delay: 0.3 + (i * 0.1),
                                ease: [0.16, 1, 0.3, 1],
                                duration: 0.8
                            }}
                            className="flex flex-col items-center gap-3"
                        >
                            <motion.div
                                whileHover={{ y: -5, scale: 1.1 }}
                                className="w-14 h-14 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center relative overflow-hidden group/badge"
                            >
                                <CheckCircle2 className="w-6 h-6 text-emerald-500 z-10" />
                                <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300" />
                            </motion.div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{cert}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default CertificadaVisual;
