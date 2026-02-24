import { motion } from 'framer-motion';
import { Globe, Shield, Users } from 'lucide-react';

const highlights = [
    {
        icon: <Globe size={20} />,
        title: 'Presencia Internacional',
        text: 'Argentina, Miami (U.S.A.) y México. Servicios activos en Latinoamérica y España.',
    },
    {
        icon: <Shield size={20} />,
        title: 'Soporte Integral',
        text: 'Desde la asesoría de productos, capacitación y logística hasta el soporte técnico y mercadeo.',
    },
    {
        icon: <Users size={20} />,
        title: 'Extensión de tu Equipo',
        text: 'Trabajamos como socios estratégicos, formando parte del equipo de cada cliente.',
    },
];

const About = () => {
    return (
        <section id="nosotros" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* ── Left: Copy institucional ──────────────────────────────────── */}
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <span className="text-sm font-semibold uppercase tracking-widest text-brand">
                            Sobre Nosotros
                        </span>
                        <h2 className="mt-3 text-4xl font-display font-bold text-slate-900 leading-tight max-w-lg">
                            Más de{' '}
                            <span className="text-brand">26 años</span>{' '}
                            conectando empresas líderes
                        </h2>
                        <p className="mt-6 text-slate-500 text-lg leading-relaxed">
                            Llevamos a cada cliente soluciones de comunicación rápidas y
                            funcionales con productos de última tecnología.
                        </p>
                        <p className="mt-4 text-slate-500 leading-relaxed">
                            Nos destacamos por proveer tecnología virtual a compañías líderes
                            en Latinoamérica, España y U.S.A. Somos socios estratégicos de
                            nuestros clientes para crear alianzas y convertirnos en una
                            extensión de sus equipos.
                        </p>
                        <p className="mt-4 text-slate-500 leading-relaxed">
                            Trabajamos de manera integral desde la asesoría de productos,
                            capacitación, generación de negocio, logística, soporte técnico y
                            mercadeo.
                        </p>
                        <a
                            href="/contacto"
                            className="inline-flex items-center gap-2 mt-8 bg-brand text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-brand/30 hover:bg-brand-dark transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40"
                        >
                            Solicitar atención personalizada
                        </a>
                    </motion.div>

                    {/* ── Right: highlights ──────────────────────────────────────────── */}
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                        className="flex flex-col gap-5"
                    >
                        {highlights.map((h, i) => (
                            <motion.div
                                key={h.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                                className="flex items-start gap-5 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand/20 hover:shadow-md hover:shadow-brand/10 transition-all duration-300"
                            >
                                <div className="flex-shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand/10 text-brand">
                                    {h.icon}
                                </div>
                                <div>
                                    <h3 className="font-display font-semibold text-slate-900">{h.title}</h3>
                                    <p className="mt-1 text-sm text-slate-500 leading-relaxed">{h.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
