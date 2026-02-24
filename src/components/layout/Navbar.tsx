import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
    { label: 'Soluciones', href: '/conectividad' },
    { label: 'Cloud', href: '/cloud' },
    { label: 'Empresa', href: '#empresa' },
    { label: 'Contacto', href: '/contacto' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // ── Scroll detection ──────────────────────────────────────────────────────
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // ── Lock body scroll when mobile menu is open ─────────────────────────────
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        <>
            {/* ── Desktop + Mobile bar ──────────────────────────────────────────── */}
            <header
                className={[
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    scrolled
                        ? 'py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200/70 shadow-sm shadow-slate-200/50'
                        : 'py-5 bg-transparent',
                ].join(' ')}
            >
                <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">

                    {/* ── Logo ──────────────────────────────────────────────────────── */}
                    <a href="/" className="flex items-center gap-2.5 group shrink-0">
                        <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand text-white shadow-md shadow-brand/40 group-hover:scale-105 transition-transform duration-200">
                            <Zap size={16} strokeWidth={2.5} />
                        </span>
                        <span className="font-display font-bold text-lg text-slate-900 tracking-tight">
                            Global<span className="text-brand">Tech</span>
                        </span>
                    </a>

                    {/* ── Desktop nav links ─────────────────────────────────────────── */}
                    <ul className="hidden md:flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="relative px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors duration-150 group"
                                >
                                    {link.label}
                                    {/* Underline accent */}
                                    <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand rounded-full group-hover:w-4 transition-all duration-200" />
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* ── Desktop CTA ───────────────────────────────────────────────── */}
                    <a
                        href="/contacto"
                        className="hidden md:inline-flex items-center gap-2 bg-brand text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-brand/25 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30 transition-all duration-200 shrink-0"
                    >
                        Cotizar
                        <ArrowRight size={15} />
                    </a>

                    {/* ── Mobile burger ─────────────────────────────────────────────── */}
                    <button
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors duration-150"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </nav>
            </header>

            {/* ── Mobile full-screen menu ────────────────────────────────────────── */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="fixed inset-0 z-40 bg-white/97 backdrop-blur-xl flex flex-col pt-24 px-6 pb-10 md:hidden"
                    >
                        {/* Links */}
                        <ul className="flex flex-col gap-1 flex-1">
                            {NAV_LINKS.map((link, i) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 + i * 0.06, duration: 0.25, ease: 'easeOut' }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center justify-between w-full px-4 py-4 rounded-2xl text-xl font-display font-semibold text-slate-800 hover:bg-brand/8 hover:text-brand transition-colors duration-150 group"
                                    >
                                        {link.label}
                                        <ArrowRight
                                            size={18}
                                            className="text-slate-300 group-hover:text-brand group-hover:translate-x-1 transition-all duration-150"
                                        />
                                    </a>
                                </motion.li>
                            ))}
                        </ul>

                        {/* Bottom CTA block */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.3 }}
                            className="border-t border-slate-100 pt-6 flex flex-col gap-3"
                        >
                            <a
                                href="/contacto"
                                onClick={() => setMenuOpen(false)}
                                className="w-full flex items-center justify-center gap-2 bg-brand text-white font-semibold py-4 rounded-2xl text-base shadow-lg shadow-brand/25 hover:bg-brand-dark transition-colors duration-200"
                            >
                                Solicitar Cotización
                                <ArrowRight size={18} />
                            </a>
                            <p className="text-center text-xs text-slate-400">
                                Respuesta en menos de 24 h · Sin compromiso
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
