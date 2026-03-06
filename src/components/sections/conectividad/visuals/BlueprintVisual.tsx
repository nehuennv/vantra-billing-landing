// src/components/sections/conectividad/visuals/BlueprintVisual.tsx
import { motion } from 'framer-motion';
import { Server } from 'lucide-react';

const NODES = [
    { cx: 80, cy: 80, r: 5, label: 'NOC' },
    { cx: 80, cy: 220, r: 6, label: 'DC-1' },
    { cx: 320, cy: 80, r: 6, label: 'DC-2' },
    { cx: 320, cy: 220, r: 5, label: 'Edge' },
    { cx: 200, cy: 40, r: 4, label: null },
    { cx: 200, cy: 260, r: 4, label: null },
];

const PATHS = [
    { d: 'M 80,220 Q 140,185 200,150 Q 260,115 320,80', stroke: 'rgba(14,165,233,0.45)', width: 2, delay: 0.2 },
    { d: 'M 80,80 Q 140,115 200,150 Q 260,185 320,220', stroke: 'rgba(14,165,233,0.25)', width: 1.5, delay: 0.5 },
    { d: 'M 200,40 L 200,150 L 200,260', stroke: 'rgba(14,165,233,0.2)', width: 1, delay: 0.8 },
];

const BlueprintVisual = () => (
    <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-cyan-50/40 flex items-center justify-center overflow-hidden group">
        {/* Subtle Grid Background with dynamic offset */}
        <motion.div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(148,163,184,0.1) 1.5px, transparent 1.5px),
                    linear-gradient(90deg, rgba(148,163,184,0.1) 1.5px, transparent 1.5px)
                `,
                backgroundSize: '40px 40px',
            }}
            animate={{
                backgroundPosition: ['0px 0px', '40px 40px']
            }}
            transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
            }}
        />

        {/* Radial mask to fade grid edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,white_85%)] z-[1]" />

        {/* Dynamic scan line */}
        <motion.div
            className="absolute inset-x-0 h-px bg-brand/10 z-[2]"
            animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />

        {/* Network Topology SVG */}
        <div className="relative w-full h-full z-[2] p-8 transition-transform duration-700 group-hover:scale-[1.03]">
            <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-[0_0_20px_rgba(14,165,233,0.15)]" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
                    </linearGradient>
                </defs>

                {/* Backbone Paths — draw on scroll */}
                {PATHS.map((p, i) => (
                    <motion.path
                        key={i}
                        d={p.d}
                        stroke="url(#pathGrad)"
                        strokeWidth={p.width * 1.5}
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2.5, ease: 'easeInOut', delay: p.delay }}
                    />
                ))}

                {/* Connection Nodes with layered effects */}
                {NODES.map((node, i) => (
                    <g key={i}>
                        {/* Pulse rings */}
                        <motion.circle
                            cx={node.cx}
                            cy={node.cy}
                            r={node.r + 6}
                            fill="none"
                            stroke="rgba(14,165,233,0.3)"
                            strokeWidth="1.5"
                            initial={{ scale: 0, opacity: 0 }}
                            whileInView={{ scale: [0.6, 1.8], opacity: [0.8, 0] }}
                            viewport={{ once: true }}
                            transition={{ delay: 1.5 + i * 0.2, duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
                        />
                        {/* Node glow */}
                        <motion.circle
                            cx={node.cx}
                            cy={node.cy}
                            r={node.r + 2}
                            fill="rgba(14,165,233,0.2)"
                            className="blur-[4px]"
                        />
                        {/* Node dot */}
                        <motion.circle
                            cx={node.cx}
                            cy={node.cy}
                            r={node.r}
                            fill="#0ea5e9"
                            className="shadow-xl"
                            initial={{ scale: 0, opacity: 0 }}
                            whileInView={{ scale: [0, 1.5, 1], opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1.2 + i * 0.15, duration: 0.6, type: 'spring', stiffness: 200 }}
                        />
                        {/* Node label */}
                        {node.label && (
                            <motion.text
                                x={node.cx}
                                y={node.cy + node.r + 18}
                                textAnchor="middle"
                                className="fill-slate-500 text-[10px] font-mono font-black uppercase tracking-wider"
                                initial={{ opacity: 0, y: node.cy + 10 }}
                                whileInView={{ opacity: 1, y: node.cy + node.r + 18 }}
                                viewport={{ once: true }}
                                transition={{ delay: 2 + i * 0.12 }}
                            >
                                {node.label}
                            </motion.text>
                        )}
                    </g>
                ))}

                {/* Data Packets — multiple per path */}
                {PATHS.map((p, i) => (
                    <motion.circle
                        key={`packet-${i}`}
                        r={i === 0 ? 4 : 3.5}
                        fill={i === 0 ? '#0ea5e9' : '#fff'}
                        className="drop-shadow-[0_0_8px_rgba(14,165,233,0.9)]"
                        style={{ offsetPath: `path('${p.d}')` } as any}
                        initial={{ offsetDistance: '0%', opacity: 0 } as any}
                        animate={{
                            offsetDistance: '100%',
                            opacity: [0, 1, 1, 0],
                        } as any}
                        transition={{
                            duration: 3 + i * 0.5,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: 2.5 + i * 0.8,
                        }}
                    />
                ))}
            </svg>
        </div>

        {/* Central Hub with advanced lighting */}
        <motion.div
            className="absolute p-5 rounded-2xl border border-brand/20 bg-white z-[3] shadow-[0_20px_50px_-10px_rgba(14,165,233,0.25)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 1.5 }}
        >
            <motion.div
                className="absolute inset-0 rounded-2xl bg-brand/8 blur-2xl z-[-1]"
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="relative bg-brand/5 p-3 rounded-xl border border-brand/10">
                <Server size={36} className="text-brand relative z-10" />
            </div>
        </motion.div>
    </div>
);

export default BlueprintVisual;
