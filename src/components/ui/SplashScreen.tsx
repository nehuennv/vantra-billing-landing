import { motion, useMotionValue } from 'framer-motion';
import { useEffect, useState } from 'react';
import Logo from './Logo';

interface SplashScreenProps {
    onComplete: () => void;
    onStartFadeOut?: () => void;
    isReady?: boolean;
}

export const SplashScreen = ({ onComplete, onStartFadeOut, isReady = false }: SplashScreenProps) => {
    const [isHiding, setIsHiding] = useState(false);
    const progress = useMotionValue(0);
    const [displayProgress, setDisplayProgress] = useState(0);
    const [minimumTimeElapsed, setMinimumTimeElapsed] = useState(false);

    useEffect(() => {
        const controls = progress.on("change", (latest) => {
            setDisplayProgress(Math.floor(latest));
        });

        const duration = 2000;
        let p = 0;
        let animationFrame: number;

        const animateProgress = () => {
            const step = 90 / (duration / 16); // animate to 90%
            if (p < 90) {
                p = Math.min(90, p + step);
                progress.set(p);
                animationFrame = requestAnimationFrame(animateProgress);
            }
        };

        const startTimer = setTimeout(() => {
            animationFrame = requestAnimationFrame(animateProgress);
        }, 400);

        const minTimer = setTimeout(() => {
            setMinimumTimeElapsed(true);
        }, 2000); // 2 seconds minimum display time

        return () => {
            controls();
            clearTimeout(startTimer);
            clearTimeout(minTimer);
            cancelAnimationFrame(animationFrame);
        };
    }, [progress]);

    useEffect(() => {
        // When `isReady` and `minimumTimeElapsed` are both true, finish the progress to 100% and hide
        if (isReady && minimumTimeElapsed) {
            let p = progress.get();
            let animationFrame: number;

            const finishProgress = () => {
                const step = 10 / (400 / 16); // animate remaining 10% in 400ms
                if (p < 100) {
                    p = Math.min(100, p + step);
                    progress.set(p);
                    animationFrame = requestAnimationFrame(finishProgress);
                }
            };
            animationFrame = requestAnimationFrame(finishProgress);

            const hideTimer = setTimeout(() => {
                setIsHiding(true);
                if (onStartFadeOut) onStartFadeOut();
            }, 600);

            const completeTimer = setTimeout(() => {
                onComplete();
            }, 1400);

            return () => {
                clearTimeout(hideTimer);
                clearTimeout(completeTimer);
                cancelAnimationFrame(animationFrame);
            };
        }
    }, [isReady, minimumTimeElapsed, progress, onComplete, onStartFadeOut]);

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

            <div className="relative flex flex-col items-center justify-center z-10 w-full max-w-sm px-6 h-full gap-12">

                {/* 1. The Logo (Center Stage, Beautiful Entrance) */}
                <motion.div
                    initial={{ y: 20, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex justify-center w-full"
                >
                    <div className="bg-white/40 p-8 rounded-3xl backdrop-blur-md shadow-sm border border-white/50 ring-1 ring-slate-900/5 flex items-center justify-center mx-auto">
                        <Logo size="lg" variant="dark" className="!mr-1" />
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
