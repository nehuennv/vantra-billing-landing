import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Terminal, ShieldCheck, Zap, Activity, CheckCircle2, ChevronRight, Cpu, Radio, Wifi } from 'lucide-react';

// Variantes para orquestar la lista de logs con un efecto de entrada fluido y profesional
const logItemVariants: Variants = {
    hidden: { opacity: 0, x: -10, filter: 'blur(8px)', scale: 0.98 },
    visible: {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 25
        }
    }
};

const TerminalVisual = () => {
    const [input, setInput] = useState('');
    const [logs, setLogs] = useState([
        { type: 'system', text: '--- GLOBALTECH NETWORK OPERATING CENTER v4.2 ---' },
        { type: 'activity', text: 'Diagnosticando integridad de nodos...' },
        { type: 'zap', text: 'Ancho de banda garantizado: 10 Gbps', highlight: '10 Gbps' },
        { type: 'shield', text: 'Protocolo de seguridad BGP activo' },
    ]);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll al final cuando agregamos logs
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && input.trim()) {
            const cmd = input.trim().toLowerCase();
            const newLog = { type: 'command', text: input.trim() };
            setLogs(prev => [...prev, newLog]);
            setInput('');

            // Simulación de respuestas técnicas corporativas
            setTimeout(() => {
                let responseText = `Error: '${cmd}' no reconocido. Comandos: status, ping, scan.`;
                let type = 'activity';

                if (cmd === 'scan') {
                    responseText = 'Nodos CORE: 100% activos. Latencia promedio: 0.92ms.';
                    type = 'check';
                } else if (cmd === 'ping') {
                    responseText = 'Respuesta desde backbone internacional: tiempo=0.7ms.';
                    type = 'zap';
                } else if (cmd === 'clear') {
                    setLogs([{ type: 'system', text: 'Terminal restablecida. Monitoreo activo.' }]);
                    return;
                } else if (cmd === 'status') {
                    responseText = 'SISTEMA: Operación Normal. Sin alarmas de red detectadas.';
                    type = 'shield';
                } else if (cmd === 'help') {
                    responseText = 'Comandos: scan, ping, status, clear, help.';
                    type = 'system';
                }

                setLogs(prev => [...prev, { type, text: responseText }]);
            }, 500);
        }
    };

    return (
        <div
            className="w-full h-full bg-white/70 backdrop-blur-xl flex flex-col font-mono text-[13px] leading-relaxed group relative transition-all duration-300"
            onClick={() => inputRef.current?.focus()}
        >
            {/* ── Ambient Glow (Muy sutil para dar vida) ── */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-brand/5 to-transparent pointer-events-none" />

            {/* ── Header: Identidad Corporativa ── */}
            <div className="bg-slate-50/80 backdrop-blur-md border-b border-slate-200/50 px-5 py-3.5 flex items-center justify-between shrink-0 z-10">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-slate-200 group-hover:bg-red-400/60 transition-colors duration-500" />
                    <div className="w-3 h-3 rounded-full bg-slate-200 group-hover:bg-amber-400/60 transition-colors duration-500 delay-75" />
                    <div className="w-3 h-3 rounded-full bg-slate-200 group-hover:bg-emerald-400/60 transition-colors duration-500 delay-150" />
                </div>
                <div className="text-[9px] text-slate-400 font-bold tracking-[0.2em] uppercase flex items-center gap-3">
                    <div className="flex items-center gap-2 text-emerald-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
                        SYSTEM_ONLINE
                    </div>
                </div>
            </div>

            {/* ── Real-time Analytics Bar ── */}
            <div className="px-6 py-2.5 bg-white/40 border-b border-slate-200/40 flex justify-between items-center z-10">
                <div className="flex gap-8">
                    <div className="flex items-center gap-2">
                        <Cpu size={12} className="text-slate-400" />
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">NOC_LOAD:</span>
                        <span className="text-[11px] text-slate-700 font-black tabular-nums">12.4%</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Radio size={12} className="text-slate-400" />
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">THROUGHPUT:</span>
                        <span className="text-[11px] text-brand font-black tabular-nums">4.2 Gbps</span>
                    </div>
                </div>
                <Wifi size={14} className="text-slate-300" />
            </div>

            {/* ── Main Terminal Body ── */}
            <div
                ref={scrollRef}
                className="p-6 md:p-8 flex flex-col flex-1 overflow-y-auto scrollbar-hide z-10"
            >
                {/* Empujamos el contenido hacia abajo */}
                <div className="flex flex-col gap-4 min-h-full justify-end">
                    <AnimatePresence mode="popLayout">
                        {logs.map((log, i) => (
                            <motion.div
                                key={`${i}-${log.text}`}
                                variants={logItemVariants}
                                initial="hidden"
                                animate="visible"
                                className="flex items-start gap-4"
                            >
                                <div className="mt-1 shrink-0">
                                    {log.type === 'system' && <Terminal size={14} className="text-slate-400" />}
                                    {log.type === 'activity' && <Activity size={14} className="text-slate-500" />}
                                    {log.type === 'zap' && <Zap size={14} className="text-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.2)]" />}
                                    {log.type === 'shield' && <ShieldCheck size={14} className="text-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.2)]" />}
                                    {log.type === 'check' && <CheckCircle2 size={14} className="text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.2)]" />}
                                    {log.type === 'command' && <span className="text-brand font-black text-xs">GLOBALTECH:</span>}
                                </div>

                                <div className={`flex-1 ${log.type === 'command'
                                        ? 'text-slate-900 font-bold'
                                        : log.type === 'system'
                                            ? 'text-slate-400 text-[11px] uppercase tracking-wider bg-slate-50 px-2 py-0.5 rounded border border-slate-100'
                                            : 'text-slate-600 font-medium'
                                    }`}>
                                    {log.text}
                                    {log.highlight && (
                                        <span className="ml-2 text-brand font-black bg-brand/5 border border-brand/10 px-1.5 rounded text-[11px]">
                                            {log.highlight}
                                        </span>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Interactive Bottom Input Row */}
                    <div className="flex items-center gap-4 mt-6 pt-6 border-t border-slate-100 bg-white/50 sticky bottom-0">
                        <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-brand font-black text-sm">❯</span>
                        </div>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="bg-transparent border-none outline-none flex-1 text-slate-900 placeholder:text-slate-300 font-bold tracking-tight text-[15px]"
                            placeholder="Comandos (scan, ping, status)..."
                            autoFocus
                        />
                        <div className="w-2 h-4 bg-brand/20 animate-pulse ml-auto rounded-[1px]" />
                    </div>
                </div>
            </div>

            {/* ── Technical Footer ── */}
            <div className="px-6 py-2 bg-slate-50/80 text-[9px] text-slate-400 font-bold flex justify-between z-10 border-t border-slate-200/50">
                <span className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-300" />
                    SESSION_ID: 154-GT-NOC
                </span>
                <span>SECURE_CONNECTION_ENABLED</span>
            </div>
        </div>
    );
};

export default TerminalVisual;
