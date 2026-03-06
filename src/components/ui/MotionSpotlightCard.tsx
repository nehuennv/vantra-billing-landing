import React from 'react';
import { motion } from 'framer-motion';

/**
 * SpotlightCard with Framer Motion support.
 * Wraps children in a motion.div that supports whileInView, initial, etc.
 * Follows the cursor with a radial spotlight glow effect.
 */
export const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(14,165,233,0.15)", ...motionProps }: any) => {
    const divRef = React.useRef<HTMLDivElement>(null);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = React.useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <motion.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={`group relative overflow-hidden transition-all duration-500 ${className}`}
            {...motionProps}
        >
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
                }}
            />
            <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0"
                style={{
                    opacity,
                    boxShadow: `inset 0 0 0 1px ${spotlightColor.replace(/[\d.]+\)$/g, '0.4)')}`,
                }}
            />
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </motion.div>
    );
};
