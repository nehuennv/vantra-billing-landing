import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Zap, LayoutDashboard, Phone, Monitor, CheckCircle2, Bot, SlidersHorizontal, ShieldCheck } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import DotGrid from '../components/ui/DotGrid';
import { useContactStore } from '../store/useContactStore';

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay: number) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.6, ease: 'easeOut' as const, delay },
    }),
};

/* ─── Bullet renderer ─── */
const Bullet = ({ text, idx }: { text: string; idx: number }) => {
    const colonIdx = text.indexOf(':');
    const hasBold = colonIdx > 0 && colonIdx < 40;

    return (
        <motion.li
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="flex items-start gap-3 text-slate-600 text-[15px] group/b"
        >
            <CheckCircle2 size={18} className="text-brand mt-0.5 shrink-0 transition-transform duration-300 group-hover/b:scale-110" strokeWidth={2.2} />
            <span className="leading-relaxed transition-colors duration-300 group-hover/b:text-slate-800">
                {hasBold ? (
                    <>
                        <strong className="text-slate-800 font-semibold">{text.slice(0, colonIdx)}:</strong>
                        {text.slice(colonIdx + 1)}
                    </>
                ) : text}
            </span>
        </motion.li>
    );
};

/* ─── Section wrapper for feature showcases ─── */
interface ShowcaseProps {
    icon: React.ReactNode;
    subtitle: string;
    title: string;
    description?: string;
    bullets: string[];
    image?: string;
    imageAlt?: string;
    imageOnLeft?: boolean;
}

const FeatureSection = ({ icon, subtitle, title, description, bullets, image, imageAlt, imageOnLeft = false }: ShowcaseProps) => (
    <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 mb-12">
            <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
            <div className={`flex flex-col ${image ? (imageOnLeft ? 'lg:flex-row-reverse' : 'lg:flex-row') : ''} items-center gap-10 lg:gap-16`}>
                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className={`w-full ${image ? 'flex-1' : 'max-w-4xl mx-auto'}`}
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center border border-sky-100">
                            {icon}
                        </div>
                        <span className="text-sm font-semibold uppercase tracking-widest text-brand">{subtitle}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-slate-900 tracking-tight mb-4 leading-tight">
                        {title}
                    </h2>
                    {description && (
                        <p className="text-slate-500 text-base md:text-lg leading-relaxed mb-6 max-w-xl font-normal">{description}</p>
                    )}
                    <ul className="space-y-3">
                        {bullets.map((b, i) => <Bullet key={i} text={b} idx={i} />)}
                    </ul>
                </motion.div>
                {/* Image */}
                {image && (
                    <motion.div
                        initial={{ opacity: 0, x: imageOnLeft ? -20 : 20, scale: 0.97 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                        className="flex-1 w-full relative group"
                    >
                        <div className="absolute -inset-3 bg-gradient-to-br from-brand/8 via-transparent to-sky-200/15 rounded-2xl blur-2xl opacity-70 pointer-events-none transition-opacity duration-500 group-hover:opacity-100" />
                        <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-900/8 border border-slate-200/60 bg-white transition-all duration-500 ease-out group-hover:shadow-2xl group-hover:border-brand/20">
                            <img src={image} alt={imageAlt || title} className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" loading="lazy" />
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    </section>
);

/* ─── Features Grid data ─── */
const featuresGrid = [
    {
        category: 'Automatización',
        icon: <Bot size={22} strokeWidth={1.5} />,
        items: ['IVR (Operadora automática)', 'Música en espera personalizada', 'Identificador de llamadas'],
    },
    {
        category: 'Control',
        icon: <SlidersHorizontal size={22} strokeWidth={1.5} />,
        items: ['Colas de llamadas', 'Grupos de anillo', 'Condición de tiempo'],
    },
    {
        category: 'Avanzado',
        icon: <ShieldCheck size={22} strokeWidth={1.5} />,
        items: ['Call Spy (Escucha)', 'Salas de conferencia', 'Intercom & DISA'],
    },
];

/* ═══════════════════════════════════════════════════════════════
   CENTRAL TELEFÓNICA VIRTUAL — Dedicated Landing Page
   ═══════════════════════════════════════════════════════════════ */
const CentralVirtual = () => {
    const openModal = useContactStore(s => s.openModal);

    return (
        <main className="relative min-h-screen bg-white text-slate-900">
            <Helmet>
                <title>Central Telefónica Virtual | Vantra Cloud Solutions</title>
                <meta name="description" content="Integrá y organizá la telefonía de tu empresa sin cables ni equipos costosos. Tecnología VoIP premium con actualizaciones constantes." />
            </Helmet>

            {/* Global dot background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none" />

            <div className="relative z-10">

                {/* ──────────── HERO ──────────── */}
                <section className="relative w-full min-h-[75vh] flex items-center py-20 md:py-28">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
                        <div className="absolute -top-[30%] -right-[15%] w-[900px] h-[900px] bg-brand-light/12 blur-[150px] rounded-full" />
                        <div className="absolute -bottom-[30%] -left-[15%] w-[700px] h-[700px] bg-sky-200/12 blur-[150px] rounded-full" />
                    </div>
                    <DotGrid cols={12} rows={8} className="absolute inset-0 opacity-40 z-0" />

                    <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-12 lg:gap-16">
                        {/* Left */}
                        <div className="md:w-[55%] flex flex-col items-start text-left shrink-0">
                            <Badge delay={0.1} className="mb-8 ring-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                                <Zap size={14} />
                                Solución Cloud de Última Generación
                            </Badge>

                            <motion.h1
                                custom={0.2} initial="hidden" animate="visible" variants={fadeUp}
                                className="font-display font-bold tracking-tight text-slate-900 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15]"
                            >
                                Central Telefónica Virtual:{' '}
                                <span className="bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">Tu oficina donde vos estés</span>
                            </motion.h1>

                            <motion.p
                                custom={0.3} initial="hidden" animate="visible" variants={fadeUp}
                                className="mt-8 text-slate-600 text-lg md:text-xl leading-relaxed max-w-xl"
                            >
                                Integrá y organizá la telefonía de tu empresa sin cables ni equipos costosos. Actualizaciones constantes y tecnología VoIP premium.
                            </motion.p>

                            <motion.div custom={0.4} initial="hidden" animate="visible" variants={fadeUp} className="mt-12">
                                <button
                                    onClick={() => openModal()}
                                    className="group inline-flex items-center gap-2.5 px-8 py-4 bg-brand hover:bg-brand-dark text-white font-semibold rounded-full transition-all duration-300 ease-out shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/35 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
                                >
                                    Solicitar Cotización
                                    <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                                </button>
                            </motion.div>
                        </div>

                        {/* Right — Hero Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 30, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                            className="w-full md:w-[42%] relative group"
                        >
                            <div className="absolute -inset-6 bg-gradient-to-tr from-brand/10 to-sky-400/10 rounded-[2.5rem] blur-3xl -z-10 transition-opacity duration-500 group-hover:opacity-80" />
                            <img
                                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                                alt="Central telefónica virtual profesional"
                                className="w-full h-auto aspect-[4/5] object-cover rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] border border-slate-200/40 block transition-all duration-700 ease-out group-hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.18)] group-hover:scale-[1.01]"
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ──────────── SECCIÓN 1: BENEFICIOS & OFICINA INSTANTÁNEA ──────────── */}
                <FeatureSection
                    icon={<LayoutDashboard size={20} strokeWidth={1.5} />}
                    subtitle="Oficina Instantánea"
                    title="Beneficios: Tu Equipo Conectado Sin Fronteras"
                    description="Activá la telefonía de tu empresa en minutos, sin mantenimiento in-situ ni inversiones en infraestructura física. Ahorrá desde el primer día."
                    bullets={[
                        'Oficina Instantánea: Sumá empleados sin importar su ubicación geográfica, todos bajo el mismo número.',
                        'Escalabilidad: Incrementá extensiones en tiempo récord, sin esperar técnicos ni instalaciones.',
                        'Ahorro Total: Sin equipos físicos, sin espacios de servidor dedicados, sin costos ocultos de mantenimiento.',
                    ]}
                    image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
                    imageAlt="Oficina moderna con comunicaciones unificadas"
                />

                {/* ──────────── SECCIÓN 2: FUNCIONAMIENTO & INTERNOS ──────────── */}
                <FeatureSection
                    icon={<Phone size={20} strokeWidth={1.5} />}
                    subtitle="Línea IP & Internos"
                    title="Funcionamiento: Una Línea, Múltiples Posibilidades"
                    description="Descubrí cómo funciona la Línea IP y los internos de 3 dígitos para organizar la comunicación interna de tu empresa."
                    imageOnLeft
                    bullets={[
                        'Línea IP: Recibí múltiples llamadas simultáneas en un único número, sin señal de ocupado.',
                        'Gestión de Internos: Comunicación interna gratuita entre INT 201, 301, etc. sin importar la ubicación física.',
                        'Filtros Avanzados: "No Molestar", desvíos inteligentes y bloqueo de llamadas no deseadas.',
                    ]}
                    image="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop"
                    imageAlt="Gestión de internos y telefonía IP"
                />

                {/* ──────────── SECCIÓN 3: EQUIPAMIENTO & APPS ──────────── */}
                <FeatureSection
                    icon={<Monitor size={20} strokeWidth={1.5} />}
                    subtitle="Equipamiento & Software"
                    title="El Software Que Lo Hace Posible"
                    description="Llevá tu interno en el bolsillo con apps multiplataforma y hardware de alta gama que se conecta sin complicaciones."
                    bullets={[
                        'App para PC/Celular: Integración total con VitalPBX para llevar el interno en el bolsillo, estés donde estés.',
                        'Teléfonos IP: Hardware de alta gama con conexión Wi-Fi/Cable sin bocas adicionales de red.',
                        'Buzón de Voz: Mensajes directo al correo para que nada se pierda, incluso fuera de horario.',
                    ]}
                    image="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop"
                    imageAlt="Apps y equipamiento para telefonía IP"
                />

                {/* ──────────── FUNCIONES AVANZADAS GRID ──────────── */}
                <section className="py-14 md:py-20">
                    <div className="max-w-7xl mx-auto px-6 mb-12">
                        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                    </div>
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="text-center mb-12"
                        >
                            <span className="text-sm font-semibold uppercase tracking-widest text-brand">Funciones Pro</span>
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-slate-900 tracking-tight mt-3 leading-tight">
                                Funciones Avanzadas Incluidas
                            </h2>
                            <p className="text-slate-500 text-base md:text-lg leading-relaxed mt-4 max-w-2xl mx-auto font-normal">
                                Todo lo que necesitás para una central telefónica profesional, sin costos extras.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                            {featuresGrid.map((group, gi) => (
                                <motion.div
                                    key={group.category}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-40px' }}
                                    transition={{ duration: 0.5, ease: 'easeOut', delay: gi * 0.1 }}
                                    className="relative rounded-2xl border border-slate-200/60 bg-white p-6 md:p-8 shadow-sm hover:shadow-lg hover:border-brand/20 transition-all duration-500 group"
                                >
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-50/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center border border-sky-100 mb-4 transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:border-brand">
                                            {group.icon}
                                        </div>
                                        <h3 className="text-lg font-display font-bold text-slate-900 mb-4">{group.category}</h3>
                                        <ul className="space-y-2.5">
                                            {group.items.map((item, ii) => (
                                                <li key={ii} className="flex items-center gap-2.5 text-slate-600 text-[15px]">
                                                    <CheckCircle2 size={16} className="text-brand shrink-0" strokeWidth={2.2} />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ──────────── CTA FINAL ──────────── */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-16" />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-col items-center text-center"
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight mb-4">
                                ¿Listo para modernizar tu telefonía?
                            </h2>
                            <p className="text-slate-500 text-lg max-w-xl mb-10">
                                Contactanos y recibí una cotización personalizada sin compromiso.
                            </p>
                            <button
                                onClick={() => openModal()}
                                className="group px-12 py-5 bg-gradient-to-r from-brand to-brand-light hover:from-brand-dark hover:to-brand transition-all duration-300 ease-out rounded-full font-semibold text-lg text-white shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/35 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
                            >
                                Quiero contratar Central Virtual
                            </button>
                        </motion.div>
                    </div>
                </section>

            </div>
        </main>
    );
};

export default CentralVirtual;
