import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Network, Phone, Wifi, Code2, HeadphonesIcon, MessageSquare, ChevronDown, Check } from 'lucide-react';
import type { FormField } from '../components/sections/BottomCTA';
import { Badge } from '../components/ui/Badge';
import { SpotlightCard } from '../components/ui/SpotlightCard';

// ── CUSTOM FORM FIELDS PER SERVICE ──────────────────────────────────────────

const FORM_FIELDS: Record<string, FormField[]> = {
    'call-center': [
        { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
        { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
        { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
        { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        { id: 'agents', label: 'Cantidad de posiciones / agentes', type: 'text', required: false, placeholder: 'Ej: 50 agentes', width: 'full' },
        {
            id: 'service',
            label: 'Servicio actual *',
            type: 'select',
            required: true,
            options: [
                { value: 'new', label: 'Busco implementar desde cero' },
                { value: 'improve', label: 'Quiero mejorar mi solución actual' },
                { value: 'crm', label: 'Necesito integración con CRM' }
            ],
            width: 'full'
        },
        { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
    ],
    'central-virtual': [
        { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
        { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
        { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
        { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        { id: 'extensions', label: 'Cantidad de internos', type: 'text', required: false, placeholder: 'Ej: 15 internos', width: 'full' },
        {
            id: 'portable',
            label: '¿Tienen números portables? *',
            type: 'select',
            required: true,
            options: [
                { value: 'yes', label: 'Sí' },
                { value: 'no', label: 'No' },
                { value: 'unsure', label: 'No estoy seguro' }
            ],
            width: 'full'
        },
        { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
    ],
    'infraestructura': [
        { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
        { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
        { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
        { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        {
            id: 'project_type',
            label: 'Tipo de proyecto *',
            type: 'select',
            required: true,
            options: [
                { value: 'cableado', label: 'Cableado Estructurado' },
                { value: 'fibra', label: 'Fibra Óptica / Tendido' },
                { value: 'datacenter', label: 'Centro de Datos' },
                { value: 'obras', label: 'Obras Civiles / Mástiles' },
                { value: 'otro', label: 'Otro' }
            ],
            width: 'half'
        },
        { id: 'size', label: 'Tamaño estimado / Metros', type: 'text', required: false, placeholder: 'Ej: 1000 mts', width: 'half' },
        { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
    ],
    'conectividad': [
        { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
        { id: 'company', label: 'Empresa *', type: 'text', required: true, placeholder: 'Ej: Empresa S.A.', width: 'half' },
        { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
        { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        { id: 'location', label: 'Ubicación / Dirección', type: 'text', required: false, placeholder: 'Para verificar cobertura', width: 'full' },
        {
            id: 'service_type',
            label: 'Tipo de servicio *',
            type: 'select',
            required: true,
            options: [
                { value: 'dedicado', label: 'Internet Dedicado Corporativo' },
                { value: 'p2p', label: 'Enlace de Datos P2P' },
                { value: 'evento', label: 'Eventos / Internet Temporal' },
                { value: 'otro', label: 'Otro' }
            ],
            width: 'half'
        },
        { id: 'bandwidth', label: 'Ancho de banda estimado', type: 'text', required: false, placeholder: 'Ej: 100 Mbps', width: 'half' },
        { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles...', width: 'full' }
    ],
    'izzichat': [
        { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
        { id: 'company', label: 'Empresa / Organismo *', type: 'text', required: true, placeholder: 'Ej: Municipalidad o Empresa S.A.', width: 'half' },
        { id: 'email', label: 'Email *', type: 'email', required: true, placeholder: 'tu@correo.com', width: 'half' },
        { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        {
            id: 'motivo',
            label: 'Motivo de consulta *',
            type: 'select',
            required: true,
            options: [
                { value: 'ventas', label: 'Ventas' },
                { value: 'soporte', label: 'Soporte Técnico' },
                { value: 'demo', label: 'Solicitar Demo' }
            ],
            width: 'full'
        },
        { id: 'message', label: 'Comentarios adicionales', type: 'textarea', placeholder: '¿En qué podemos ayudarte?', width: 'full' }
    ],
    'soporte-tecnico': [
        { id: 'name', label: 'Nombre *', type: 'text', required: true, placeholder: 'Tu nombre o empresa', width: 'half' },
        { id: 'phone', label: 'Teléfono / WhatsApp *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        { id: 'email', label: 'Email', type: 'email', required: false, placeholder: 'opcional@correo.com', width: 'full' },
        { id: 'marca', label: 'Marca y modelo de la central *', type: 'text', required: true, placeholder: 'Ej: Avaya IP500, Panasonic KX-TES824...', width: 'full' },
        { id: 'internos', label: 'Cantidad de internos / líneas', type: 'text', required: false, placeholder: 'Ej: 10 internos, 2 líneas', width: 'full' },
        {
            id: 'falla',
            label: 'Descripción de la falla *',
            type: 'select',
            required: true,
            options: [
                { value: 'no_enciende', label: 'No enciende' },
                { value: 'no_da_tono', label: 'No da tono' },
                { value: 'falla_preatendedor', label: 'Falla pre atendedor' },
                { value: 'otros', label: 'Otros / Fallas múltiples' }
            ],
            width: 'full'
        },
        {
            id: 'urgencia',
            label: 'Nivel de urgencia *',
            type: 'select',
            required: true,
            options: [
                { value: 'baja', label: 'Baja (Para mantenimiento programado)' },
                { value: 'media', label: 'Media (Afecta parcialmente la operacion)' },
                { value: 'critica', label: 'Crítica (Equipo inoperativo / Planta parada)' }
            ],
            width: 'full'
        },
        { id: 'comentarios', label: 'Comentarios adicionales', type: 'textarea', placeholder: 'Más detalles si es necesario...', width: 'full' }
    ],
    'general': [
        { id: 'name', label: 'Nombre y apellido *', type: 'text', required: true, placeholder: 'Tu nombre', width: 'half' },
        { id: 'phone', label: 'Teléfono *', type: 'tel', required: true, placeholder: '+54 ...', width: 'half' },
        { id: 'email', label: 'Email', type: 'email', required: false, placeholder: 'tu@correo.com', width: 'full' },
        {
            id: 'interest',
            label: 'Área de Interés *',
            type: 'select',
            required: true,
            options: [
                { value: 'telecom', label: 'Telecomunicaciones y Enlaces' },
                { value: 'it', label: 'Infraestructura IT y Cloud' },
                { value: 'software', label: 'Desarrollo de Software' },
                { value: 'otro', label: 'Desarrollo Personalizado / Otro' }
            ],
            width: 'full'
        },
        { id: 'message', label: 'Mensaje', type: 'textarea', placeholder: '¿En qué te podemos ayudar?', width: 'full' }
    ]
};

// ── SERVICES DEFINITION ─────────────────────────────────────────────────────

const CONTACT_SERVICES = [
    {
        id: 'call-center',
        title: 'Call Center',
        icon: HeadphonesIcon,
        badgeText: 'Optimización Continua',
        formTitle: (
            <>
                Resolvamos tu infraestructura <br className="hidden md:block" /> de{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    Call Center
                </span>
            </>
        ),
        formDesc: 'Contactanos y recibí asesoramiento técnico personalizado para maximizar la productividad de tu equipo.',
    },
    {
        id: 'central-virtual',
        title: 'Central Virtual',
        icon: Phone,
        badgeText: 'Comunicaciones Unificadas',
        formTitle: (
            <>
                Transformá tu <br className="hidden md:block" />{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    telefonía corporativa
                </span>
            </>
        ),
        formDesc: 'Llevá tu telefonía a la nube. Contactanos y recibí una propuesta a medida para tu empresa.',
    },
    {
        id: 'infraestructura',
        title: 'Infraestructura',
        icon: Network,
        badgeText: 'Proyectos a Medida',
        formTitle: (
            <>
                Revolucioná tu <br className="hidden md:block" />{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    infraestructura base
                </span>
            </>
        ),
        formDesc: 'Asesoramiento experto en relevamiento, cableado, fibra y despliegue de redes corporativas.',
    },
    {
        id: 'conectividad',
        title: 'Internet Dedicado',
        icon: Wifi,
        badgeText: 'Máxima Velocidad',
        formTitle: (
            <>
                Llevá tu conectividad <br className="hidden md:block" /> al{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    siguiente nivel
                </span>
            </>
        ),
        formDesc: 'Solicitá factibilidad técnica para tu enlace simétrico corporativo. Internet a prueba de fallos.',
    },
    {
        id: 'izzichat',
        title: 'IZZIchat (IA)',
        icon: MessageSquare,
        badgeText: 'Plataforma Omnicanal',
        formTitle: (
            <>
                Automatizá tu atención <br className="hidden md:block" /> con{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    IZZIchat
                </span>
            </>
        ),
        formDesc: 'Descubrí cómo la IA puede reducir costos operativos y aumentar tu satisfacción al cliente.',
    },
    {
        id: 'soporte-tecnico',
        title: 'Soporte Técnico',
        icon: Code2,
        badgeText: 'Respuesta Rápida',
        formTitle: (
            <>
                Resolvé fallas en tu <br className="hidden md:block" />{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    central telefónica
                </span>
            </>
        ),
        formDesc: 'Servicio técnico especializado. Detallá la falla a continuación para acelerar la respuesta de nuestro equipo.',
    },
    {
        id: 'general',
        title: 'Consulta General',
        icon: Network,
        badgeText: 'Hablemos',
        formTitle: (
            <>
                ¿En qué podemos <br className="hidden md:block" />{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                    ayudarte hoy?
                </span>
            </>
        ),
        formDesc: 'Para alianzas comerciales, software personalizado o dudas generales. Estamos a tu disposición.',
    }
];

const Contacto = () => {
    const [selectedServiceId, setSelectedServiceId] = useState<string>('general');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedService = CONTACT_SERVICES.find(s => s.id === selectedServiceId)!;

    // ── Form State & Logic ──────────────────────────────────────────────
    const [formState, setFormState] = useState<Record<string, string>>({});

    // Reset form state when service changes
    useEffect(() => {
        const initialForm: Record<string, string> = {};
        FORM_FIELDS[selectedServiceId].forEach(field => {
            initialForm[field.id] = '';
        });
        setFormState(initialForm);
    }, [selectedServiceId]);

    const handleFormChange = useCallback((
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { id, value } = e.target;
        setFormState(prev => ({ ...prev, [id]: value }));
    }, []);

    const buildWhatsAppMessage = useCallback(() => {
        const lines = [
            `*Hola! Vengo desde la sección de Contacto.*`,
            ``,
            `*Área:* ${selectedService.title}`,
            `*Datos del formulario:*`,
        ];

        FORM_FIELDS[selectedServiceId].forEach(field => {
            const val = formState[field.id];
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
    }, [formState, selectedServiceId, selectedService.title]);

    const handleFormSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        const msg = encodeURIComponent(buildWhatsAppMessage());
        // WhatsApp number requested by user
        window.open(`https://wa.me/5491124055116?text=${msg}`, '_blank', 'noopener,noreferrer');
    }, [buildWhatsAppMessage]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark pt-24">
            <Helmet>
                <title>Contacto | GlobalTech - Soluciones Tecnológicas</title>
                <meta name="description" content="Contactanos para impulsar tus telecomunicaciones e infraestructura. En GlobalTech somos expertos en soluciones IT, conectividad y soporte técnico a medida." />
                <link rel="canonical" href="https://globaltech.com.ar/contacto" />
                <meta property="og:title" content="Contacto | GlobalTech - Soluciones Tecnológicas" />
                <meta property="og:description" content="Contactanos para impulsar tus telecomunicaciones e infraestructura. En GlobalTech somos expertos en soluciones IT, conectividad y soporte técnico a medida." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://globaltech.com.ar/contacto" />
                <meta property="og:image" content="https://globaltech.com.ar/og-contacto.jpg" />
                <script type="application/ld+json">
                    {`
                        {
                            "@context": "https://schema.org",
                            "@type": "ContactPage",
                            "name": "Contacto | GlobalTech",
                            "description": "Página de contacto corporativo de GlobalTech. Especialistas en telecomunicaciones e infraestructura.",
                            "url": "https://globaltech.com.ar/contacto",
                            "publisher": {
                                "@type": "Organization",
                                "name": "GlobalTech"
                            }
                        }
                    `}
                </script>
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" aria-hidden="true" />

            {/* Subtle Gradient Backdrops */}
            <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24 flex-1 flex flex-col">

                {/* ──────────── UPPER CONTEXT SECTION ──────────── */}
                <header className="flex flex-col items-center text-center mb-12">
                    <Badge delay={0.1} className="mb-6">
                        Centro de Contacto
                    </Badge>

                    <motion.h1
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
                    >
                        Estamos listos para <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">
                            impulsar tu proyecto.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-base md:text-lg text-slate-600 leading-relaxed font-medium max-w-2xl mx-auto"
                    >
                        Seleccioná el motivo de tu consulta y te pondremos en contacto con nuestro equipo especializado.
                    </motion.p>
                </header>

                {/* ──────────── UNIFIED CONTACT HUB CONTAINER ──────────── */}
                <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    <SpotlightCard className="w-full bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[1.5rem] sm:rounded-[2.5rem] lg:rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.1)] overflow-hidden flex flex-col lg:flex-row relative z-20">

                        {/* LEFT COLUMN: SELECTOR & SERVICE INFO */}
                        <aside className="w-full lg:w-5/12 p-6 sm:p-10 lg:p-16 flex flex-col relative z-30 border-b lg:border-b-0 lg:border-r border-slate-200/50 bg-slate-50/50">

                            {/* CUSTOM ANIMATED SERVICE SELECTOR */}
                            <nav aria-label="Selector de servicio" className="relative w-full mb-8">
                                <motion.div className="relative w-full" ref={dropdownRef}>
                                    <span id="selector-label" className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-3 block ml-2">Área de interés</span>

                                    {/* Selector Trigger Button */}
                                    <button
                                        type="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={isDropdownOpen}
                                        aria-labelledby="selector-label"
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className={`w-full flex items-center justify-between p-4 bg-white border transition-all duration-300 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-brand group/trigger
                                            ${isDropdownOpen ? 'border-brand/40 rounded-t-2xl rounded-b-none shadow-md' : 'border-slate-200/80 rounded-2xl hover:border-slate-300 hover:shadow-md'}
                                        `}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 shrink-0
                                                ${isDropdownOpen ? 'bg-brand/10 text-brand' : 'bg-slate-50 text-slate-500 group-hover/trigger:bg-slate-100 group-hover/trigger:text-brand'}
                                            `}>
                                                <selectedService.icon size={22} strokeWidth={2} aria-hidden="true" />
                                            </div>
                                            <div className="flex flex-col items-start text-left overflow-hidden">
                                                <span className="text-base sm:text-lg font-bold text-slate-800 leading-tight truncate w-full">{selectedService.title}</span>
                                            </div>
                                        </div>
                                        <div aria-hidden="true" className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-slate-400 bg-slate-50 transition-all duration-300 group-hover/trigger:bg-slate-100 group-hover/trigger:text-slate-600 ${isDropdownOpen ? 'rotate-180 bg-brand/5 text-brand' : ''}`}>
                                            <ChevronDown size={20} strokeWidth={2.5} aria-hidden="true" />
                                        </div>
                                    </button>

                                    {/* Dropdown Options Sheet */}
                                    <AnimatePresence>
                                        {isDropdownOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                                className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-3xl border border-t-0 border-slate-200/80 rounded-b-2xl shadow-[0_20px_40px_-15px_rgba(15,23,42,0.15)] overflow-hidden z-40 origin-top"
                                            >
                                                <div className="max-h-[350px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                                                    <div className="flex flex-col gap-1" role="listbox" aria-label="Opciones de servicio">
                                                        {CONTACT_SERVICES.map((s, i) => {
                                                            const isSelected = selectedServiceId === s.id;
                                                            return (
                                                                <motion.button
                                                                    key={s.id}
                                                                    role="option"
                                                                    aria-selected={isSelected}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ duration: 0.2, delay: i * 0.04 }}
                                                                    onClick={() => {
                                                                        setSelectedServiceId(s.id);
                                                                        setIsDropdownOpen(false);
                                                                    }}
                                                                    className={`w-full flex items-center gap-3.5 p-3.5 rounded-xl transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand group/option
                                                                        ${isSelected ? 'bg-slate-50' : 'hover:bg-slate-50/80'}
                                                                    `}
                                                                >
                                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 shrink-0
                                                                        ${isSelected ? 'bg-white shadow-sm border border-slate-200 text-brand' : 'bg-slate-100 text-slate-400 group-hover/option:bg-white inset-ring inset-ring-slate-100 group-hover/option:shadow-sm'}
                                                                    `}>
                                                                        <s.icon size={18} strokeWidth={isSelected ? 2.5 : 2} className={isSelected ? 'text-brand' : 'text-slate-500'} aria-hidden="true" />
                                                                    </div>
                                                                    <div className="flex-1 text-left flex items-center justify-between">
                                                                        <span className={`text-[15px] font-bold transition-colors ${isSelected ? 'text-slate-900' : 'text-slate-600 group-hover/option:text-slate-800'}`}>
                                                                            {s.title}
                                                                        </span>
                                                                        {isSelected && (
                                                                            <motion.div layoutId="check-icon" className="w-5 h-5 rounded-full bg-brand/10 text-brand flex items-center justify-center" aria-hidden="true">
                                                                                <Check size={12} strokeWidth={3} />
                                                                            </motion.div>
                                                                        )}
                                                                    </div>
                                                                </motion.button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </nav>

                            {/* Selected Service Context */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedServiceId}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-1 flex flex-col bg-white/50 rounded-3xl p-5 sm:p-6 border border-slate-100"
                                >
                                    <Badge delay={0.1} className="w-max mb-4">
                                        {selectedService.badgeText}
                                    </Badge>
                                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-900 mb-3 leading-tight">
                                        {selectedService.formTitle}
                                    </h2>
                                    <p className="text-slate-600 font-medium leading-relaxed">
                                        {selectedService.formDesc}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </aside>

                        {/* RIGHT COLUMN: DYNAMIC FORM */}
                        <section className="w-full lg:w-7/12 flex flex-col relative z-20 bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
                            <div className="w-full h-full p-6 sm:p-10 lg:p-16 flex flex-col justify-center">

                                <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-8 border-b border-slate-100 pb-4">
                                    Completá tus datos
                                </h3>

                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={selectedServiceId}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                        className="w-full relative z-10"
                                    >
                                        <form onSubmit={handleFormSubmit} className="space-y-5">
                                            <div className="flex flex-wrap gap-4 sm:gap-5">
                                                {FORM_FIELDS[selectedServiceId].map((field) => {
                                                    const wClass = field.width === 'half' ? 'w-full sm:w-[calc(50%-10px)]' : 'w-full';

                                                    return (
                                                        <div key={field.id} className={`${wClass} flex flex-col gap-1.5`}>
                                                            <label htmlFor={field.id} className="text-sm font-semibold text-slate-700 ml-1">
                                                                {field.label}
                                                            </label>

                                                            {field.type === 'textarea' ? (
                                                                <textarea
                                                                    id={field.id}
                                                                    name={field.id}
                                                                    aria-required={field.required ? "true" : "false"}
                                                                    required={field.required}
                                                                    placeholder={field.placeholder}
                                                                    rows={4}
                                                                    value={formState[field.id] || ''}
                                                                    onChange={handleFormChange}
                                                                    className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40 focus:bg-white transition-all duration-300 resize-none font-medium"
                                                                ></textarea>
                                                            ) : field.type === 'select' ? (
                                                                <div className="relative">
                                                                    <select
                                                                        id={field.id}
                                                                        name={field.id}
                                                                        aria-required={field.required ? "true" : "false"}
                                                                        required={field.required}
                                                                        value={formState[field.id] || ''}
                                                                        onChange={handleFormChange}
                                                                        className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40 focus:bg-white transition-all duration-300 appearance-none font-medium cursor-pointer"
                                                                    >
                                                                        <option value="" disabled>Seleccioná una opción...</option>
                                                                        {field.options?.map(opt => (
                                                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                                                        ))}
                                                                    </select>
                                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" size={18} />
                                                                </div>
                                                            ) : (
                                                                <input
                                                                    id={field.id}
                                                                    name={field.id}
                                                                    type={field.type}
                                                                    aria-required={field.required ? "true" : "false"}
                                                                    required={field.required}
                                                                    placeholder={field.placeholder}
                                                                    value={formState[field.id] || ''}
                                                                    onChange={handleFormChange}
                                                                    className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40 focus:bg-white transition-all duration-300 font-medium"
                                                                />
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            <div className="pt-6 border-t border-slate-100 mt-8">
                                                <button
                                                    type="submit"
                                                    aria-label="Enviar formulario de consulta"
                                                    className="w-full bg-brand text-white font-bold py-4 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 hover:bg-brand-dark transition-all duration-300 shadow-[0_10px_30px_rgba(15,23,42,0.1)] hover:shadow-[0_15px_40px_rgba(14,165,233,0.3)] hover:-translate-y-1 flex items-center justify-center gap-2"
                                                >
                                                    Enviar Consulta
                                                </button>
                                                <p className="text-center text-xs text-slate-500 font-medium mt-4">
                                                    Tus datos están protegidos. No enviamos spam.
                                                </p>
                                            </div>
                                        </form>

                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </section>

                    </SpotlightCard>
                </motion.article>
            </div>
        </main>
    );
};

export default Contacto;
