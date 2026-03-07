import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Transition } from 'framer-motion';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';

// Curva de animación "Premium" (Expo Out)
const smoothTransition: Transition = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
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
                { label: 'IzziChat', href: '/izzichat', desc: 'Omnicanalidad e IA en un solo lugar' },
                { label: 'Soporte Técnico', href: '/soporte-tecnico', desc: 'Mantenimiento y reparación de centrales' }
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

    // ── Bloqueo de scroll en body para mobile ──────────────────────
    useEffect(() => {
        if (menuOpen) {
            const scrollY = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.overflow = 'hidden';
            setMobileServicesOpen(false);
        } else {
            const scrollY = document.body.style.top;
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.overflow = '';
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY, 10) * -1);
            }
        }
        return () => {
            document.body.style.position = '';
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    return (
        <div className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4 sm:px-6 pointer-events-none">

            {/* ── Desktop + Mobile Dock ─────────────────────────────────────── */}
            <header
                className={`relative w-full border rounded-full px-4 sm:px-6 pointer-events-auto flex md:grid md:grid-cols-3 items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled
                    // Mantenemos el cristal solo en la barra principal, que rara vez falla. 
                    // Si también te molesta aquí, cambia a 'bg-white/95 shadow-sm'
                    ? 'max-w-[900px] py-3 bg-white/80 backdrop-blur-xl border-slate-200/60 shadow-[0_10px_40px_-10px_rgba(14,165,233,0.12)]'
                    : 'max-w-[1280px] py-4 bg-transparent border-transparent shadow-none'
                    }`}
            >
                {/* COLUMNA 1: Logo */}
                <div className="flex justify-start relative z-20">
                    <Logo size="sm" variant="dark" className="shrink-0" />
                </div>

                {/* COLUMNA 2: Nav Links */}
                <div className="hidden md:flex justify-center relative z-20">
                    <nav className="relative p-1 flex items-center rounded-full">
                        {/* Fondo de los links cuando no hay scroll */}
                        <div
                            className={`absolute inset-0 rounded-full transition-all duration-500 ${scrolled ? 'opacity-0' : 'bg-white/70 backdrop-blur-md border border-slate-200/60 shadow-sm'
                                }`}
                        />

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
                                    {/* Hover Pill Desktop */}
                                    {hoveredIndex === i && (
                                        <motion.div
                                            layoutId="nav-hover-pill"
                                            className="absolute inset-0 z-0 bg-white rounded-full shadow-sm border border-slate-200/80"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={smoothTransition}
                                        />
                                    )}

                                    {link.isDropdown ? (
                                        <div className={`relative z-10 flex items-center gap-1.5 px-5 py-2 text-sm font-semibold cursor-pointer transition-colors duration-300 ease-out ${hoveredIndex === i ? 'text-brand' : 'text-slate-700'}`}>
                                            {link.label}
                                            <ChevronDown size={14} className={`transition-transform duration-300 ease-out ${isServicesOpen ? 'rotate-180' : ''}`} />
                                        </div>
                                    ) : (
                                        <Link
                                            to={link.href || '#'}
                                            className={`relative z-10 block px-5 py-2 text-sm font-semibold transition-colors duration-300 ease-out ${hoveredIndex === i ? 'text-brand' : 'text-slate-700'}`}
                                        >
                                            {link.label}
                                        </Link>
                                    )}

                                    {/* ── DROPDOWN MENU - ELEVACIÓN SÓLIDA (TIPO STRIPE) ── */}
                                    {link.isDropdown && (
                                        <AnimatePresence>
                                            {isServicesOpen && (
                                                <motion.div
                                                    // Ahora podemos usar SCALE orgánico porque no hay Glassmorphism que se rompa
                                                    initial={{ opacity: 0, y: 15, scale: 0.96 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                                                    transition={smoothTransition}
                                                    className="absolute top-full left-1/2 w-[600px] -ml-[300px] pt-6 z-50 origin-top"
                                                >
                                                    {/* Fondo Blanco Puro + Sombra Masiva */}
                                                    <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_30px_60px_-15px_rgba(15,23,42,0.15)] p-3 overflow-hidden">
                                                        <div className="grid grid-cols-2 gap-2 relative z-10">
                                                            {link.items?.map((item, idx) => (
                                                                <Link
                                                                    key={idx}
                                                                    to={item.href}
                                                                    // Fondo gris clarito en hover, muy elegante
                                                                    className="flex flex-col justify-center p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-300 ease-out group"
                                                                >
                                                                    <div className="flex items-center justify-between mb-1.5">
                                                                        <div className="text-sm font-bold text-slate-800 group-hover:text-brand transition-colors duration-300">
                                                                            {item.label}
                                                                        </div>
                                                                        <ArrowRight size={14} className="text-brand opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out" />
                                                                    </div>
                                                                    <div className="text-xs font-medium text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors duration-300">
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
                </div>

                {/* COLUMNA 3: CTA & Burger */}
                <div className="flex justify-end items-center relative z-20">
                    <div className="hidden md:flex">
                        <Link
                            to="/contacto"
                            className="group flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all duration-300 ease-out hover:shadow-[0_10px_20px_-10px_rgba(15,23,42,0.5)] active:scale-95"
                        >
                            Agendar Asesoría
                            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300 ease-out text-slate-400 group-hover:text-white" />
                        </Link>
                    </div>

                    <button
                        onClick={() => setMenuOpen((v) => !v)}
                        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-slate-50 transition-colors duration-300"
                        aria-expanded={menuOpen}
                        aria-label="Toggle Menu"
                    >
                        <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={smoothTransition}>
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </motion.div>
                    </button>
                </div>

                {/* ── Mobile Drawer - ELEVACIÓN SÓLIDA ───────────────────────────────────── */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                            transition={smoothTransition}
                            className="absolute top-full left-0 right-0 mt-4 mx-2 z-40 origin-top"
                            style={{ overscrollBehavior: 'none', touchAction: 'none' }}
                        >
                            {/* Blanco puro, sombra brutal, bordes sutiles */}
                            <div className="p-6 bg-white border border-slate-100 shadow-[0_40px_80px_-20px_rgba(15,23,42,0.2)] rounded-[2rem] flex flex-col max-h-[80vh] overflow-hidden">
                                <div className="overflow-y-auto flex-1 no-scrollbar" style={{ touchAction: 'pan-y', overscrollBehavior: 'contain' }}>
                                    <ul className="flex flex-col gap-2 mb-6">
                                        {LINKS.map((link, i) => (
                                            <motion.li
                                                key={link.label}
                                                initial={{ opacity: 0, x: -15 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ ...smoothTransition, delay: 0.1 + i * 0.05 }}
                                            >
                                                {link.isDropdown ? (
                                                    <div className="flex flex-col bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 ease-out">
                                                        <button
                                                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                                            className="flex items-center justify-between px-4 py-4 text-lg font-display font-bold text-slate-800 hover:text-brand transition-colors duration-300 ease-out w-full"
                                                        >
                                                            {link.label}
                                                            <ChevronDown size={18} className={`text-slate-400 transition-transform duration-300 ease-out ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                                                        </button>

                                                        <AnimatePresence>
                                                            {mobileServicesOpen && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: 'auto', opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                                                    className="overflow-hidden border-t border-slate-200/50"
                                                                >
                                                                    <div className="p-2 flex flex-col gap-1.5">
                                                                        {link.items?.map((item, idx) => (
                                                                            <Link
                                                                                key={idx}
                                                                                to={item.href}
                                                                                onClick={() => setMenuOpen(false)}
                                                                                // Hover con un blanco sólido por encima del gris claro
                                                                                className="px-4 py-4 min-h-[44px] rounded-xl hover:bg-white hover:shadow-sm flex flex-col gap-0.5 transition-all duration-300 ease-out"
                                                                            >
                                                                                <span className="text-base font-bold text-brand transition-colors duration-300">{item.label}</span>
                                                                                <span className="text-xs font-medium text-slate-500 transition-colors duration-300">{item.desc}</span>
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
                                                        className="flex items-center justify-between px-4 py-4 rounded-2xl text-lg font-display font-bold text-slate-800 hover:bg-slate-50 hover:text-brand transition-all duration-300 ease-out group"
                                                    >
                                                        {link.label}
                                                        <ArrowRight size={18} className="text-slate-300 group-hover:text-brand group-hover:translate-x-1 transition-all duration-300 ease-out" />
                                                    </Link>
                                                )}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ ...smoothTransition, delay: 0.3 }}
                                    className="pt-6 border-t border-slate-100 mt-auto shrink-0"
                                >
                                    <Link
                                        to="/contacto"
                                        onClick={() => setMenuOpen(false)}
                                        className="w-full flex items-center justify-center gap-2 bg-brand text-white font-semibold py-4 rounded-2xl text-base shadow-lg shadow-brand/25 hover:bg-brand-dark transition-all duration-300 ease-out active:scale-95"
                                    >
                                        Agendar Asesoría
                                        <ArrowRight size={18} />
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </header>
        </div>
    );
};

export default Navbar;