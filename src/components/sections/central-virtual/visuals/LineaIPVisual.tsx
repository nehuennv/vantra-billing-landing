import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Cloud, BellOff, Voicemail } from 'lucide-react';

const LineaIPVisual = () => {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none bg-slate-50/50">
            {/* Grid y Glows de fondo */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-indigo-500/10 blur-[120px] rounded-full" />
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-300/20 blur-[100px] rounded-full" />

            <div className="relative w-full h-full flex items-center justify-center z-10 px-4 sm:px-6">

                {/* 1. Nube / Origen de la Línea IP */}
                <motion.div
                    className="absolute left-2 sm:left-6 lg:left-8 flex flex-col items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-lg shadow-slate-200/50 border border-slate-200 flex items-center justify-center z-20">
                        <Cloud size={28} className="text-indigo-600" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white/50 px-2 py-0.5 rounded-full shadow-sm border border-slate-100/50">Línea IP</span>
                </motion.div>

                {/* Línea troncal principal con paquete de datos animado */}
                <div className="absolute left-[60px] sm:left-[80px] lg:left-[90px] right-[65%] h-0.5 bg-indigo-100">
                    <motion.div
                        className="absolute top-1/2 -translate-y-1/2 w-8 sm:w-12 h-1 bg-indigo-400 rounded-full blur-[1px]"
                        animate={{ left: ['-50%', '100%'], opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                {/* 2. Nodo Central (Central PBX) */}
                <motion.div
                    className="absolute left-[30%] sm:left-[35%] w-16 h-16 sm:w-20 sm:h-20 rounded-[1.5rem] sm:rounded-[2rem] bg-white border-2 border-indigo-500/20 flex items-center justify-center shadow-xl shadow-indigo-500/10 z-20"
                    animate={{
                        scale: [1, 1.05, 1],
                        boxShadow: [
                            "0 20px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.01)",
                            "0 20px 25px -5px rgba(99,102,241,0.15), 0 8px 10px -6px rgba(99,102,241,0.1)",
                            "0 20px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.01)"
                        ]
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-50 flex items-center justify-center">
                        <Phone size={24} className="text-indigo-600" fill="currentColor" fillOpacity={0.1} />
                    </div>
                </motion.div>

                {/* 3. Conexiones a los internos (SVG para líneas curvas suaves) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 300" preserveAspectRatio="none">
                    <path d="M 160 150 C 190 150 190 60 230 60" fill="none" stroke="currentColor" className="text-indigo-200" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                    <path d="M 160 150 C 190 150 190 150 230 150" fill="none" stroke="currentColor" className="text-indigo-200" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                    <path d="M 160 150 C 190 150 190 240 230 240" fill="none" stroke="currentColor" className="text-indigo-200" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                </svg>

                {/* 4. Internos (Extensions) */}
                <div className="absolute right-2 sm:right-6 lg:right-10 left-[53%] sm:left-[55%] flex flex-col justify-between h-[65%] z-20">

                    {/* INT 201: Disponible / Llamada Activa */}
                    <motion.div
                        className="w-full h-12 sm:h-14 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm flex items-center px-3 sm:px-4 gap-3 relative overflow-hidden pointer-events-auto cursor-default"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02, x: -5, boxShadow: "0 10px 25px -5px rgba(16,185,129,0.15)" }}
                        transition={{ delay: 0.2 }}
                    >
                        <motion.div
                            className="absolute inset-y-0 left-0 w-1 bg-emerald-400"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                            <Phone size={14} className="text-emerald-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-[11px] sm:text-[12px] font-bold text-slate-800 tracking-wide truncate">INT 201</div>
                            <div className="text-[9px] sm:text-[10px] text-slate-400 font-medium truncate">Recepción • Disponible</div>
                        </div>
                    </motion.div>

                    {/* INT 202: No Molestar (DND) */}
                    <motion.div
                        className="w-full h-12 sm:h-14 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm flex items-center px-3 sm:px-4 gap-3 relative overflow-hidden opacity-90 pointer-events-auto cursor-default"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02, x: -5, opacity: 1, boxShadow: "0 10px 25px -5px rgba(245,158,11,0.15)" }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="absolute inset-y-0 left-0 w-1 bg-amber-400" />
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                            <BellOff size={14} className="text-amber-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-[11px] sm:text-[12px] font-bold text-slate-800 tracking-wide truncate">INT 202</div>
                            <div className="text-[9px] sm:text-[10px] text-slate-400 font-medium truncate">Ventas • No Molestar</div>
                        </div>
                    </motion.div>

                    {/* INT 203: Correo de Voz */}
                    <motion.div
                        className="w-full h-12 sm:h-14 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm flex items-center px-3 sm:px-4 gap-3 relative overflow-hidden opacity-90 pointer-events-auto cursor-default"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02, x: -5, opacity: 1, boxShadow: "0 10px 25px -5px rgba(99,102,241,0.15)" }}
                        transition={{ delay: 0.6 }}
                    >
                        <div className="absolute inset-y-0 left-0 w-1 bg-indigo-500" />
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                            <Voicemail size={14} className="text-indigo-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-[11px] sm:text-[12px] font-bold text-slate-800 tracking-wide truncate">INT 203</div>
                            <div className="text-[9px] sm:text-[10px] text-slate-400 font-medium truncate">Soporte • Buzón</div>
                        </div>
                        {/* Indicador de nuevo mensaje */}
                        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-indigo-500 flex items-center justify-center text-[9px] font-bold text-white shrink-0">
                            1
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default LineaIPVisual;