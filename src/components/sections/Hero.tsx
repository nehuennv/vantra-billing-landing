import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import NetworkCanvas from '../ui/NetworkCanvas';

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
        <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center bg-slate-50 overflow-hidden px-6">
            {/* Interactive network canvas */}
            <NetworkCanvas />


            {/* Badge */}
            <motion.span
                custom={0}
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative inline-flex items-center gap-2 rounded-full bg-white text-brand px-5 py-1.5 text-sm font-semibold mb-6 ring-1 ring-brand/25 shadow-sm"
            >
                <Zap size={14} />
                Infraestructura Enterprise · Más de 26 años
            </motion.span>

            {/* Headline */}
            <motion.h1
                custom={0.1}
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative font-display font-bold tracking-tight text-slate-900 text-5xl md:text-7xl leading-[1.08] max-w-4xl"
            >
                La Red que mueve a la{' '}
                <span className="text-brand">Empresa</span>{' '}
                del futuro
            </motion.h1>

            {/* Paragraph */}
            <motion.p
                custom={0.2}
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative mt-6 text-slate-500 text-lg md:text-xl max-w-2xl leading-relaxed"
            >
                Soluciones de conectividad, cloud e infraestructura diseñadas para empresas
                que no pueden permitirse interrupciones.{' '}
                <span className="text-slate-700 font-medium">Disponibilidad 99.9% garantizada.</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
                custom={0.3}
                initial="hidden"
                animate="visible"
                variants={variants}
                className="relative mt-10 flex flex-col sm:flex-row items-center gap-4"
            >
                <a
                    href="/contacto"
                    className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-brand/30 hover:bg-brand-dark transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40"
                >
                    Solicitar Cotización
                    <ArrowRight size={18} />
                </a>
                <a
                    href="/conectividad"
                    className="inline-flex items-center gap-2 bg-white text-slate-900 font-semibold px-7 py-3.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-all duration-300"
                >
                    Ver Soluciones
                </a>
            </motion.div>
        </section>
    );
};

export default Hero;
