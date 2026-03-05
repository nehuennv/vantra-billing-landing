const fs = require('fs');

const bgDotsPath = 'd:\\Vantra\\vantra-landing-billing\\src\\pages\\Conectividad.tsx';
let content = fs.readFileSync(bgDotsPath, 'utf8');

// The replacement code for Phase 1
const phase1Replacement = `                {/* ──────────── 2. EL ECOSISTEMA GLOBALTECH (Stacking Feature Sections) ──────────── */}
                <section className="relative py-24 mb-10 w-full overflow-hidden bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        {/* Section Header */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="text-center mb-16 md:mb-24"
                        >
                            <Badge showPulse={false} className="mb-6 uppercase tracking-[0.2em] text-xs">
                                Ecosistema
                            </Badge>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
                                Dos mundos.{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">
                                    Una infraestructura implacable.
                                </span>
                            </h2>
                            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                                Ya sea que dirijas una corporación global o alimentes tu propia red ISP, adaptamos la tecnología a tu máxima exigencia.
                            </p>
                        </motion.div>

                        {/* Service Rows — Z-Pattern */}
                        <div className="flex flex-col divide-y divide-slate-100">

                            {/* Fase 1: Corporativo */}
                            <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-center py-16 md:py-20">
                                {/* Text Side (Left) */}
                                <motion.div
                                    className="w-full md:w-1/2"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: '-80px' }}
                                    variants={{
                                        hidden: {},
                                        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                                    }}
                                >
                                    <motion.span
                                        variants={{
                                            hidden: { opacity: 0, y: 16 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                                        }}
                                        className="inline-block text-xs font-semibold uppercase tracking-widest text-brand"
                                    >
                                        Fase 1: Corporativo
                                    </motion.span>
                                    <motion.h3
                                        variants={{
                                            hidden: { opacity: 0, y: 16 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                                        }}
                                        className="mt-3 text-3xl font-display font-bold text-slate-900 leading-snug"
                                    >
                                        "Para empresas que consideran el 'tiempo de inactividad' como una palabra prohibida."
                                    </motion.h3>

                                    <motion.ul
                                        variants={{
                                            hidden: {},
                                            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                                        }}
                                        className="mt-8 flex flex-col gap-4"
                                    >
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
                                    className="w-full md:w-1/2"
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                                >
                                    <div className="group aspect-[4/3] rounded-[2rem] relative overflow-hidden transition-all duration-500 ease-out shadow-[0_8px_32px_-8px_rgba(14,165,233,0.15)] bg-slate-900/5">
                                        <div className="absolute -inset-px bg-[radial-gradient(600px_circle_at_50%_50%,rgba(14,165,233,0.15),transparent_40%)]" />
                                        <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_0_0_1px_rgba(14,165,233,0.4)] z-[1]" />
                                        <div className="absolute inset-2 md:inset-4 bg-slate-900 rounded-[1.5rem] overflow-hidden z-[2]">
                                            <CorporateDashboardVisual />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>`;

// Find exact string points
const startMarker = "                {/* ──────────── 2. EL ECOSISTEMA GLOBALTECH (Scroll Interactivo) ──────────── */}";
const endMarker = "                                </motion.div>";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker, startIndex) + endMarker.length;

if (startIndex === -1 || endIndex < startIndex) {
    console.error("Could not find boundaries.");
    process.exit(1);
}

content = content.substring(0, startIndex) + phase1Replacement + content.substring(endIndex);

fs.writeFileSync(bgDotsPath, content, 'utf8');
console.log("Replaced Phase 1");
