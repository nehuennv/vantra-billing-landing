import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import NetworkCanvas from '../ui/NetworkCanvas';
import { Badge } from '../ui/Badge';

const variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' as const, delay },
    }),
};

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden px-6">
            {/* Interactive network canvas */}
            <NetworkCanvas />

            {/* Cielo Celeste de Alta Intensidad */}
            <div className="absolute top-[-30%] right-[-15%] w-[1000px] h-[1000px] bg-blue-400/20 blur-[120px] rounded-full pointer-events-none" />


            {/* Badge */}
            <Badge delay={0.3} className="mb-6 ring-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <Zap size={14} />
                Infraestructura Enterprise
            </Badge>

            {/* Headline */}
            <motion.h1
                custom={0.4} // Increased by 0.3s
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative font-display font-bold tracking-tight text-slate-900 text-5xl sm:text-6xl md:text-[5.5rem] leading-[1.05] max-w-4xl"
            >
                El núcleo de{' '}
                <span className="bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">tu operación digital.</span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p
                custom={0.5} // Increased by 0.3s
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative mt-6 text-slate-500 text-lg md:text-xl max-w-2xl leading-relaxed"
            >
                Diseñamos y operamos <span className="font-semibold text-slate-700">redes de fibra corporativa</span> y <span className="font-semibold text-slate-700">ecosistemas cloud</span>.{' '}
                <span className="font-semibold text-slate-700">Ingeniería sólida</span> para que la tecnología acompañe tu crecimiento <span className="font-semibold text-slate-700">sin cuellos de botella</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
                custom={0.6} // Increased by 0.3s
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-4 sm:px-0"
            >
                <a
                    href="/contacto"
                    className="group inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-brand/30 hover:bg-brand-dark transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/40 w-full sm:w-auto"
                >
                    Agendar Asesoría
                    <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </a>
                <a
                    href="/conectividad"
                    className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-semibold px-7 py-3.5 rounded-full border border-slate-200 shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md w-full sm:w-auto"
                >
                    Ver Soluciones
                </a>
            </motion.div>
        </section>
    );
};

export default Hero;
