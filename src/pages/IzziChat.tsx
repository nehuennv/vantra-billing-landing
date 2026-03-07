import React from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
    MessageSquare, Bot, Users, LineChart,
    Target, LifeBuoy, Database, Building2, CalendarCheck, Shield,
    ArrowRight, MapPin, Zap, ShieldCheck
} from 'lucide-react';
import { useContactStore } from '../store/useContactStore';
import { Badge } from '../components/ui/Badge';
import BottomCTA from '../components/sections/BottomCTA';
import type { FormField } from '../components/sections/BottomCTA';

const IZZICHAT_FORM_FIELDS: FormField[] = [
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
];
import izziHeroImage from '../img/servicesImages/izzichat.webp'; // Placeholder, ideally we would have an izzichat specific image, using call-center for now as it fits.

/* ═══════════════════════════════════════════════════════════════════════
   UI COMPONENTS (Light Theme)
   ═══════════════════════════════════════════════════════════════════════ */

export const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(56, 189, 248, 0.1)", ...motionProps }: any) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const opacity = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { currentTarget, clientX, clientY } = e;
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseEnter={() => opacity.set(1)}
            onMouseLeave={() => opacity.set(0)}
            className={`relative overflow-hidden ${className}`}
            {...motionProps}
        >
            <motion.div
                className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-in-out"
                style={{
                    opacity,
                    background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 40%)`
                }}
            />
            {children}
        </motion.div>
    );
};

/* ═══════════════════════════════════════════════════════════════════════
   CUSTOM VISUALS FOR IZZICHAT FEATURES
   ═══════════════════════════════════════════════════════════════════════ */

// 1. Bandeja Única Omnicanal - Message Bubbles (Sky Blue)
const OmnichannelVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none perspective-[1000px] bg-slate-50/50">
            {/* Ambient glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-sky-300/20 blur-[100px]" />

            <div className="relative w-full h-full flex items-center justify-center z-10">
                {/* Central Platform */}
                <motion.div
                    className="absolute w-44 h-44 bg-white/95 backdrop-blur-md rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(14,165,233,0.3)] border border-sky-100 flex flex-col items-center justify-center z-20 overflow-hidden"
                    variants={{
                        rest: { scale: 1, y: 0 },
                        hover: { scale: 1.05, y: -10, boxShadow: "0 40px 80px -15px rgba(14,165,233,0.4)", borderColor: "rgba(125, 211, 252, 0.8)" }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <MessageSquare size={52} className="text-sky-500 mb-3" strokeWidth={1.5} />
                    <div className="text-[13px] font-bold text-slate-700 tracking-wide uppercase">Inbox Unificado</div>
                    <div className="flex gap-2 mt-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-pulse shadow-[0_0_10px_rgba(244,114,182,0.5)]" style={{ animationDelay: '200ms' }} />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.5)]" style={{ animationDelay: '400ms' }} />
                    </div>
                </motion.div>

                {/* WhatsApp */}
                <motion.div
                    className="absolute w-16 h-16 bg-[#25D366] rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center text-white z-10 will-change-transform"
                    style={{ top: '15%', left: '15%' }}
                    variants={{
                        rest: { y: 0, x: 0, scale: 0.9, rotate: -10 },
                        hover: { y: -10, x: 10, scale: 1.15, rotate: 0 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                </motion.div>

                {/* Instagram */}
                <motion.div
                    className="absolute w-16 h-16 rounded-2xl shadow-xl flex items-center justify-center text-white z-10 will-change-transform"
                    style={{
                        bottom: '15%', left: '20%',
                        background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                        boxShadow: '0 15px 30px -5px rgba(214,36,159,0.4)'
                    }}
                    variants={{
                        rest: { y: 0, x: 0, scale: 0.9, rotate: -5 },
                        hover: { y: -15, x: 15, scale: 1.15, rotate: 10 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </motion.div>

                {/* Facebook Messenger */}
                <motion.div
                    className="absolute w-16 h-16 bg-gradient-to-br from-[#00B2FF] to-[#006AFF] rounded-2xl shadow-xl shadow-blue-500/30 flex items-center justify-center text-white z-10 will-change-transform"
                    style={{ top: '35%', right: '15%' }}
                    variants={{
                        rest: { y: 0, x: 0, scale: 0.9, rotate: 10 },
                        hover: { y: -15, x: -10, scale: 1.15, rotate: -5 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 2C6.477 2 2 6.14 2 11.25c0 2.91 1.488 5.5 3.796 7.218V22l3.486-1.921c.87.245 1.782.371 2.718.371 5.523 0 10-4.14 10-9.25C22 6.14 17.523 2 12 2zm1.096 12.365l-2.793-2.984-5.463 2.984 6.008-6.4 2.859 2.984 5.398-2.984-6.009 6.4z" /></svg>
                </motion.div>

                {/* Animated Particles flowing into Inbox */}
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="absolute w-3 h-3 rounded-full z-10 opacity-0 will-change-transform"
                        style={{
                            backgroundColor: i === 0 ? '#25D366' : i === 1 ? '#E1306C' : '#00B2FF',
                            top: i === 0 ? '25%' : i === 1 ? '65%' : '45%',
                            left: i === 0 ? '22%' : i === 1 ? '30%' : 'auto',
                            right: i === 2 ? '22%' : 'auto',
                            boxShadow: `0 0 10px ${i === 0 ? '#25D366' : i === 1 ? '#E1306C' : '#00B2FF'}`
                        }}
                        variants={{
                            rest: { opacity: 0, scale: 0.5 },
                            hover: {
                                opacity: [0, 1, 0],
                                scale: [0.5, 1, 0.5],
                                x: i === 2 ? [-20, -100] : i === 1 ? [20, 80] : [20, 100],
                                y: i === 1 ? [-10, -60] : i === 2 ? [0, 10] : [10, 60],
                                transition: { duration: 1.2, repeat: Infinity, delay: i * 0.4 }
                            }
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

// 2. IA Generativa Integrada - AI Chat Window (Indigo)
const AIVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none bg-indigo-950/80">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-500/30 blur-[100px] rounded-full" />

            <div className="relative w-full h-full flex items-center justify-center z-10 perspective-[1000px]">
                {/* AI Chat Window */}
                <motion.div
                    className="w-[85%] bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-indigo-500/30 shadow-[0_0_50px_rgba(79,70,229,0.3)] flex flex-col overflow-hidden"
                    variants={{
                        rest: { scale: 0.95, y: 10, rotateX: 5 },
                        hover: { scale: 1.05, y: -5, rotateX: 0, boxShadow: "0 20px 60px rgba(99,102,241,0.5), 0 0 0 1px rgba(129,140,248,0.5)" }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    {/* Header */}
                    <div className="h-10 border-b border-indigo-500/20 flex items-center px-4 gap-2 bg-slate-800/50">
                        <div className="w-5 h-5 rounded bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shadow-inner">
                            <Bot size={12} className="text-white" />
                        </div>
                        <span className="text-xs font-bold text-indigo-200 uppercase tracking-widest">Globaltech AI</span>
                    </div>

                    {/* Chat Area */}
                    <div className="p-4 flex flex-col gap-5 relative">
                        {/* User Message */}
                        <motion.div
                            className="self-end bg-slate-800 border border-slate-700 rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-[11px] text-slate-200 max-w-[80%] font-medium"
                            variants={{
                                rest: { opacity: 0.8, x: 0 },
                                hover: { opacity: 1, x: -5 }
                            }}
                        >
                            ¿Estado de mi reclamo nro. #8892?
                        </motion.div>

                        {/* AI Processing / Reply */}
                        <div className="flex gap-2.5 items-end">
                            <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center shrink-0 mb-1 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                                <Bot size={14} className="text-indigo-300" />
                            </div>

                            {/* Typing Indicator morphing to text */}
                            <motion.div
                                className="bg-gradient-to-br from-indigo-500/20 to-violet-500/10 border border-indigo-500/30 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-[11px] text-indigo-100 max-w-[85%] relative overflow-hidden font-medium leading-relaxed"
                            >
                                <motion.div
                                    className="absolute inset-0 flex items-center px-4"
                                    variants={{
                                        rest: { opacity: 1, zIndex: 10 },
                                        hover: { opacity: 0, zIndex: 0 }
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="flex gap-1.5 items-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </motion.div>

                                <motion.div
                                    variants={{
                                        rest: { opacity: 0 },
                                        hover: { opacity: 1 }
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <span className="text-white font-bold text-[12px]">¡Resuelto!</span> El técnico fue asignado con prioridad y logrará el objetivo a las 15:00hs. ¿Necesitas algo más?

                                    {/* Shimmer effect */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                                        variants={{
                                            rest: { left: '-100%' },
                                            hover: { left: '200%', transition: { duration: 1.5, ease: "easeInOut", delay: 0.3 } }
                                        }}
                                    />
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Magical glow line at bottom */}
                    <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-80" />
                </motion.div>
            </div>
        </div>
    );
};

// 3. Gestión Multi-agente - Animated Routing (Emerald)
const MultiAgentVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none perspective-[1000px] bg-slate-50/80">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-emerald-400/20 blur-[80px]" />

            <div className="relative w-full h-full flex items-center justify-center gap-12 z-10 px-6">

                {/* Incoming Queue */}
                <motion.div
                    className="flex flex-col gap-2 relative z-10 will-change-transform"
                    variants={{
                        rest: { x: 0, scale: 0.95 },
                        hover: { x: 10, scale: 1 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-[0_15px_30px_rgba(16,185,129,0.15)] border border-emerald-100 flex items-center justify-center relative">
                        <Users size={28} className="text-emerald-500" />
                        <motion.div
                            className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-red-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                            variants={{
                                rest: { scale: 1 },
                                hover: { scale: [1, 1.2, 0], opacity: [1, 1, 0], transition: { duration: 0.5, delay: 0.2 } }
                            }}
                        >
                            3
                        </motion.div>
                    </div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center mt-1">Cálculo de Ruta</div>
                </motion.div>

                {/* Connecting particles (simulate routing) */}
                <div className="absolute left-[35%] top-1/2 -translate-y-1/2 flex flex-col gap-10 h-[170px] justify-center w-[50px]">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                            style={{ backgroundColor: i === 0 ? '#10b981' : i === 1 ? '#0ea5e9' : '#f59e0b' }}
                            variants={{
                                rest: { opacity: 0, x: -25, y: i === 0 ? 55 : i === 2 ? -55 : 0 },
                                hover: {
                                    opacity: [0, 1, 0],
                                    x: [0, 45],
                                    y: i === 0 ? [55, 0] : i === 2 ? [-55, 0] : [0, 0],
                                    transition: { duration: 0.8, delay: i * 0.2, repeat: Infinity, repeatDelay: 1 }
                                }
                            }}
                        />
                    ))}
                </div>

                {/* Agents */}
                <div className="flex flex-col gap-3.5 relative z-10">
                    {[
                        { name: "Soporte", colorHex: "#10b981", bgClass: "bg-emerald-50", textClass: "text-emerald-600", dotClass: "bg-emerald-500" },
                        { name: "Ventas", colorHex: "#0ea5e9", bgClass: "bg-sky-50", textClass: "text-sky-600", dotClass: "bg-sky-500" },
                        { name: "Cobranzas", colorHex: "#f59e0b", bgClass: "bg-amber-50", textClass: "text-amber-600", dotClass: "bg-amber-500" }
                    ].map((agent, i) => (
                        <motion.div
                            key={i}
                            className="bg-white rounded-xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-slate-200 py-2.5 px-4 flex items-center gap-3 w-40 relative will-change-transform"
                            variants={{
                                rest: { x: 0, opacity: 0.8 },
                                hover: {
                                    x: -10,
                                    opacity: 1,
                                    boxShadow: `0 15px 30px -5px ${agent.colorHex}30`,
                                    borderColor: `${agent.colorHex}60`
                                }
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: i * 0.1 }}
                        >
                            <div className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0`}>
                                <Users size={14} className="text-slate-500" />
                            </div>
                            <div className="flex-1">
                                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">{agent.name}</div>
                                <div className="flex items-center gap-1.5 mt-1.5">
                                    <motion.div
                                        className={`w-1.5 h-1.5 rounded-full ${agent.dotClass}`}
                                        variants={{
                                            rest: { scale: 1 },
                                            hover: { scale: [1, 1.5, 1], filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"], transition: { repeat: Infinity, duration: 1, delay: i * 0.3 } }
                                        }}
                                    />
                                    <span className="text-[10px] text-slate-600 font-bold">Online</span>
                                </div>
                            </div>

                            {/* Message Bubble arriving */}
                            <motion.div
                                className={`absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 ${agent.bgClass} rounded-full flex items-center justify-center ${agent.textClass} shadow-sm border border-white`}
                                style={{ boxShadow: `0 0 10px ${agent.colorHex}40` }}
                                variants={{
                                    rest: { scale: 0, opacity: 0 },
                                    hover: { scale: [0, 1.2, 1], opacity: [0, 1, 0], transition: { delay: 0.6 + (i * 0.2), duration: 1, repeat: Infinity, repeatDelay: 1 } }
                                }}
                            >
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" /></svg>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// 4. Dashboard & Analytics - Animated Cards (Amber)
const AnalyticsVisual = () => {
    const bars = [40, 70, 45, 90, 60, 85, 100];
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none perspective-[1200px]">
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-amber-200/40 blur-[80px] -z-10"
                variants={{
                    rest: { opacity: 0.5, scale: 1 },
                    hover: { opacity: 0.9, scale: 1.1 }
                }}
                transition={{ duration: 0.8 }}
            />

            {/* Dashboard Card */}
            <motion.div
                className="relative w-[75%] h-[60%] bg-white/95 backdrop-blur-xl rounded-2xl border border-amber-200 shadow-[0_20px_50px_rgba(245,158,11,0.15)] flex flex-col p-4 z-10 will-change-transform"
                variants={{
                    rest: { rotateX: 15, rotateY: -15, rotateZ: 2, scale: 0.9, y: 10 },
                    hover: { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1.05, y: -5, boxShadow: "0 30px 60px rgba(245,158,11,0.25)" }
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
                <div className="flex gap-2 mb-4 border-b border-amber-100/50 pb-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                </div>

                {/* Chart Area */}
                <div className="flex-1 flex items-end justify-between gap-2 px-1">
                    {bars.map((height, i) => (
                        <motion.div
                            key={i}
                            className="w-full bg-gradient-to-t from-amber-500 to-amber-300 rounded-t-sm relative group/bar"
                            variants={{
                                rest: { height: `${height * 0.4}%` },
                                hover: { height: `${height}%` }
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.04 }}
                        >
                            <motion.div
                                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] font-bold py-0.5 px-1.5 rounded opacity-0 whitespace-nowrap"
                                variants={{
                                    rest: { opacity: 0, y: 5 },
                                    hover: { opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.04 } }
                                }}
                            >
                                {height}%
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Floating metrics element */}
            <motion.div
                className="absolute right-[10%] top-[20%] bg-white p-2.5 rounded-xl shadow-xl border border-amber-100 z-20 flex items-center gap-3 will-change-transform"
                variants={{
                    rest: { y: 10, opacity: 0, scale: 0.8 },
                    hover: { y: -15, opacity: 1, scale: 1.1 }
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
            >
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div className="pr-2">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Resolución</div>
                    <div className="text-sm font-extrabold text-slate-900 leading-tight">99.9%</div>
                </div>
            </motion.div>
        </div>
    );
};

const featureSectionsData = [
    {
        label: 'Centralización Total',
        title: 'Bandeja Única Omnicanal',
        description: 'Gestioná WhatsApp, Facebook Messenger, Instagram y Webchat desde una sola interfaz centralizada. Eliminá el caos de las consultas dispersas en múltiples plataformas y dispositivos.',
        bullets: [
            'Interfaz Unificada: Todos los canales en una sola pantalla.',
            'Historial Conversacional: Contexto completo del usuario.',
            'Respuestas Rápidas: Plantillas y atajos para agilizar la atención.'
        ],
        Visual: OmnichannelVisual,
        icon: MessageSquare,
        colorClass: 'text-sky-600',
        bgClass: 'bg-sky-50',
        borderClass: 'border-sky-300',
        spotlightColor: 'rgba(14,165,233,0.15)',
    },
    {
        label: 'Inteligencia Artificial',
        title: 'IA Generativa Integrada',
        description: 'Chatbots inteligentes que no solo ofrecen opciones interactivas, sino que comprenden el lenguaje natural y resuelven consultas complejas de manera autónoma las 24 horas.',
        bullets: [
            'Procesamiento Natural: Entiende la intención del usuario.',
            'Resolución Autónoma: Manejo de FAQs sin intervención humana.',
            'Disponibilidad 24/7: Atención continua sin interrupciones.'
        ],
        Visual: AIVisual,
        icon: Bot,
        colorClass: 'text-indigo-600',
        bgClass: 'bg-indigo-50',
        borderClass: 'border-indigo-300',
        spotlightColor: 'rgba(99,102,241,0.15)',
    },
    {
        label: 'Colaboración en Equipo',
        title: 'Gestión Multi-agente',
        description: 'Asignación inteligente de conversaciones a diferentes operadores de forma simultánea bajo un mismo número de contacto, optimizando los tiempos de respuesta.',
        bullets: [
            'Enrutamiento Inteligente: Asignación al agente adecuado.',
            'Trabajo Colaborativo: Notas internas y transferencias.',
            'Un Solo Número: Múltiples agentes bajo una misma cuenta.'
        ],
        Visual: MultiAgentVisual,
        icon: Users,
        colorClass: 'text-emerald-600',
        bgClass: 'bg-emerald-50',
        borderClass: 'border-emerald-300',
        spotlightColor: 'rgba(16,185,129,0.15)',
    },
    {
        label: 'Métricas Reales',
        title: 'Dashboard & Analytics',
        description: 'Visualizá reportes en tiempo real sobre el desempeño de agentes, volumen de mensajes procesados y niveles de satisfacción del cliente para una mejora continua.',
        bullets: [
            'Métricas Clave: SLAs, tiempos de respuesta y abandono.',
            'Supervisión en Vivo: Control total de la operación.',
            'Exportación de Datos: Reportes detallados para gerencia.'
        ],
        Visual: AnalyticsVisual,
        icon: LineChart,
        colorClass: 'text-amber-600',
        bgClass: 'bg-amber-50',
        borderClass: 'border-amber-300',
        spotlightColor: 'rgba(245,158,11,0.15)',
    }
];

const IzziChat = () => {
    const openModal = useContactStore(s => s.openModal);
    const { scrollYProgress } = useScroll();

    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    const corporateFeatures = [
        { icon: Target, title: "Automatización de Ventas", desc: "Calificación de leads en tiempo real a través de IA para cerrar negocios más rápido y de manera automatizada." },
        { icon: LifeBuoy, title: "Soporte Técnico Eficiente", desc: "Resolución de dudas frecuentes y problemas técnicos de Nivel 1 sin necesidad de intervención humana." },
        { icon: Database, title: "Integración CRM", desc: "Sincronizá todas tus conversaciones e historial de clientes directamente con tus sistemas de gestión interna." },
    ];

    const governmentFeatures = [
        { icon: Building2, title: "Atención al Ciudadano 2.0", desc: "Gestión masiva de consultas gubernamentales con trazabilidad completa de cada interacción ciudadana." },
        { icon: CalendarCheck, title: "Trámites y Turnos", desc: "Automatización de procesos administrativos, otorgamiento de turnos y guías de trámites de manera ágil y segura." },
        { icon: Shield, title: "Transparencia Total", desc: "Registro histórico seguro de todas las interacciones para fines de auditoría, control de gestión y mejora continua." },
    ];

    return (
        <main className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/20 selection:text-brand-dark overflow-x-hidden">
            <Helmet>
                <title>IZZIchat | Omnicanalidad e IA by Globaltech</title>
                <meta name="description" content="Centralizá WhatsApp, Instagram y Webchat. Potenciá tu respuesta con Inteligencia Artificial." />
            </Helmet>

            {/* Global Ambient Dot Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col">

                {/* ──────────── LIGHT HERO ──────────── */}
                <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-24 px-6 overflow-hidden">
                    <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none z-0">
                        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sky-100/50 via-white/0 to-white/0" />
                    </motion.div>

                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                            {/* Left Text Column */}
                            <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left">
                                <Badge delay={0} className="mb-6">
                                    IZZIchat by Globaltech
                                </Badge>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                                >
                                    La Evolución de la Atención: <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">Omnicanalidad e IA</span> en un solo lugar.
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl"
                                >
                                    Centralizá WhatsApp, Instagram y Webchat en una bandeja única. Potenciá tu capacidad de respuesta con la Inteligencia Artificial de IZZIchat, ahora integrada en el ecosistema de Globaltech.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="mt-10 flex flex-col sm:flex-row items-center gap-6"
                                >
                                    <button
                                        onClick={() => openModal()}
                                        className="group relative inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_15px_40px_rgba(15,23,42,0.25)] hover:bg-slate-800 transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none"
                                    >
                                        Solicitar Demo Personalizada
                                        <ArrowRight size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1 text-slate-300 group-hover:text-white" />
                                    </button>
                                </motion.div>
                            </div>

                            {/* Right Image Placeholder Column */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="col-span-1 lg:col-span-5 relative w-full aspect-[4/3] md:aspect-auto h-[300px] md:h-[450px]"
                            >
                                <div className="absolute inset-0 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center group/hero bg-gradient-to-br from-slate-100 to-sky-50">
                                    <img
                                        src={izziHeroImage}
                                        alt="IZZIchat Omnicanalidad"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/hero:scale-105 opacity-90"
                                    />
                                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none z-10" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ──────────── CONSOLIDATED BLOCK: DESAFÍO & SOLUCIÓN ──────────── */}
                <section className="relative py-24 mb-10 w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <SpotlightCard
                            spotlightColor="rgba(14, 165, 233, 0.08)"
                            className="w-full flex flex-col border border-slate-200/80 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_80px_-10px_rgba(14,165,233,0.15)] transition-all duration-500 overflow-hidden group/main"
                        >
                            <div className="flex flex-col lg:flex-row items-stretch">

                                {/* ── LEFT HALF: El Desafío (Dark) ── */}
                                <motion.div
                                    className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-slate-900 relative overflow-hidden"
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.7 }}
                                >
                                    {/* Ambient red/orange glow */}
                                    <div className="absolute -top-20 -left-20 w-[300px] h-[300px] rounded-full bg-red-500/10 blur-[100px] pointer-events-none" />
                                    <div className="absolute -bottom-10 -right-10 w-[200px] h-[200px] rounded-full bg-orange-500/8 blur-[80px] pointer-events-none" />
                                    {/* Subtle grid overlay */}
                                    <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

                                    <div className="relative z-10">
                                        {/* Custom badge inline to avoid stretch */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5 }}
                                            className="inline-flex items-center gap-2 rounded-full bg-red-500/10 text-red-400 px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-red-500/20 mb-8 self-start"
                                        >
                                            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                                            El Desafío
                                        </motion.div>

                                        <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-display font-extrabold text-white leading-[1.1] mb-5 tracking-tight">
                                            Tu comunicación{' '}
                                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">fragmentada</span>
                                        </h3>

                                        <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-10 max-w-lg">
                                            En la era de la inmediatez, perder tiempo es perder oportunidades. Muchas empresas pierden eficiencia crítica debido a:
                                        </p>

                                        <div className="space-y-4">
                                            {[
                                                'Consultas dispersas en múltiples plataformas.',
                                                'Tiempos de respuesta lentos que frustran al usuario.',
                                                'Falta de trazabilidad en la atención al cliente.',
                                                'Equipos de soporte saturados por tareas repetitivas.'
                                            ].map((bullet, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -15 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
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

                                {/* ── RIGHT HALF: La Solución (Light) ── */}
                                <motion.div
                                    className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white via-sky-50/30 to-emerald-50/20 relative overflow-hidden"
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.7, delay: 0.15 }}
                                >
                                    {/* Ambient brand glow */}
                                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand/6 blur-[100px] pointer-events-none" />
                                    <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-emerald-400/5 blur-[80px] pointer-events-none" />

                                    <div className="relative z-10">
                                        {/* Custom badge inline to avoid stretch */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.1 }}
                                            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-600 px-4 py-1.5 text-xs font-bold tracking-widest uppercase ring-1 ring-emerald-200 mb-8 self-start shadow-sm"
                                        >
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            La Solución
                                        </motion.div>

                                        <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-display font-extrabold text-slate-900 leading-[1.1] mb-5 tracking-tight">
                                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">IZZIchat</span> centraliza el caos
                                        </h3>

                                        <p className="text-slate-500 text-base lg:text-lg leading-relaxed mb-10 max-w-lg">
                                            Tu equipo es productivo y tus usuarios reciben respuestas precisas al instante. Una plataforma, cero fricciones.
                                        </p>

                                        <div className="space-y-4">
                                            {[
                                                'Bandeja única omnicanal para todos tus canales.',
                                                'IA generativa que resuelve consultas 24/7.',
                                                'Trazabilidad completa de cada interacción.',
                                                'Equipos liberados de tareas repetitivas.'
                                            ].map((bullet, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: 15 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                                                    className="flex items-start gap-3.5 group/bullet"
                                                >
                                                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-brand/10 border border-brand/20 text-brand flex items-center justify-center shrink-0 shadow-sm group-hover/bullet:bg-brand group-hover/bullet:text-white group-hover/bullet:scale-110 group-hover/bullet:shadow-[0_4px_12px_rgba(14,165,233,0.3)] transition-all duration-300">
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

                {/* ──────────── PILARES TECNOLÓGICOS ──────────── */}
                <section className="relative py-20">
                    <div className="max-w-6xl mx-auto px-6 relative z-10">

                        {/* ──────────── PILARES TECNOLÓGICOS (FEATURE GRID) ──────────── */}
                        {featureSectionsData.map((s, i) => (
                            <motion.div
                                key={s.label}
                                className="relative min-h-[50vh] lg:min-h-[70vh] flex flex-col justify-center py-12 lg:py-20 group/section"
                                initial="hidden"
                                whileInView="rest"
                                whileHover="hover"
                                viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                variants={{
                                    hidden: { opacity: 0 },
                                    rest: { opacity: 1 },
                                    hover: { opacity: 1 }
                                }}
                            >
                                <div className={`flex flex-col-reverse lg:flex-row${i % 2 === 0 ? '' : '-reverse'} items-center gap-10 lg:gap-24 relative z-10`}>

                                    <motion.div
                                        className="w-full md:w-1/2 perspective-[1000px] will-change-transform"
                                        variants={{
                                            hidden: { opacity: 0, x: i % 2 === 0 ? -40 : 40, rotateY: i % 2 === 0 ? -10 : 10 },
                                            rest: { opacity: 1, x: 0, rotateY: 0 },
                                            hover: { opacity: 1, x: 0, rotateY: 0 }
                                        }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                    >
                                        <SpotlightCard
                                            spotlightColor={s.spotlightColor}
                                            className={`w-full aspect-square relative flex items-center justify-center bg-white/40 border ${s.borderClass} rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] backdrop-blur-md group-hover/section:border-${s.colorClass.split('-')[1]}-400 group-hover/section:shadow-[0_30px_80px_-15px_${s.spotlightColor}] transition-colors duration-700`}
                                        >
                                            <div className="absolute inset-0 z-10 w-full h-full rounded-[3rem] overflow-hidden">
                                                <s.Visual />
                                            </div>
                                            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/80 to-transparent opacity-0 group-hover/section:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />
                                        </SpotlightCard>
                                    </motion.div>

                                    <motion.div
                                        className="w-full md:w-1/2 space-y-6 will-change-transform"
                                        variants={{
                                            hidden: { opacity: 0, x: i % 2 === 0 ? 40 : -40 },
                                            rest: { opacity: 1, x: 0 },
                                            hover: { opacity: 1, x: 0 }
                                        }}
                                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                    >
                                        <motion.div
                                            className="flex items-center gap-4 mb-5"
                                            variants={{
                                                rest: { x: 0 },
                                                hover: { x: 10 }
                                            }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <div className={`w-14 h-14 rounded-2xl ${s.bgClass} border border-slate-200/50 flex items-center justify-center shadow-inner group-hover/section:scale-110 group-hover/section:shadow-lg transition-all duration-500`}>
                                                <s.icon size={26} className={s.colorClass} strokeWidth={1.8} />
                                            </div>
                                            <span className={`text-sm font-bold uppercase tracking-widest ${s.colorClass}`}>
                                                {s.label}
                                            </span>
                                        </motion.div>

                                        <h3 className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.15]">
                                            {s.title}
                                        </h3>
                                        <p className="text-slate-500 text-lg leading-relaxed font-normal group-hover/section:text-slate-700 transition-colors duration-500">
                                            {s.description}
                                        </p>

                                        <ul className="space-y-4 pt-4">
                                            {s.bullets.map((b, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    className="flex items-start gap-4 text-slate-700 font-medium group cursor-default"
                                                    variants={{
                                                        hidden: { opacity: 0, y: 10 },
                                                        rest: { opacity: 1, y: 0, x: 0, transition: { delay: 0.4 + (idx * 0.1) } },
                                                        hover: { opacity: 1, y: 0, x: 5, transition: { type: "spring", stiffness: 300, delay: idx * 0.05 } }
                                                    }}
                                                >
                                                    <div className={`mt-1.5 min-w-[6px] h-[6px] rounded-full ${s.bgClass} shadow-[0_0_8px_currentColor] ${s.colorClass} transition-all duration-300 group-hover:scale-150 group-hover:bg-current`} />
                                                    <span className="leading-relaxed group-hover:text-slate-900 transition-colors">{b}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </motion.div>

                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ──────────── FLOATING CAPABILITIES GRID: ENFOQUE ESTRATÉGICO ──────────── */}
                <section className="py-16 md:py-24 lg:py-32 relative overflow-hidden  ">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                            className="text-center mb-20 relative"
                        >
                            <Badge delay={0} className="mb-4">Soluciones a Medida</Badge>
                            <h3 className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.15]">
                                Enfoque <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">Estratégico</span>
                            </h3>
                            <p className="text-slate-500 mt-6 text-lg md:text-xl max-w-2xl mx-auto font-normal">
                                Como proveedores líderes, adaptamos la potencia de IZZIchat a las necesidades específicas del sector privado y gubernamental.
                            </p>
                        </motion.div>

                        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                            {/* Sector Corporativo */}
                            <div>
                                <h4 className="flex items-center gap-3 text-2xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
                                    <span className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                                        <Building2 size={20} />
                                    </span>
                                    Sector Corporativo
                                </h4>
                                <div className="space-y-6">
                                    {corporateFeatures.map((feat, idx) => (
                                        <SpotlightCard
                                            key={idx}
                                            spotlightColor="rgba(59, 130, 246, 0.1)"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                                            className="group/card relative bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.1)] hover:border-blue-200 transition-all duration-300"
                                        >
                                            <div className="flex gap-5">
                                                <div className="w-12 h-12 shrink-0 rounded-2xl bg-blue-50 border border-blue-100 text-blue-500 flex items-center justify-center group-hover/card:bg-blue-500 group-hover/card:text-white transition-all duration-300">
                                                    <feat.icon size={22} />
                                                </div>
                                                <div>
                                                    <h5 className="text-lg font-bold text-slate-900 mb-2 group-hover/card:text-blue-600 transition-colors duration-300">{feat.title}</h5>
                                                    <p className="text-sm text-slate-500 leading-relaxed font-medium transition-colors duration-300">{feat.desc}</p>
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    ))}
                                </div>
                            </div>

                            {/* Sector Gubernamental */}
                            <div>
                                <h4 className="flex items-center gap-3 text-2xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
                                    <span className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                                        <Shield size={20} />
                                    </span>
                                    Sector Gubernamental
                                </h4>
                                <div className="space-y-6">
                                    {governmentFeatures.map((feat, idx) => (
                                        <SpotlightCard
                                            key={idx}
                                            spotlightColor="rgba(16, 185, 129, 0.1)"
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                                            className="group/card relative bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.1)] hover:border-emerald-200 transition-all duration-300"
                                        >
                                            <div className="flex gap-5">
                                                <div className="w-12 h-12 shrink-0 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center group-hover/card:bg-emerald-500 group-hover/card:text-white transition-all duration-300">
                                                    <feat.icon size={22} />
                                                </div>
                                                <div>
                                                    <h5 className="text-lg font-bold text-slate-900 mb-2 group-hover/card:text-emerald-600 transition-colors duration-300">{feat.title}</h5>
                                                    <p className="text-sm text-slate-500 leading-relaxed font-medium transition-colors duration-300">{feat.desc}</p>
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ──────────── EL VALOR AGREGADO DE GLOBALTECH ──────────── */}
                <section className="py-24">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                            className="text-center mb-16 relative flex flex-col items-center"
                        >
                            <Badge delay={0.1} className="mb-4">
                                Propuesta de Valor
                            </Badge>
                            <h3 className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.15]">
                                El Valor Agregado de <span className="text-brand">Globaltech</span>
                            </h3>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: MapPin, title: 'Soporte Local', desc: 'Respaldo técnico directo y personalizado en Argentina, asegurando disponibilidad total.' },
                                { icon: Zap, title: 'Implementación Ágil', desc: 'Configuración y puesta en marcha de todo el ecosistema digital en tiempo récord.' },
                                { icon: ShieldCheck, title: 'Seguridad y Confianza', desc: 'Cumplimos con rigurosos estándares de seguridad requeridos por organismos públicos y corporaciones.' }
                            ].map((item, idx) => (
                                <SpotlightCard
                                    key={idx}
                                    spotlightColor="rgba(14, 165, 233, 0.1)"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2, margin: "50px" }}
                                    transition={{ duration: 0.5, delay: 0.1 + (idx * 0.1) }}
                                    className="group relative flex flex-col bg-white/40 backdrop-blur-md border border-slate-200/60 rounded-3xl p-8 hover:border-brand/30 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(14,165,233,0.08)]"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand/10 to-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-brand/20">
                                        <item.icon size={26} className="text-brand" strokeWidth={1.5} />
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand transition-colors duration-300">{item.title}</h4>
                                    <p className="text-slate-500 leading-relaxed font-medium">
                                        {item.desc}
                                    </p>

                                    {/* Subtle decorative accent */}
                                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none">
                                        <item.icon size={100} />
                                    </div>
                                </SpotlightCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ──────────── GLOBAL BOTTOM CTA ──────────── */}
                <div className="relative z-20">
                    <BottomCTA
                        badgeText="Empieza Hoy Mismo"
                        title={
                            <>
                                Transformá tu atención <br className="hidden md:block" /> con{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    IZZIchat
                                </span>
                            </>
                        }
                        description="Descubrí cómo la inteligencia artificial y la omnicanalidad pueden reducir tus costos operativos y aumentar exponencialmente la satisfacción de tus usuarios."
                        buttonText="Solicitar Demo Personalizada"
                        fields={IZZICHAT_FORM_FIELDS}
                    />
                </div>

            </div>
        </main>
    );
};

export default IzziChat;
