import { motion } from 'framer-motion';
import { Wifi, Cloud, PhoneCall, Server, ArrowUpRight } from 'lucide-react';

interface BentoCardProps {
    icon: React.ReactNode;
    label: string;
    title: string;
    description: string;
    href: string;
    dark?: boolean;
}

const BentoCard = ({ icon, label, title, description, href, dark = false }: BentoCardProps) => (
    <a
        href={href}
        className={[
            'rounded-3xl border p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20 group h-full',
            dark
                ? 'bg-slate-950 border-slate-800 text-white'
                : 'bg-white border-slate-200 text-slate-900',
        ].join(' ')}
    >
        <div>
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-5 ${dark ? 'bg-brand/20 text-brand-light' : 'bg-brand/10 text-brand'}`}>
                {icon}
            </div>
            <span className={`text-xs font-semibold uppercase tracking-widest ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                {label}
            </span>
            <h3 className="mt-2 text-xl font-display font-bold leading-snug">{title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                {description}
            </p>
        </div>
        <div className="mt-6">
            <span
                className={`inline-flex items-center gap-1 text-sm font-semibold ${dark ? 'text-brand-light' : 'text-brand'} group-hover:underline`}
            >
                Conocer más <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
        </div>
    </a>
);

interface CardDef extends BentoCardProps {
    colSpan?: string;
    rowSpan?: string;
}

const cards: CardDef[] = [
    {
        icon: <Wifi size={22} />,
        label: 'Conectividad',
        title: 'Internet Dedicado Simétrico',
        description:
            'Enlace FTTO con SLA 99.9%, ancho de banda garantizado y soporte técnico 24/7. Ideal para operaciones críticas que no toleran interrupciones.',
        href: '/conectividad',
        colSpan: 'md:col-span-2',
    },
    {
        icon: <Cloud size={22} />,
        label: 'Cloud',
        title: 'Huawei Cloud — primera nube con presencia en LATAM',
        description:
            'Menor latencia garantizada, facturación local en ARS, VMs, contenedores e Inteligencia Artificial. Precios más competitivos de Argentina.',
        href: '/cloud',
        dark: true,
    },
    {
        icon: <PhoneCall size={22} />,
        label: 'Comunicaciones',
        title: 'Central Virtual & Call Center',
        description:
            'Plataforma VitalPBX con IVR, colas de llamadas, grabación exportable y paneles de métricas en tiempo real. Sin equipos físicos.',
        href: '/comunicaciones',
    },
    {
        icon: <Server size={22} />,
        label: 'Infraestructura',
        title: 'Data Center & Redes',
        description:
            'Centros de datos virtuales, despliegue de redes físicas y obras civiles para telecomunicaciones empresariales.',
        href: '/contacto',
        colSpan: 'md:col-span-2',
    },
];

const ServicesBento = () => {
    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-sm font-semibold uppercase tracking-widest text-brand">
                        Portafolio
                    </span>
                    <h2 className="mt-2 text-4xl font-display font-bold text-slate-900 max-w-xl">
                        Nuestras Soluciones Enterprise
                    </h2>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 auto-rows-[300px]">
                    {cards.map((card, i) => {
                        const { colSpan, rowSpan, ...cardProps } = card;
                        return (
                            <motion.div
                                key={card.title}
                                className={[colSpan ?? '', rowSpan ?? ''].join(' ').trim()}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                            >
                                <BentoCard {...cardProps} />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesBento;
