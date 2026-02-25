import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo';

const NAV_LINKS = [
    { label: 'Soluciones', href: '/conectividad' },
    { label: 'Cloud', href: '/cloud' },
    { label: 'Empresa', href: '#empresa' },
    { label: 'Contacto', href: '/contacto' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // ── Detección de Scroll ──────────────────────────────────────────────────
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // ── Bloqueo de scroll en body para mobile ────────────────────────────────
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        // Wrapper fijo transparente. pointer-events-none deja pasar clicks en los márgenes
        <div className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4 sm:px-6 pointer-events-none">

            {/* ── Desktop + Mobile Dock (La "Pastilla") ─────────────────────── */}
            <motion.header
                animate={{
                    maxWidth: scrolled ? '900px' : '1280px',
                    backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0)',
                    borderColor: scrolled ? 'rgba(226, 232, 240, 0.6)' : 'rgba(226, 232, 240, 0)',
                    boxShadow: scrolled ? '0 10px 40px -10px rgba(0,0,0,0.08)' : '0 0px 0px 0px rgba(0,0,0,0)',
                    paddingTop: scrolled ? '0.75rem' : '1rem',
                    paddingBottom: scrolled ? '0.75rem' : '1rem',
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative w-full border backdrop-blur-xl rounded-full px-4 sm:px-6 pointer-events-auto flex items-center justify-between"
            >
                {/* ── Logo ──────────────────────────────────────────────────── */}
                <Logo size="sm" variant="dark" className="shrink-0 relative z-20" />

                {/* ── Desktop Nav Links (Arc Browser Style Hover) ───────────── */}
                <nav className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 bg-slate-50/50 border border-slate-100 rounded-full p-1 backdrop-blur-md">
                    <ul className="flex items-center">
                        {NAV_LINKS.map((link, i) => (
                            <li
                                key={link.href}
                                className="relative"
                                onMouseEnter={() => setHoveredIndex(i)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                {/* Burbuja flotante animada */}
                                {hoveredIndex === i && (
                                    <motion.div
                                        layoutId="nav-hover-pill"
                                        className="absolute inset-0 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200/50"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <a
                                    href={link.href}
                                    className={`relative z-10 block px-5 py-2 text-sm font-semibold transition-colors duration-200 ${hoveredIndex === i ? 'text-brand' : 'text-slate-600'
                                        }`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* ── Desktop CTA ───────────────────────────────────────────── */}
                <div className="hidden md:flex items-center relative z-20">
                    <a
                        href="/contacto"
                        className="group flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/20 hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Contactar
                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300 text-slate-400 group-hover:text-white" />
                    </a>
                </div>

                {/* ── Mobile Burger ─────────────────────────────────────────── */}
                <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="md:hidden relative z-50 flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                    aria-label="Toggle Menu"
                >
                    <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </motion.div>
                </button>

                {/* ── Mobile Glass Drawer ───────────────────────────────────── */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="absolute top-full left-0 right-0 mt-4 mx-2 p-6 bg-white/95 backdrop-blur-2xl border border-slate-200/60 shadow-2xl rounded-[2rem] overflow-hidden md:hidden z-40 origin-top"
                        >
                            <ul className="flex flex-col gap-2 mb-6">
                                {NAV_LINKS.map((link, i) => (
                                    <motion.li
                                        key={link.href}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 + i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        <a
                                            href={link.href}
                                            onClick={() => setMenuOpen(false)}
                                            className="flex items-center justify-between px-4 py-4 rounded-2xl text-lg font-display font-bold text-slate-800 hover:bg-brand/10 hover:text-brand transition-colors group"
                                        >
                                            {link.label}
                                            <ArrowRight size={18} className="text-slate-300 group-hover:text-brand group-hover:translate-x-1 transition-all" />
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="pt-6 border-t border-slate-100"
                            >
                                <a
                                    href="/contacto"
                                    onClick={() => setMenuOpen(false)}
                                    className="w-full flex items-center justify-center gap-2 bg-brand text-white font-semibold py-4 rounded-2xl text-base shadow-lg shadow-brand/25 hover:bg-brand-dark transition-colors"
                                >
                                    Solicitar Cotización
                                    <ArrowRight size={18} />
                                </a>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </motion.header>
        </div>
    );
};

export default Navbar;