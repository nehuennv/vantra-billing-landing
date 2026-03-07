import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useContactStore } from '../../../store/useContactStore';
import { Badge } from '../../ui/Badge';
import soporteHeroImg from '../../../img/servicesImages/soporte-tecnico.webp';

const SoporteHero = () => {
    const openModal = useContactStore(s => s.openModal);
    const { scrollYProgress } = useScroll();

    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    return (
        <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden">
            <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sky-100/50 via-white/0 to-white/0" />
            </motion.div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                    {/* Left Text Column */}
                    <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                        <Badge delay={0} className="mb-6">
                            Respuesta Inmediata y Especializada
                        </Badge>

                        <motion.h1
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                        >
                            ¿Tu Central Telefónica dejó de funcionar? <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">No quedes incomunicado.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-base md:text-lg lg:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl"
                        >
                            Especialistas en reparación, programación y mantenimiento de centrales multimarca: Avaya, Panasonic, Siemens, Asterisk, Nexo y más. Brindamos soporte técnico urgente, tanto presencial como remoto, para que tu operación no se detenga.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="mt-10 flex flex-col sm:flex-row items-center gap-6"
                        >
                            <button
                                onClick={() => openModal()}
                                className="group relative inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_15px_40px_rgba(15,23,42,0.25)] hover:bg-slate-800 transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none"
                            >
                                Solicitar Técnico de Urgencia
                                <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-300 group-hover:text-white" />
                            </button>
                        </motion.div>
                    </div>

                    {/* Right Image Placeholder Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="col-span-1 lg:col-span-5 relative w-full h-[300px] sm:h-[400px] lg:h-[500px]"
                    >
                        <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero bg-gradient-to-br from-slate-100 to-sky-50 text-slate-400 font-medium">
                            <img
                                src={soporteHeroImg}
                                alt="Soporte y reparación de centrales telefónicas"
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 opacity-90"
                                onError={(e) => {
                                    // Fallback temporal si la imagen aún no se subió
                                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop';
                                }}
                            />
                            <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-60 z-10 mix-blend-multiply rounded-3xl pointer-events-none" />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default SoporteHero;
