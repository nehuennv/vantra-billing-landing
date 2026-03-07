import { motion } from 'framer-motion';
import { PhoneForwarded, Network, Cpu, Server, ShieldCheck } from 'lucide-react';
import { Badge } from '../../ui/Badge';

const BRANDS = [
    {
        name: 'Panasonic',
        desc: 'Series KX-TES, KX-TDA, KX-TDE, NS500.',
        icon: PhoneForwarded
    },
    {
        name: 'Avaya',
        desc: 'Sistemas IP Office y familias Partner de Avaya.',
        icon: Network
    },
    {
        name: 'Siemens / Unify',
        desc: 'Equipos de línea HiPath y OpenScape completos.',
        icon: Cpu
    },
    {
        name: 'Asterisk',
        desc: 'Servidores, troncales SIP y software de gestión.',
        icon: Server
    },
    {
        name: 'Nexo / Intelbras',
        desc: 'Instalación corporativa y service oficial garantizado.',
        icon: ShieldCheck,
        featured: true // Usamos esto para darle el ancho completo
    }
];

const MarcasSoportadas = () => {
    return (
        <section className="py-24 relative overflow-hidden ">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16">

                    {/* Columna Izquierda: Copywriting */}
                    <motion.div
                        className="w-full lg:w-1/3 text-left lg:sticky lg:top-32"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <Badge delay={0} className="mb-6 bg-white shadow-sm border border-slate-200/60">
                            Compatibilidad Total
                        </Badge>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 leading-[1.15] mb-6">
                            Soportamos las <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-sky-400">tecnologías líderes</span> del mercado.
                        </h3>
                        <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                            Nuestros técnicos están capacitados para reparar, configurar y mantener el ecosistema de equipos de las marcas más reconocidas a nivel global.
                        </p>
                    </motion.div>

                    {/* Columna Derecha: Bento Grid Asimétrico */}
                    <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                        {BRANDS.map((brand, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                                className={`
                                    group flex flex-col bg-white border border-slate-200/60 rounded-3xl p-4 sm:p-6 md:p-8 
                                    hover:border-brand/30 hover:shadow-[0_20px_40px_-15px_rgba(2,132,199,0.15)] 
                                    transition-all duration-300 ease-out relative overflow-hidden
                                    ${brand.featured ? 'sm:col-span-2 sm:flex-row sm:items-center sm:gap-6' : ''}
                                `}
                            >
                                {/* Subtle hover gradient in background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-brand/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className={`
                                    w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 mb-5 relative z-10
                                    bg-slate-50 border border-slate-100 text-slate-400
                                    group-hover:bg-sky-50 group-hover:border-sky-100 group-hover:text-brand transition-colors duration-300
                                    ${brand.featured ? 'sm:mb-0 sm:w-16 sm:h-16' : ''}
                                `}>
                                    <brand.icon size={brand.featured ? 28 : 22} strokeWidth={1.5} />
                                </div>

                                <div className="relative z-10">
                                    <h5 className="text-xl font-bold text-slate-800 group-hover:text-brand transition-colors duration-300 mb-2">
                                        {brand.name}
                                    </h5>
                                    <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                                        {brand.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MarcasSoportadas;