import { motion } from 'framer-motion';
import { Badge } from '../../ui/Badge';

const HeroNosotros = () => {
    return (
        <section className="relative px-6 pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-100 via-white to-white" />

            <div className="max-w-7xl mx-auto relative z-10 w-full flex flex-col items-start text-left">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">

                    <div className="col-span-1 lg:col-span-7 flex flex-col items-start">
                        <Badge delay={0} className="mb-6 uppercase tracking-wider text-xs">
                            Nuestra Historia
                        </Badge>

                        <motion.h1
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                        >
                            Conocé a GlobalTech.
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-base md:text-lg lg:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl"
                        >
                            El socio tecnológico confiable de las empresas líderes. Llevamos más de 26 años proveyendo soluciones de conectividad y tecnología virtual a compañías de primer nivel. No somos solo un proveedor; somos una extensión estratégica de tu equipo.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="col-span-1 lg:col-span-5 flex w-full justify-start lg:justify-end gap-10 md:gap-12 flex-wrap sm:flex-nowrap pt-8 lg:pt-0 border-t border-slate-100 lg:border-t-0"
                    >
                        <div className="flex flex-col">
                            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900">1996</span>
                            <span className="text-xs md:text-sm font-semibold text-slate-500 uppercase tracking-widest mt-2">Fundación</span>
                        </div>
                        <div className="w-[1px] h-16 bg-slate-200 hidden sm:block" />
                        <div className="flex flex-col">
                            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900">+26</span>
                            <span className="text-xs md:text-sm font-semibold text-slate-500 uppercase tracking-widest mt-2">Años Exp.</span>
                        </div>
                        <div className="w-[1px] h-16 bg-slate-200 hidden sm:block" />
                        <div className="flex flex-col">
                            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-brand">100%</span>
                            <span className="text-xs md:text-sm font-semibold text-slate-500 uppercase tracking-widest mt-2">Confiabilidad</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroNosotros;
