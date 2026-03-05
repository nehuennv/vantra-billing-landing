import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // Estados para hover en desktop
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    // Estado de acordeón para mobile
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

    const LINKS = [
        { label: 'Inicio', href: '/' },
        { label: 'Nosotros', href: '/nosotros' },
        {
            label: 'Servicios',
            isDropdown: true,
            items: [
                { label: 'Call Center', href: '/call-center', desc: 'Soluciones avanzadas para atención' },
                { label: 'Central Virtual', href: '/central-virtual', desc: 'Comunicaciones unificadas en la nube' },
                { label: 'Infraestructura', href: '/infraestructura', desc: 'Obras civiles y telecomunicaciones corporativas' },
                { label: 'Internet', href: '/conectividad', desc: 'Conectividad dedicada y simétrica' },
                { label: 'IzziChat', href: '/izzichat', desc: 'Omnicanalidad e IA en un solo lugar' }
            ]
        },
        { label: 'Contacto', href: '/contacto' },
    ];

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
            setMobileServicesOpen(false); // Resetear acordeón al abrir menú
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        <div className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4 sm:px-6 pointer-events-none">

            {/* ── Desktop + Mobile Dock ─────────────────────────────────────── */}
            <motion.header
                animate={{
                    maxWidth: scrolled ? '900px' : '1280px',
                    backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0)',
                    borderColor: scrolled ? 'rgba(226, 232, 240, 0.6)' : 'rgba(226, 232, 240, 0)',
                    boxShadow: scrolled ? '0 10px 40px -10px rgba(0,0,0,0.08)' : '0 0px 0px 0px rgba(0,0,0,0)',
                    paddingTop: scrolled ? '0.75rem' : '1rem',
                    paddingBottom: scrolled ? '0.75rem' : '1rem',
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative w-full border rounded-full px-4 sm:px-6 pointer-events-auto flex items-center justify-between"
            >
                {/* ── Logo ──────────────────────────────────────────────────── */}
                <Logo size="sm" variant="dark" className="shrink-0 relative z-20" />

                {/* ── Desktop Nav Links ─────────────────────────────────────── */}
                <nav className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 bg-white/50 backdrop-blur-md border border-slate-200/60 rounded-full p-1 shadow-sm">
                    <ul className="flex items-center relative z-20">
                        {LINKS.map((link, i) => (
                            <li
                                key={link.label}
                                className="relative"
                                onMouseEnter={() => {
                                    setHoveredIndex(i);
                                    if (link.isDropdown) setIsServicesOpen(true);
                                }}
                                onMouseLeave={() => {
                                    setHoveredIndex(null);
                                    if (link.isDropdown) setIsServicesOpen(false);
                                }}
                            >
                                {/* Burbuja flotante animada del Dock */}
                                {hoveredIndex === i && (
                                    <motion.div
                                        layoutId="nav-hover-pill"
                                        className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-200/80"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}

                                {link.isDropdown ? (
                                    <div className={`relative z-10 flex items-center gap-1.5 px-5 py-2 text-sm font-semibold cursor-pointer transition-colors duration-200 ${hoveredIndex === i ? 'text-brand' : 'text-slate-600'}`}>
                                        {link.label}
                                        <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                                    </div>
                                ) : (
                                    <Link
                                        to={link.href || '#'}
                                        className={`relative z-10 block px-5 py-2 text-sm font-semibold transition-colors duration-200 ${hoveredIndex === i ? 'text-brand' : 'text-slate-600'}`}
                                    >
                                        {link.label}
                                    </Link>
                                )}

                                {/* Dropdown Menu Desktop - AHORA CON GLASSMORPHISM CORRECTO */}
                                {link.isDropdown && (
                                    <AnimatePresence>
                                        {isServicesOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.2, ease: "easeOut" }}
                                                className="absolute top-full left-1/2 -translate-x-1/2 pt-6"
                                            >
                                                {/* Le bajé la opacidad a bg-white/60 y le puse border fino para resaltar el acrílico */}
                                                <div className="w-[600px] bg-white/60 backdrop-blur-2xl rounded-3xl border border-slate-200/60 shadow-xl p-3 overflow-hidden">
                                                    <div className="grid grid-cols-2 gap-2 relative z-10">
                                                        {link.items?.map((item, idx) => (
                                                            <Link
                                                                key={idx}
                                                                to={item.href}
                                                                className="flex flex-col justify-center p-4 rounded-2xl hover:bg-white/80 border border-transparent hover:border-slate-100 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300 group"
                                                            >
                                                                <div className="flex items-center justify-between mb-1.5">
                                                                    <div className="text-sm font-bold text-slate-800 group-hover:text-brand transition-colors">
                                                                        {item.label}
                                                                    </div>
                                                                    <ArrowRight size={14} className="text-brand opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                                                </div>
                                                                <div className="text-xs font-medium text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">
                                                                    {item.desc}
                                                                </div>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* ── Desktop CTA ───────────────────────────────────────────── */}
                <div className="hidden md:flex items-center relative z-20">
                    <Link
                        to="/contacto"
                        className="group flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/20 hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Agendar Asesoría
                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300 text-slate-400 group-hover:text-white" />
                    </Link>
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
                            // Aca cambié bg-white/95 a bg-white/70 + backdrop-blur-2xl
                            className="absolute top-full left-0 right-0 mt-4 mx-2 p-6 bg-white/70 backdrop-blur-2xl border border-white/60 shadow-2xl rounded-[2rem] overflow-hidden md:hidden z-40 origin-top flex flex-col max-h-[80vh]"
                        >
                            <div className="overflow-y-auto flex-1 no-scrollbar">
                                <ul className="flex flex-col gap-2 mb-6">
                                    {LINKS.map((link, i) => (
                                        <motion.li
                                            key={link.label}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 + i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            {link.isDropdown ? (
                                                // El sub-menu (Acordeón) también recibe su propio efecto Glass en lugar de ser plano
                                                <div className="flex flex-col bg-white/40 backdrop-blur-md border border-white/60 shadow-sm rounded-2xl overflow-hidden">
                                                    <button
                                                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                                        className="flex items-center justify-between px-4 py-4 text-lg font-display font-bold text-slate-800 hover:text-brand transition-colors w-full"
                                                    >
                                                        {link.label}
                                                        <ChevronDown size={18} className={`text-slate-400 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                                                    </button>

                                                    <AnimatePresence>
                                                        {mobileServicesOpen && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                className="overflow-hidden border-t border-slate-200/40"
                                                            >
                                                                <div className="p-2 flex flex-col gap-1">
                                                                    {link.items?.map((item, idx) => (
                                                                        <Link
                                                                            key={idx}
                                                                            to={item.href}
                                                                            onClick={() => setMenuOpen(false)}
                                                                            className="px-4 py-3 rounded-xl hover:bg-white/60 flex flex-col gap-0.5 transition-colors"
                                                                        >
                                                                            <span className="text-base font-bold text-brand">{item.label}</span>
                                                                            <span className="text-xs font-medium text-slate-500">{item.desc}</span>
                                                                        </Link>
                                                                    ))}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            ) : (
                                                <Link
                                                    to={link.href || '#'}
                                                    onClick={() => setMenuOpen(false)}
                                                    className="flex items-center justify-between px-4 py-4 rounded-2xl text-lg font-display font-bold text-slate-800 hover:bg-white/50 hover:text-brand transition-colors group"
                                                >
                                                    {link.label}
                                                    <ArrowRight size={18} className="text-slate-300 group-hover:text-brand group-hover:translate-x-1 transition-all" />
                                                </Link>
                                            )}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="pt-6 border-t border-slate-200/60 mt-auto shrink-0"
                            >
                                <Link
                                    to="/contacto"
                                    onClick={() => setMenuOpen(false)}
                                    className="w-full flex items-center justify-center gap-2 bg-brand text-white font-semibold py-4 rounded-2xl text-base shadow-lg shadow-brand/25 hover:bg-brand-dark transition-colors"
                                >
                                    Agendar Asesoría
                                    <ArrowRight size={18} />
                                </Link>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </motion.header>
        </div>
    );
};

export default Navbar;