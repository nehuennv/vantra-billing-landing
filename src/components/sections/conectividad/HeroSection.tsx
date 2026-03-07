import { motion, MotionValue } from 'framer-motion';
import { Badge } from '../../../components/ui/Badge';
import { ArrowRight } from 'lucide-react';
import dataCenterImg from '../../../img/servicesImages/internet.webp';

interface HeroSectionProps {
    heroY: MotionValue<number>;
    heroOpacity: MotionValue<number>;
}

const HeroSection = ({ heroY, heroOpacity }: HeroSectionProps) => (
    <section className="relative w-full pt-24 pb-12 md:pt-36 md:pb-16 px-6 overflow-hidden border-b border-slate-200">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-50/50 via-white/0 to-white/0" />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                {/* Hero Text */}
                <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                    <Badge className="mb-6 bg-slate-50 border-slate-200 text-slate-600">
                        Internet & Datos
                    </Badge>
                    <motion.h1
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
                    >
                        Velocidad que <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">
                            no conoce límites.
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-base md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl mb-10"
                    >
                        Redefinimos la conectividad corporativa con un backbone de fibra óptica diseñado para tolerancia a fallos cero, latencia ultra baja y un rendimiento absoluto en todo momento.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-6"
                    >
                        <button className="group relative inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_15px_40px_rgba(15,23,42,0.25)] hover:bg-slate-800 transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none">
                            Agendar Asesoría
                            <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-300 group-hover:text-white" />
                        </button>
                    </motion.div>
                </div>

                {/* Hero Visual */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="col-span-1 lg:col-span-5 relative w-full aspect-[4/3] md:aspect-auto h-[300px] md:h-[450px]"
                >
                    <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero bg-gradient-to-br from-slate-100 to-cyan-50/30">
                        <img
                            src={dataCenterImg}
                            alt="Infraestructura de centro de datos"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 opacity-90"
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                    </div>
                </motion.div>

            </div>
        </div>
    </section>
);

export default HeroSection;
