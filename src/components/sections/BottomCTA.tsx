import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, CheckCircle2, ArrowRight, Zap } from 'lucide-react';

// ─── Número de WhatsApp de la empresa (sin + ni espacios) ───────────────────
const WA_NUMBER = '5491124055116';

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
                    background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, rgba(14,165,233,0.2), transparent 40%)`,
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

export interface FormField {
    id: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
    required?: boolean;
    placeholder?: string;
    options?: { value: string; label: string }[];
    width?: 'full' | 'half';
}

const DEFAULT_FIELDS: FormField[] = [
    { id: 'name', label: 'Nombre *', type: 'text', required: true, placeholder: 'Juan Pérez', width: 'half' },
    { id: 'company', label: 'Empresa', type: 'text', placeholder: 'Opcional', width: 'half' },
    { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'juan@empresa.com', width: 'half' },
    { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
    {
        id: 'service', label: 'Servicio *', type: 'select', required: true, options: [
            { value: 'telecomunicaciones', label: 'Telecomunicaciones y Enlaces' },
            { value: 'infraestructura', label: 'Infraestructura IT y Cloud' },
            { value: 'software', label: 'Desarrollo de Software y Apps' }
        ], width: 'full'
    },
    { id: 'message', label: 'Mensaje', type: 'textarea', placeholder: 'Contanos brevemente tu necesidad...', width: 'full' }
];

export interface BottomCTAProps {
    badgeText?: string;
    title?: React.ReactNode;
    description?: string;
    buttonText?: string;
    formTitle?: string;
    formSubtitle?: string;
    fields?: FormField[];
}

const BottomCTA = ({
    badgeText = "Contacto",
    title = (
        <>
            ¿Listo para <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                empezar?
            </span>
        </>
    ),
    description = "Dejanos tus datos y nos pondremos en contacto con vos a la brevedad para asesorarte en tu próximo proyecto.",
    buttonText = "Solicitar Asesoría",
    formTitle = "Solicitá tu presupuesto",
    formSubtitle = "Recibí asesoramiento especializado.",
    fields = DEFAULT_FIELDS
}: BottomCTAProps) => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const getInitialState = () => {
        const state: Record<string, string> = {};
        fields.forEach(f => {
            state[f.id] = '';
        });
        return state;
    };

    const [form, setForm] = useState<Record<string, string>>(getInitialState());

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const buildWhatsAppMessage = () => {
        const lines = [
            `*Hola! Vengo desde la web.*`,
            ``,
            `*Datos del formulario:*`,
        ];

        fields.forEach(field => {
            const val = form[field.id];
            if (val) {
                let displayVal = val;
                if (field.type === 'select' && field.options) {
                    const selectedOpt = field.options.find(o => o.value === val);
                    if (selectedOpt) {
                        displayVal = selectedOpt.label;
                    }
                }

                if (field.type === 'textarea') {
                    lines.push(`\n*${field.label.replace(' *', '')}:*\n${displayVal}`);
                } else {
                    lines.push(`- ${field.label.replace(' *', '')}: ${displayVal}`);
                }
            }
        });

        return lines.filter(Boolean).join('\n');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const text = buildWhatsAppMessage();
        const encoded = encodeURIComponent(text);
        const url = `https://wa.me/${WA_NUMBER}?text=${encoded}`;

        window.open(url, '_blank', 'noopener,noreferrer');

        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setForm(getInitialState());
        }, 6000);
    };

    const inputClass =
        'w-full bg-white/10 backdrop-blur-sm border border-slate-200/50 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all';

    const renderSingleField = (field: FormField) => {
        const renderInputType = () => {
            if (field.type === 'textarea') {
                return (
                    <textarea
                        id={field.id}
                        required={field.required}
                        value={form[field.id] || ''}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        rows={3}
                        className={`${inputClass} resize-none`}
                    />
                );
            }

            if (field.type === 'select') {
                return (
                    <div className="relative">
                        <select
                            id={field.id}
                            required={field.required}
                            value={form[field.id] || ''}
                            onChange={handleChange}
                            className={`${inputClass} appearance-none ${!form[field.id] ? 'text-slate-400' : 'text-slate-900'}`}
                        >
                            <option value="" disabled className="text-slate-400">Seleccionar...</option>
                            {field.options?.map(opt => (
                                <option key={opt.value} value={opt.value} className="text-slate-900">
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </div>
                    </div>
                );
            }

            return (
                <input
                    id={field.id}
                    type={field.type}
                    required={field.required}
                    value={form[field.id] || ''}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={inputClass}
                />
            );
        };

        return (
            <div key={field.id} className="space-y-1.5 w-full">
                <label htmlFor={field.id} className="text-sm font-semibold text-slate-700 ml-1">
                    {field.label}
                </label>
                {renderInputType()}
            </div>
        );
    };

    const renderFields = () => {
        const rows: React.ReactNode[] = [];
        let tempRow: FormField[] = [];

        fields.forEach((field, index) => {
            if (field.width === 'half') {
                tempRow.push(field);
                if (tempRow.length === 2 || index === fields.length - 1) {
                    rows.push(
                        <div key={`row-${index}`} className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5 last:mb-0">
                            {tempRow.map(renderSingleField)}
                        </div>
                    );
                    tempRow = [];
                }
            } else {
                if (tempRow.length > 0) {
                    rows.push(
                        <div key={`row-${index}-temp`} className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                            {tempRow.map(renderSingleField)}
                        </div>
                    );
                    tempRow = [];
                }
                rows.push(
                    <div key={field.id} className="mb-5 last:mb-0">
                        {renderSingleField(field)}
                    </div>
                );
            }
        });

        if (tempRow.length > 0) {
            rows.push(
                <div key="row-last-temp" className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5 last:mb-0">
                    {tempRow.map(renderSingleField)}
                </div>
            );
        }

        return rows;
    };

    return (
        <section className="py-12 md:py-24 relative overflow-hidden" id="contacto">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl lg:pt-8"
                    >
                        <span className="inline-block py-1 px-4 rounded-full bg-brand/5 border border-brand/10 text-xs font-bold uppercase tracking-wider text-brand mb-6">
                            {badgeText}
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                            {title}
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-10 max-w-lg">
                            {description}
                        </p>

                        <div className="inline-flex flex-col gap-4 p-5 md:p-6 bg-white/50 backdrop-blur-sm border border-slate-200/60 rounded-2xl shadow-sm w-full sm:max-w-sm">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-brand/10 flex items-center justify-center text-brand">
                                    <Zap size={16} />
                                </div>
                                <p className="text-sm font-bold text-slate-900">Atención Directa</p>
                            </div>
                            <p className="text-sm text-slate-500 leading-snug">
                                Tu mensaje llega directamente a nuestro equipo técnico para una <span className="font-semibold text-brand">respuesta inmediata.</span>
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <CTACard className="bg-white/40 backdrop-blur-xl border border-slate-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-10">
                            <AnimatePresence mode="wait">
                                {!isSubmitted ? (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        onSubmit={handleSubmit}
                                        className="flex flex-col"
                                    >
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-display font-bold text-slate-900">{formTitle}</h3>
                                            <p className="text-sm text-slate-500 mt-1">{formSubtitle}</p>
                                        </div>

                                        {renderFields()}

                                        <button
                                            type="submit"
                                            className="group relative flex items-center justify-center gap-2.5 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#25D366]/20 transition-all duration-300 hover:-translate-y-0.5 mt-2"
                                        >
                                            <MessageCircle size={20} />
                                            {buttonText}
                                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center text-center py-14 px-4"
                                    >
                                        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-emerald-500">
                                            <CheckCircle2 size={32} />
                                        </div>
                                        <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">
                                            ¡Mensaje listo!
                                        </h3>
                                        <p className="text-slate-500 text-sm">
                                            Ya abrimos tu WhatsApp. Solo tenés que darle a enviar.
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