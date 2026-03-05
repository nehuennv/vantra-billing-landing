import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
    children: React.ReactNode;
    className?: string;
    spotlightColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
    children,
    className = "",
    spotlightColor = "#0ea5e9"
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
            className={`group relative overflow-hidden transition-all duration-500 ease-out hover:shadow-2xl ${className}`}
        >
            {/* Radial spotlight glow that follows the cursor */}
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-[1]"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}15, transparent 40%)`,
                }}
            />
            {/* Dynamic border glow on hover */}
            <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-[1]"
                style={{
                    opacity,
                    boxShadow: `inset 0 0 0 1px ${spotlightColor}40`,
                    borderRadius: 'inherit'
                }}
            />
            {children}
        </div>
    );
};
