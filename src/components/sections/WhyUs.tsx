import { motion } from 'framer-motion';
import {
    Layers,
    Zap,
    Handshake,
    HeadphonesIcon,
    Heart,
    Award,
} from 'lucide-react';

const reasons = [
    {
        icon: <Layers size={22} />,
        title: 'Soluciones',
        text: 'Te ofrecemos un servicio integral desde el momento cero del proyecto, optimizando la producción en cada etapa.',
    },
    {
        icon: <Zap size={22} />,
        title: 'Inmediatez',
        text: 'Contamos con especialistas y profesionales dispuestos a solucionar problemas de manera rápida y eficaz.',
    },
    {
        icon: <Handshake size={22} />,
        title: 'Alianzas',
        text: 'La diversidad de empresas con las que trabajamos nos permite brindarte las mejores soluciones disponibles en el mercado.',
    },
    {
        icon: <HeadphonesIcon size={22} />,
        title: 'Soporte Técnico',
        text: 'Tenemos un equipo de expertos disponibles las 24 hs. para evaluar y dar la mejor solución y respuesta.',
    },
    {
        icon: <Heart size={22} />,
        title: 'Cercanía y Orientación',
        text: 'Escuchamos al cliente y trabajamos junto a él como parte de su equipo, brindando asistencia rápida y precisa.',
    },
    {
        icon: <Award size={22} />,
        title: 'Experiencia',
        text: 'El know-how tecnológico adquirido desde 1996 nos brinda las claves para cumplir los objetivos de cada proyecto.',
    },
];

const WhyUs = () => {
    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-sm font-semibold uppercase tracking-widest text-brand">
                        Nuestro diferencial
                    </span>
                    <h2 className="mt-3 text-4xl font-display font-bold text-slate-900 max-w-xl mx-auto">
                        ¿Por qué elegirnos?
                    </h2>
                    <p className="mt-4 text-slate-500 max-w-lg mx-auto leading-relaxed">
                        Más de dos décadas perfeccionando nuestra propuesta de valor para empresas
                        que no toleran soluciones a medias.
                    </p>
                </motion.div>

                {/* Grid 3×2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((r, i) => (
                        <motion.div
                            key={r.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.07 }}
                            className="group bg-white rounded-3xl border border-slate-200 p-8 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/15 hover:border-brand/20"
                        >
                            {/* Icon */}
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-all duration-300">
                                {r.icon}
                            </div>
                            {/* Text */}
                            <div>
                                <h3 className="font-display font-bold text-slate-900 text-lg">
                                    {r.title}
                                </h3>
                                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                                    {r.text}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
