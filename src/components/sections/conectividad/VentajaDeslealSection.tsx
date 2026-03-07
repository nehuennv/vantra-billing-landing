import { motion } from 'framer-motion';
import { Badge } from '../../ui/Badge';
import { TerminalSquare, ShieldCheck, Network, CheckCircle2 } from 'lucide-react';
import TerminalVisual from './visuals/TerminalVisual';
import ShieldVisual from './visuals/ShieldVisual';
import BlueprintVisual from './visuals/BlueprintVisual';


/* ═══════════════════════════════════════════════════════════════════════
   MAIN SECTION
   ═══════════════════════════════════════════════════════════════════════ */

const VentajaDeslealSection = () => (
    <section className="py-16 md:py-20 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6">

            {/* Cabecera */}
            <motion.div
                className="mb-12 md:mb-16 text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <Badge className="mb-4 bg-slate-50 border-slate-200 text-slate-600">
                    Por qué somos superiores
                </Badge>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-4">
                    La Ventaja <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">Desleal</span>
                </h2>
                <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium">
                    Nuestra infraestructura y soporte técnico especializado están diseñados para operar por encima del estándar de la industria, brindándote una ventaja competitiva real frente a otras empresas.
                </p>
            </motion.div>

            {/* Alternating Rows */}
            <div className="flex flex-col divide-y divide-slate-100">

                {/* ── Item 1: Soporte NOC ── */}
                <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center py-12 md:py-16">
                    {/* Text Side (Left) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6 border border-cyan-100/50">
                            <TerminalSquare className="text-cyan-600" size={24} />
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4 leading-tight">
                            Soporte NOC 24/7<br />de Nivel Experto
                        </h3>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-md mb-8">
                            Nunca hablas con un bot. Monitoreo proactivo y resolución ultra-rápida por ingenieros certificados de Nivel 3.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['Monitoreo en tiempo real', 'Resolución < 15 min', 'Ingenieros L3'].map((tag) => (
                                <span key={tag} className="text-xs font-semibold text-cyan-700 bg-cyan-50 px-3 py-1.5 rounded-lg border border-cyan-100/60 transition-colors hover:bg-cyan-100/40">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="w-full lg:w-1/2 aspect-[4/3] relative rounded-[2rem] overflow-hidden border border-slate-200/50 bg-slate-50/30 transition-colors duration-300 hover:border-cyan-400/60"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    >
                        <TerminalVisual />
                    </motion.div>
                </div>


                {/* ── Item 2: Conectividad Inquebrantable ── */}
                <div className="flex flex-col-reverse lg:flex-row-reverse gap-12 lg:gap-20 items-center py-12 md:py-16">
                    {/* Text Side (Right) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 border border-emerald-100/50">
                            <ShieldCheck className="text-emerald-600" size={24} />
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4 leading-tight">
                            Conectividad Inquebrantable
                        </h3>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-md mb-8">
                            Topología en anillo y múltiple redundancia. Diseñamos redes que garantizan un uptime continuo incluso en escenarios críticos.
                        </p>
                        <ul className="space-y-4">
                            {['Múltiple redundancia BGP', 'Topología en anillo auto-curativa', 'Uptime garantizado 99.9%'].map((item) => (
                                <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                                    <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        className="w-full lg:w-1/2 aspect-[4/3] relative rounded-[2rem] overflow-hidden border border-emerald-100/50 bg-emerald-50/10 transition-colors duration-300 hover:border-emerald-400/60"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    >
                        <ShieldVisual />
                    </motion.div>
                </div>


                {/* ── Item 3: Arquitectura Personalizada ── */}
                <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center py-12 md:py-16">
                    {/* Text Side (Left) */}
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6 border border-cyan-100/50">
                            <Network className="text-brand" size={24} />
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4 leading-tight">
                            Arquitectura Personalizada
                        </h3>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-md mb-8">
                            No creemos en "una solución para todos". Diseñamos hardware y enrutamiento específico para tu topología crítica.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {['BGP / OSPF dedicado', 'Diseño a medida', 'Hardware enterprise', 'Optimización de rutas'].map((item) => (
                                <div key={item} className="flex items-center gap-3 text-slate-700 font-semibold text-sm bg-slate-50/80 p-3 rounded-xl border border-slate-200/50">
                                    <CheckCircle2 size={16} className="text-brand flex-shrink-0" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="w-full lg:w-1/2 aspect-[4/3] relative rounded-[2rem] overflow-hidden border border-slate-200/50 bg-slate-50/30 transition-colors duration-300 hover:border-cyan-400/60"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    >
                        <BlueprintVisual />
                    </motion.div>
                </div>

            </div>
        </div>
    </section>
);

export default VentajaDeslealSection;