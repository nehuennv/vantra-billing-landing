import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import DotGrid from '../ui/DotGrid';

const BottomCTA = () => {
    return (
        <section className="py-16 px-6 relative overflow-hidden">
            {/* Decorative dot grids */}
            <DotGrid cols={7} rows={5} className="absolute top-6 left-6" />
            <DotGrid cols={6} rows={4} className="absolute bottom-6 right-6" />
            <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="relative max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center overflow-hidden shadow-2xl"
            >
                {/* Decorative glows */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-brand/25 blur-3xl"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl"
                />

                {/* Content */}
                <div className="relative">
                    <span className="inline-block text-sm font-semibold uppercase tracking-widest text-brand mb-4">
                        Hablemos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
                        ¿Listo para escalar tu{' '}
                        <span className="text-brand">infraestructura</span>?
                    </h2>
                    <p className="mt-5 text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
                        Un especialista de GlobalTech te contactará en menos de 24 horas para
                        diseñar la solución ideal para tu empresa.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
                        <a
                            href="/contacto"
                            className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-9 py-4 rounded-full text-lg shadow-lg shadow-brand/30 hover:bg-brand-dark transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40"
                        >
                            Hablar con un Experto
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="tel:08003459292"
                            className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-7 py-4 rounded-full text-base border border-white/10 hover:bg-white/15 transition-all duration-300"
                        >
                            <Phone size={17} />
                            0800-345-9292
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default BottomCTA;
