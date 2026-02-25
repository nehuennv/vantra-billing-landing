import React from 'react';

/**
 * Decorative dot grid pattern with radial fade + wave animation.
 * Dots pulse in a diagonal wave pattern using pure CSS keyframes.
 * Zero JS, zero re-renders — GPU only (opacity).
 */
interface DotGridProps {
    cols?: number;
    rows?: number;
    gap?: number;
    radius?: number;
    color?: string;
    className?: string;
}

const DotGrid = ({
    cols = 8,
    rows = 5,
    gap = 20,
    radius = 2.5,
    color = 'rgba(14,165,233,0.35)',
    className = '',
}: DotGridProps) => {
    const w = (cols - 1) * gap + radius * 2;
    const h = (rows - 1) * gap + radius * 2;
    const maskId = `dot-fade-${cols}-${rows}`;

    const dots: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            // Diagonal wave delay: each dot's delay based on its (row+col) position
            const delay = (r + c) * 0.12;
            dots.push(
                <circle
                    key={`${r}-${c}`}
                    cx={radius + c * gap}
                    cy={radius + r * gap}
                    r={radius}
                    fill={color}
                    style={{
                        animation: `dotWave 3s ease-in-out ${delay}s infinite`,
                    }}
                />
            );
        }
    }

    return (
        <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            fill="none"
            className={`pointer-events-none select-none ${className}`}
            aria-hidden
        >
            <defs>
                <radialGradient id={maskId}>
                    <stop offset="0%" stopColor="white" stopOpacity="1" />
                    <stop offset="55%" stopColor="white" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <mask id={`${maskId}-mask`}>
                    <rect width={w} height={h} fill={`url(#${maskId})`} />
                </mask>
            </defs>
            <style>{`
                @keyframes dotWave {
                    0%, 100% { opacity: 0.3; r: ${radius}px; }
                    50% { opacity: 1; r: ${radius * 1.5}px; }
                }
            `}</style>
            <g mask={`url(#${maskId}-mask)`}>
                {dots}
            </g>
        </svg>
    );
};

export default DotGrid;
