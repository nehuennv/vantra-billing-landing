import { motion, useMotionValue } from 'framer-motion';
import { useEffect, useState } from 'react';
import Logo from './Logo';

interface SplashScreenProps {
    onComplete: () => void;
    onStartFadeOut?: () => void;
}

export const SplashScreen = ({ onComplete, onStartFadeOut }: SplashScreenProps) => {
    const [isHiding, setIsHiding] = useState(false);
    const progress = useMotionValue(0);
    const [displayProgress, setDisplayProgress] = useState(0);

    useEffect(() => {
        // Animate the progress value smoothly from 0 to 100
        const duration = 2000;

        const controls = progress.on("change", (latest) => {
            setDisplayProgress(Math.floor(latest));
        });

        const startProgress = setTimeout(() => {
            progress.set(0);
            const animateProgress = () => {
                const step = 100 / (duration / 16); // 60fps approx
                if (progress.get() < 100) {
                    progress.set(Math.min(100, progress.get() + step));
                    requestAnimationFrame(animateProgress);
                }
            };
            requestAnimationFrame(animateProgress);
        }, 400);

        // Sequence timing
        const hideTimer = setTimeout(() => {
            setIsHiding(true);
            if (onStartFadeOut) onStartFadeOut();
        }, 2800);

        const completeTimer = setTimeout(() => {
            onComplete();
        }, 3600);

        return () => {
            controls();
            clearTimeout(startProgress);
            clearTimeout(hideTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete, onStartFadeOut, progress]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{
                opacity: isHiding ? 0 : 1,
                scale: isHiding ? 1.05 : 1,
                filter: isHiding ? 'blur(10px)' : 'blur(0px)'
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-50 overflow-hidden pointer-events-none"
        >
            {/* --- PREMIUM BACKGROUND LAYERS --- */}

            {/* 1. Subtle, structured Dot Grid (matches infrastructure theme) */}
            <div
                className="absolute inset-0 opacity-[0.4]"
                style={{
                    backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />

            {/* 2. Soft, dynamic sweeping light effect across the background */}
            <motion.div
                animate={{
                    x: ['-50%', '50%', '-50%'],
                    rotate: [0, 5, 0]
                }}
                transition={{
                    duration: 15,
                    ease: "easeInOut",
                    repeat: Infinity
                }}
                className="absolute top-0 bottom-0 w-[200vw] -left-[50vw] bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none mix-blend-overlay"
            />

            {/* 3. Central Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] bg-gradient-to-tr from-brand/10 to-cyan-400/5 rounded-full blur-[140px]" />

            {/* --- CORE LOADER CONTENT --- */}

            <div className="relative flex flex-col items-center z-10 w-full max-w-sm px-6 mt-[-5vh]">

                {/* 1. The Logo (Center Stage, Beautiful Entrance) */}
                <motion.div
                    initial={{ y: 20, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-14"
                >
                    <div className="bg-white/40 p-6 rounded-3xl backdrop-blur-md shadow-sm border border-white/50 ring-1 ring-slate-900/5">
                        <Logo size="lg" variant="dark" />
                    </div>
                </motion.div>

                {/* 2. Attractive Loading Area */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full flex flex-col items-center"
                >
                    {/* Status Text & Percentage */}
                    <div className="flex justify-between items-end w-64 mb-3">
                        <motion.span
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="text-slate-500 font-semibold tracking-widest text-[11px] uppercase letter-spacing-2"
                        >
                            Cargando Plataforma
                        </motion.span>
                        <span className="text-slate-900 font-bold text-sm tabular-nums">
                            {displayProgress}%
                        </span>
                    </div>

                    {/* Highly polished progress bar (Track) */}
                    <div className="h-[4px] w-64 bg-slate-200/60 rounded-full overflow-hidden relative shadow-inner">
                        {/* Fluid Progress Fill */}
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: `${displayProgress}%` }}
                            transition={{ duration: 0.1, ease: "linear" }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand to-cyan-400 rounded-full"
                        />

                        {/* Shimmer sweep effect running continuously on top of the fill */}
                        <motion.div
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                            style={{ opacity: displayProgress > 10 ? 1 : 0 }}
                        />
                    </div>
                </motion.div>

            </div>
        </motion.div>
    );
};
