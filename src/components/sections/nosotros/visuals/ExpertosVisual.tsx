
import { motion } from 'framer-motion';
import { Network, ShieldCheck, GitCommit } from 'lucide-react';

const ExpertosVisual = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative flex items-center justify-center border border-slate-200/60 shadow-xl"
        >
            {/* Soft Ambient Light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Decorative Dots Pattern */}
            <div className="absolute inset-0 opacity-[0.2] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"
                style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <div className="relative z-10 w-full max-w-sm flex flex-col gap-5 px-8">
                {[
                    { title: 'Arquitectura Cloud', icon: <Network className="w-5 h-5" />, delay: 0 },
                    { title: 'Seguridad Perimetral', icon: <ShieldCheck className="w-5 h-5" />, delay: 0.1 },
                    { title: 'Despliegues Complejos', icon: <GitCommit className="w-5 h-5" />, delay: 0.2 }
                ].map((node, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ x: -30, opacity: 0, filter: 'blur(10px)' }}
                        animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
                        transition={{
                            delay: 0.2 + node.delay,
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        whileHover={{ x: 10, backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                        className="w-full bg-white/60 backdrop-blur-xl rounded-2xl border border-slate-200/50 p-5 flex items-center gap-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] transition-all duration-300"
                    >
                        <motion.div
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.4 + node.delay, type: 'spring' }}
                            className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 shadow-inner"
                        >
                            {node.icon}
                        </motion.div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-slate-800 tracking-tight">{node.title}</h4>
                            <div className="flex items-center gap-2 mt-1.5">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i <= 4 ? 'bg-brand' : 'bg-slate-200'}`} />
                                    ))}
                                </div>
                                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Mastered</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default ExpertosVisual;
