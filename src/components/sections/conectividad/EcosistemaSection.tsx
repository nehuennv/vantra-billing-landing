import { motion } from 'framer-motion';
import { Badge } from '../../../components/ui/Badge';
import { CheckCircle2 } from 'lucide-react';
import { SpotlightCard } from '../../ui/MotionSpotlightCard';
import CorporateDashboardVisual from './visuals/CorporateDashboardVisual';
import ISPServerVisual from './visuals/ISPServerVisual';

const fadeInVariant = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } }
};

const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const EcosistemaSection = () => (
    <section className="relative py-16 md:py-20 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center mb-12 md:mb-16"
            >
                <Badge showPulse={false} className="mb-6 uppercase tracking-[0.2em] text-xs">
                    Ecosistema
                </Badge>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
                    Dos mundos.{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">
                        Una infraestructura implacable.
                    </span>
                </h2>
                <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                    Ya sea que dirijas una corporación global o alimentes tu propia red ISP, adaptamos la tecnología a tu máxima exigencia.
                </p>
            </motion.div>

            {/* Service Rows — Z-Pattern */}
            <div className="flex flex-col divide-y divide-slate-100">

                {/* Fase 1: Corporativo */}
                <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 items-center py-12 md:py-16">
                    {/* Text Side (Left) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2, margin: "100px" }}
                        variants={staggerContainer}
                    >
                        <motion.span variants={fadeInVariant} className="inline-block text-xs font-semibold uppercase tracking-widest text-brand">
                            Fase 1: Corporativo
                        </motion.span>
                        <motion.h3 variants={fadeInVariant} className="mt-3 text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-snug">
                            "Para empresas que consideran el 'tiempo de inactividad' como una palabra prohibida."
                        </motion.h3>

                        <motion.ul variants={staggerContainer} className="mt-8 flex flex-col gap-4">
                            {[
                                'Velocidad simétrica y estabilidad absoluta.',
                                'Redundancia y seguridad de datos.',
                                'Escalabilidad instantánea.'
                            ].map((b, idx) => (
                                <motion.li
                                    key={idx}
                                    variants={{
                                        hidden: { opacity: 0, x: -14 },
                                        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } }
                                    }}
                                    className="flex items-center gap-3 text-slate-700 font-medium"
                                >
                                    <CheckCircle2 size={20} className="text-brand flex-shrink-0" />
                                    {b}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>

                    {/* Visual Side (Right) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2, margin: "100px" }}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <SpotlightCard className="group aspect-[4/3] rounded-[2rem] relative overflow-hidden transition-all duration-500 ease-out shadow-sm hover:shadow-md border border-slate-200/60 bg-white/50 backdrop-blur-sm">
                            <CorporateDashboardVisual />
                        </SpotlightCard>
                    </motion.div>
                </div>

                {/* Fase 2: Proveedores ISP */}
                <div className="flex flex-col-reverse lg:flex-row-reverse gap-12 lg:gap-16 items-center py-12 md:py-16">
                    {/* Text Side (Right) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                        variants={staggerContainer}
                    >
                        <motion.span variants={fadeInVariant} className="inline-block text-xs font-semibold uppercase tracking-widest text-brand">
                            Fase 2: Proveedores ISP
                        </motion.span>
                        <motion.h3 variants={fadeInVariant} className="mt-3 text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-snug">
                            "Para ISPs que necesitan un backbone de acero para sostener a sus propios clientes."
                        </motion.h3>

                        <motion.ul variants={staggerContainer} className="mt-8 flex flex-col gap-4">
                            {[
                                'Conectividad mayorista de alta capacidad.',
                                'Uptime garantizado. Cero cuellos de botella.',
                                'Expansión de mercado sin límites físicos.'
                            ].map((b, idx) => (
                                <motion.li
                                    key={idx}
                                    variants={{
                                        hidden: { opacity: 0, x: -14 },
                                        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } }
                                    }}
                                    className="flex items-center gap-3 text-slate-700 font-medium"
                                >
                                    <CheckCircle2 size={20} className="text-brand flex-shrink-0" />
                                    {b}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>

                    {/* Visual Side (Left) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2, margin: "100px" }}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <SpotlightCard className="group aspect-[4/3] rounded-[2rem] relative overflow-hidden transition-all duration-500 ease-out shadow-sm hover:shadow-md border border-slate-200/60 bg-white/50 backdrop-blur-sm">
                            <ISPServerVisual />
                        </SpotlightCard>
                    </motion.div>
                </div>

            </div>
        </div>
    </section>
);

export default EcosistemaSection;
