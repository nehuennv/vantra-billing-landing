import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, CheckCircle2, ArrowRight } from 'lucide-react';

const CTACard = ({
    children,
    className = '',
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={`group relative overflow-hidden transition-all duration-500 hover:shadow-[0_8px_30px_rgb(14,165,233,0.1)] ${className}`}
        >
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(14,165,233,0.15), transparent 40%)`,
                }}
            />
            <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
                style={{ opacity, boxShadow: 'inset 0 0 0 1px rgba(14,165,233,0.4)', borderRadius: 'inherit' }}
            />
            <div className="relative z-10 w-full h-full">{children}</div>
        </div>
    );
};

interface BottomCTAProps {
    badgeText?: string;
    title?: React.ReactNode;
    description?: string;
    buttonText?: string;
}

const BottomCTA = ({
    badgeText = "Comencemos",
    title = (
        <>
            Escalemos tu <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                infraestructura.
            </span>
        </>
    ),
    description = "Dejanos tus datos y un ingeniero comercial analizará tus requerimientos para ofrecerte la arquitectura exacta que tu empresa necesita.",
    buttonText = "Agendar Asesoría"
}: BottomCTAProps) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Simulador de envío a Base de Datos
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Acá conectás tu Trigger de BD (ej: Supabase, Firebase, o un webhook a Make/Zapier)
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);

            // Resetea el form después de 5 segundos
            setTimeout(() => setIsSubmitted(false), 5000);
        }, 1500);
    };

    return (
        <section className="py-24 lg:py-32 relative overflow-hidden" id="contacto">

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* ── Lado Izquierdo: Textos y WhatsApp ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl"
                    >
                        <span className="inline-block py-1 px-4 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold uppercase tracking-[0.2em] text-brand mb-6">
                            {badgeText}
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                            {title}
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed mb-10">
                            {description}
                        </p>

                        {/* Alternativa de WhatsApp */}
                        <CTACard className="p-6 md:p-8 rounded-[2rem] border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                                ¿Necesitás respuesta inmediata?
                            </h4>
                            <p className="text-slate-500 text-sm mb-6">
                                Nuestro equipo de guardia está disponible vía WhatsApp para consultas urgentes.
                            </p>
                            <a
                                href="https://wa.me/5491100000000" // <- Cambiar por tu WhatsApp
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-[#25D366]/20 hover:-translate-y-1"
                            >
                                <MessageCircle size={20} />
                                Chatear por WhatsApp
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </CTACard>
                    </motion.div>

                    {/* ── Lado Derecho: Formulario de Captación (Glassmorphism) ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <CTACard className="bg-white/60 backdrop-blur-xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 md:p-10">

                            <AnimatePresence mode="wait">
                                {!isSubmitted ? (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        onSubmit={handleSubmit}
                                        className="flex flex-col gap-5"
                                    >
                                        <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">Solicitar Asesoramiento</h3>

                                        {/* Nombre */}
                                        <div className="space-y-1.5">
                                            <label htmlFor="name" className="text-sm font-semibold text-slate-700 ml-1">Nombre Completo</label>
                                            <input
                                                id="name"
                                                type="text"
                                                required
                                                placeholder="Ej: Juan Pérez"
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
                                            />
                                        </div>

                                        {/* Grid de Email y Teléfono */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div className="space-y-1.5">
                                                <label htmlFor="email" className="text-sm font-semibold text-slate-700 ml-1">Email Corporativo</label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    required
                                                    placeholder="juan@empresa.com"
                                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label htmlFor="phone" className="text-sm font-semibold text-slate-700 ml-1">Teléfono</label>
                                                <input
                                                    id="phone"
                                                    type="tel"
                                                    required
                                                    placeholder="+54 9 11..."
                                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
                                                />
                                            </div>
                                        </div>

                                        {/* Select de Servicio */}
                                        <div className="space-y-1.5 mb-2">
                                            <label htmlFor="service" className="text-sm font-semibold text-slate-700 ml-1">Solución de Interés</label>
                                            <div className="relative">
                                                <select
                                                    id="service"
                                                    required
                                                    defaultValue=""
                                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all appearance-none cursor-pointer"
                                                >
                                                    <option value="" disabled>Seleccioná un área...</option>
                                                    <option value="telecomunicaciones">Telecomunicaciones y Enlaces</option>
                                                    <option value="infraestructura">Infraestructura IT y Cloud</option>
                                                    <option value="software">Desarrollo de Software y Apps</option>
                                                </select>
                                                {/* Flechita custom para el select */}
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Botón de Submit Dinámico */}
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="group relative flex items-center justify-center gap-2 w-full bg-brand text-white font-semibold py-4 rounded-xl shadow-lg shadow-brand/30 hover:bg-brand-dark transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center gap-2">
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Enviando...
                                                </span>
                                            ) : (
                                                <>
                                                    {buttonText}
                                                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                </>
                                            )}
                                        </button>
                                        <p className="text-center text-xs text-slate-500 mt-2">
                                            Tus datos están protegidos. No enviamos spam.
                                        </p>
                                    </motion.form>
                                ) : (
                                    /* Estado de Éxito */
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center text-center py-12 px-4"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                                            className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-emerald-500"
                                        >
                                            <CheckCircle2 size={40} strokeWidth={2} />
                                        </motion.div>
                                        <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">
                                            ¡Solicitud enviada!
                                        </h3>
                                        <p className="text-slate-600 max-w-sm">
                                            Recibimos tus datos correctamente. Un ingeniero de nuestro equipo se comunicará con vos a la brevedad.
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </CTACard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BottomCTA;