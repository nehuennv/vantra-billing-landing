import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface BadgeProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    showPulse?: boolean;
}

const variants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut', delay },
    }),
};

export const Badge = ({ children, className = '', delay = 0, showPulse = true }: BadgeProps) => {
    return (
        <motion.div
            custom={delay}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
            className={`relative inline-flex items-center gap-2 rounded-full bg-white text-brand px-5 py-1.5 text-sm font-semibold ring-1 ring-brand/25 shadow-sm ${className}`}
        >
            {showPulse && <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />}
            {children}
        </motion.div>
    );
};
