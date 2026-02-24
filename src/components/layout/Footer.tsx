import { Zap, Phone, Mail, MapPin, Instagram, Linkedin, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* ── Brand ─────────────────────────────────────────────────────── */}
                    <div className="lg:col-span-1">
                        <a href="/" className="inline-flex items-center gap-2.5 group mb-5">
                            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand text-white shadow-md shadow-brand/40 group-hover:scale-105 transition-transform duration-200">
                                <Zap size={16} strokeWidth={2.5} />
                            </span>
                            <span className="font-display font-bold text-lg text-white tracking-tight">
                                Global<span className="text-brand">Tech</span>
                            </span>
                        </a>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Soluciones de conectividad, cloud e infraestructura para empresas
                            líderes en Latinoamérica, España y U.S.A. desde 1996.
                        </p>
                        {/* Social links */}
                        <div className="flex items-center gap-3 mt-6">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 text-slate-400 hover:bg-brand hover:text-white transition-all duration-200"
                            >
                                <Instagram size={16} />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 text-slate-400 hover:bg-brand hover:text-white transition-all duration-200"
                            >
                                <Linkedin size={16} />
                            </a>
                            <a
                                href="https://wa.me/5491100000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 text-slate-400 hover:bg-brand hover:text-white transition-all duration-200"
                            >
                                <MessageCircle size={16} />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 text-slate-400 hover:bg-brand hover:text-white transition-all duration-200"
                            >
                                <Facebook size={16} />
                            </a>
                        </div>
                    </div>

                    {/* ── Servicios ─────────────────────────────────────────────────── */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-widest">
                            Servicios
                        </h4>
                        <ul className="flex flex-col gap-2.5">
                            {[
                                { label: 'Internet Dedicado', href: '/conectividad' },
                                { label: 'Huawei Cloud', href: '/cloud' },
                                { label: 'Central Virtual & Call Center', href: '/comunicaciones' },
                                { label: 'Infraestructura', href: '/contacto' },
                                { label: 'Software & Aplicaciones', href: '/contacto' },
                            ].map((l) => (
                                <li key={l.label}>
                                    <a
                                        href={l.href}
                                        className="text-slate-400 text-sm hover:text-brand transition-colors duration-150"
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── Empresa ───────────────────────────────────────────────────── */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-widest">
                            Empresa
                        </h4>
                        <ul className="flex flex-col gap-2.5">
                            {[
                                { label: 'Sobre Nosotros', href: '#nosotros' },
                                { label: '¿Por qué elegirnos?', href: '#nosotros' },
                                { label: 'Contacto', href: '/contacto' },
                            ].map((l) => (
                                <li key={l.label}>
                                    <a
                                        href={l.href}
                                        className="text-slate-400 text-sm hover:text-brand transition-colors duration-150"
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── Contacto ──────────────────────────────────────────────────── */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-widest">
                            Contacto
                        </h4>
                        <ul className="flex flex-col gap-3">
                            <li className="flex items-start gap-2.5 text-sm text-slate-400">
                                <Phone size={14} className="mt-0.5 shrink-0 text-brand" />
                                <div className="flex flex-col gap-1">
                                    <a href="tel:08003459292" className="hover:text-brand transition-colors duration-150">
                                        🇦🇷 0800-345-9292
                                    </a>
                                    <a href="tel:+13057042336" className="hover:text-brand transition-colors duration-150">
                                        🇺🇸 +1 (305) 704 2336
                                    </a>
                                    <a href="tel:+525536877145" className="hover:text-brand transition-colors duration-150">
                                        🇲🇽 (52) 55 3687 7145
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm text-slate-400">
                                <Mail size={14} className="shrink-0 text-brand" />
                                <a
                                    href="mailto:info@globaltech.ar"
                                    className="hover:text-brand transition-colors duration-150"
                                >
                                    info@globaltech.ar
                                </a>
                            </li>
                            <li className="flex items-start gap-2.5 text-sm text-slate-400">
                                <MapPin size={14} className="mt-0.5 shrink-0 text-brand" />
                                <span>San Martín 663 PB Of. 5,<br />CABA, Buenos Aires, Argentina.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* ── Bottom bar ──────────────────────────────────────────────────── */}
                <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                    <span>© {new Date().getFullYear()} GlobalTech. Todos los derechos reservados.</span>
                    <span>Hecho con ❤️ en Argentina</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
