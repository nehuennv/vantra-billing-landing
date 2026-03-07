import { motion } from 'framer-motion';
import { SpotlightCard } from '../../ui/MotionSpotlightCard';

const DecisionEstrategica = () => {
    return (
        <section className="relative py-24 mb-10 w-full overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 rounded-full bg-brand/10 text-brand px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-brand/20 mb-6 shadow-sm"
                >
                    Decisión Estratégica
                </motion.div>
                <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
                    ¿Reparar o <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">Evolucionar?</span>
                </h3>
                <p className="text-slate-500 text-base md:text-lg max-w-3xl mx-auto">
                    Si tu central actual falla frecuentemente o los repuestos son difíciles de conseguir, es el momento ideal para modernizarte. Compará los beneficios de dar el salto tecnológico con Globaltech.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <SpotlightCard
                    spotlightColor="rgba(14, 165, 233, 0.08)"
                    className="w-full flex flex-col border border-slate-200/80 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_80px_-10px_rgba(14,165,233,0.15)] transition-all duration-500 overflow-hidden group/main"
                >
                    <div className="flex flex-col lg:flex-row items-stretch">

                        {/* ── LEFT HALF: Central Convencional (Legacy) ── */}
                        <motion.div
                            className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-slate-900 relative overflow-hidden"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="absolute -top-20 -left-20 w-[300px] h-[300px] rounded-full bg-red-500/10 blur-[100px] pointer-events-none" />
                            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

                            <div className="relative z-10">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                    className="inline-flex items-center gap-2 rounded-full bg-red-500/10 text-red-400 px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-red-500/20 mb-8 self-start"
                                >
                                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                                    Central Convencional
                                </motion.div>

                                <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-display font-extrabold text-white leading-[1.1] mb-5 tracking-tight">
                                    Tecnología <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Legacy</span>
                                </h3>

                                <div className="space-y-4">
                                    {[
                                        'Depende de cableado físico propenso a cortes y fallas ocultas.',
                                        'Costos elevados de mantenimiento in-situ y repuestos caros.',
                                        'Atada a la oficina física (Rigidez absoluta del personal).',
                                        'Funciones de operadora y voz limitadas a tecnología vieja.'
                                    ].map((bullet, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -15 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                                            className="flex items-start gap-3.5 group/bullet"
                                        >
                                            <div className="mt-0.5 w-7 h-7 rounded-lg bg-red-500/15 border border-red-500/20 text-red-400 flex items-center justify-center shrink-0 group-hover/bullet:bg-red-500/25 group-hover/bullet:scale-110 transition-all duration-300">
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </div>
                                            <span className="text-slate-300 font-medium text-sm lg:text-[15px] leading-relaxed group-hover/bullet:text-white transition-colors duration-300">{bullet}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* ── RIGHT HALF: Nueva Telefonía IP / Virtual ── */}
                        <motion.div
                            className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white via-sky-50/30 to-emerald-50/20 relative overflow-hidden"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                        >
                            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand/6 blur-[100px] pointer-events-none" />

                            <div className="relative z-10">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-600 px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-emerald-200 mb-8 self-start shadow-sm"
                                >
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    Nueva Generación
                                </motion.div>

                                <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-display font-extrabold text-slate-900 leading-[1.1] mb-5 tracking-tight">
                                    Telefonía <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">IP / Virtual</span>
                                </h3>

                                <div className="space-y-4">
                                    {[
                                        'Funciona sobre tu red de Internet actual, sin cables extras.',
                                        'Escalabilidad inmediata y sin inversión en hardware dedicado.',
                                        'Movilidad total: atendé a tus clientes desde tu móvil o PC.',
                                        'Inteligencia: IA, Omnicanalidad e integración fácil con CRMs.'
                                    ].map((bullet, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: 15 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                                            className="flex items-start gap-3.5 group/bullet"
                                        >
                                            <div className="mt-0.5 w-7 h-7 rounded-lg bg-brand/10 border border-brand/20 text-brand flex items-center justify-center shrink-0 shadow-sm group-hover/bullet:bg-brand group-hover/bullet:text-white group-hover/bullet:scale-110 transitiion-all duration-300">
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-slate-700 font-medium text-sm lg:text-[15px] leading-relaxed group-hover/bullet:text-slate-900 transition-colors duration-300">{bullet}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </SpotlightCard>
            </div>
        </section>
    );
};

export default DecisionEstrategica;
