import { Phone, Mail, MapPin, Instagram, Linkedin, Facebook, MessageCircle, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo';

const Footer = () => {
    return (
        // Anclado al fondo, sin márgenes laterales, con el border-radius SÓLO arriba
        <footer className="relative bg-slate-950 text-white rounded-t-[3rem] lg:rounded-t-[4rem] overflow-hidden mt-20">

            {/* Fondo de Ruido sutil para matar el negro plano */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay pointer-events-none" />

            {/* Glow superior sutil */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand/10 blur-[120px] rounded-full pointer-events-none opacity-50" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-8">

                {/* ── 1. Top CTA (Separado con una línea) ── */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 border-b border-slate-800/60">
                    <div className="max-w-2xl">
                        <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 tracking-tight">
                            ¿Listo para escalar tu infraestructura?
                        </h3>
                        <p className="text-slate-400 text-lg">
                            Hablemos hoy. Nuestro equipo de ingenieros te contactará en menos de 24 horas.
                        </p>
                    </div>
                    <a
                        href="/contacto"
                        className="group flex items-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand-light transition-all duration-300 shadow-lg shadow-brand/20 hover:-translate-y-0.5 shrink-0"
                    >
                        Solicitar Cotización
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* ── 2. Grilla Principal (Matemáticamente distribuida) ── */}
                {/* En tablet (md) se divide prolijo, en desktop (lg) es 4-2-2-4 */}
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-y-16 gap-x-8 py-16">

                    {/* Columna 1: Brand (Span 6 en tablet, 4 en desktop) */}
                    <div className="md:col-span-6 lg:col-span-4 flex flex-col lg:pr-8">
                        <Logo size="md" variant="light" className="mb-6" />
                        <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
                            Proveemos conectividad, nube y telecomunicaciones de grado Enterprise para empresas líderes en Latinoamérica, España y EE.UU. desde 1996.
                        </p>

                        {/* Redes Sociales */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                                { icon: MessageCircle, href: "https://wa.me/5491100000000", label: "WhatsApp" },
                                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                                { icon: Facebook, href: "https://facebook.com", label: "Facebook" }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-brand hover:border-brand transition-all duration-300"
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Columna 2: Servicios (Span 3 en tablet, 2 en desktop) */}
                    <div className="md:col-span-3 lg:col-span-2">
                        <h4 className="font-display font-semibold text-white mb-6 text-sm uppercase tracking-widest">
                            Soluciones
                        </h4>
                        <ul className="flex flex-col gap-4">
                            {[
                                { label: 'Internet Dedicado', href: '/conectividad' },
                                { label: 'Huawei Cloud', href: '/cloud' },
                                { label: 'Central Virtual', href: '/comunicaciones' },
                                { label: 'Data Center', href: '/contacto' },
                            ].map((l) => (
                                <li key={l.label}>
                                    <a href={l.href} className="text-slate-400 text-sm hover:text-brand transition-colors duration-200">
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Columna 3: Empresa (Span 3 en tablet, 2 en desktop) */}
                    <div className="md:col-span-3 lg:col-span-2">
                        <h4 className="font-display font-semibold text-white mb-6 text-sm uppercase tracking-widest">
                            Empresa
                        </h4>
                        <ul className="flex flex-col gap-4">
                            {[
                                { label: 'Por qué elegirnos', href: '#diferencial' },
                                { label: 'Casos de Éxito', href: '#' },
                                { label: 'Soporte 24/7', href: '/contacto' },
                                { label: 'Trabajá con nosotros', href: '#' },
                            ].map((l) => (
                                <li key={l.label}>
                                    <a href={l.href} className="text-slate-400 text-sm hover:text-brand transition-colors duration-200">
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Columna 4: Contacto (Span 6 en tablet, 4 en desktop) */}
                    <div className="md:col-span-6 lg:col-span-4 lg:pl-8">
                        <h4 className="font-display font-semibold text-white mb-6 text-sm uppercase tracking-widest">
                            Contacto
                        </h4>
                        <ul className="flex flex-col gap-5">
                            {/* Teléfonos unificados */}
                            <li className="flex items-start gap-3 text-sm text-slate-400">
                                <Phone size={18} className="text-brand shrink-0 mt-0.5" />
                                <div className="flex flex-col gap-2.5 w-full">
                                    <a href="tel:08003459292" className="hover:text-white transition-colors flex items-center justify-between">
                                        <span>🇦🇷 Argentina</span>
                                        <span className="font-mono text-xs">0800-345-9292</span>
                                    </a>
                                    <a href="tel:+13057042336" className="hover:text-white transition-colors flex items-center justify-between">
                                        <span>🇺🇸 Estados Unidos</span>
                                        <span className="font-mono text-xs">+1 (305) 704 2336</span>
                                    </a>
                                    <a href="tel:+525536877145" className="hover:text-white transition-colors flex items-center justify-between">
                                        <span>🇲🇽 México</span>
                                        <span className="font-mono text-xs">(52) 55 3687 7145</span>
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-400 mt-2">
                                <Mail size={18} className="text-brand shrink-0" />
                                <a href="mailto:info@globaltech.ar" className="hover:text-white transition-colors">
                                    info@globaltech.ar
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-400 mt-2">
                                <MapPin size={18} className="text-brand shrink-0 mt-0.5" />
                                <span className="leading-relaxed">
                                    San Martín 663 PB Of. 5,<br />CABA, Buenos Aires.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* ── 3. Bottom Bar ── */}
                <div className="pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} GlobalTech. Todos los derechos reservados.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-white transition-colors">SLA Legal</a>
                        <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;