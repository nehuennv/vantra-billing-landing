import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Signal, Server, Code } from 'lucide-react';
import { cn } from '../../utils/cn';
import fiberImage from '../../img/servicesImages/data-center.webp';
import cloudImage from '../../img/servicesImages/torre-telecom.webp';
import developmentImage from '../../img/servicesImages/development.webp';

const galleryItems = [
    {
        id: 0,
        title: 'Telecomunicaciones',
        description: 'Conectividad Enterprise con enlaces dedicados y SLA del 99.9%. Tu operación jamás pierde latencia.',
        icon: Signal,
        src: fiberImage,
    },
    {
        id: 1,
        title: 'Infraestructura IT',
        description: 'Despliegue y mantenimiento de redes complejas, Data Centers y Cloud. Alta disponibilidad garantizada.',
        icon: Server,
        src: cloudImage,
    },
    {
        id: 2,
        title: 'Software & Apps',
        description: 'Sistemas a medida e integraciones. Digitalizamos tus procesos críticos con arquitecturas modernas.',
        icon: Code,
        src: developmentImage,
    }
];

const InfrastructureGallery = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="py-24 lg:py-32 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="mb-12 lg:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div className="max-w-2xl">
                        <span className="inline-block py-1.5 px-4 rounded-full bg-slate-50 border border-slate-200 shadow-sm text-xs font-bold uppercase tracking-[0.2em] text-brand mb-6">
                            Nuestra Red
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                            Tecnología tangible, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">resultados inmediatos.</span>
                        </h2>
                    </div>
                    <a href="/contacto" className="hidden md:inline-flex items-center gap-2 text-slate-600 hover:text-brand font-semibold transition-colors duration-300">
                        Ver soluciones <ArrowUpRight size={18} />
                    </a>
                </motion.div>

                {/* ── Galería Interactiva Optimizada (Pure CSS Flex Transitions) ── */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            }
                        }
                    }}
                    className="flex flex-col lg:flex-row gap-3 lg:gap-4 lg:h-[500px]"
                >
                    {galleryItems.map((item, index) => {
                        const isActive = activeIndex === index;
                        const Icon = item.icon;

                        return (
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                                }}
                                key={item.id}
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => setActiveIndex(index)}
                                className={cn(
                                    "relative rounded-[2rem] overflow-hidden cursor-pointer border border-slate-200/60 bg-slate-900 transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                                    isActive
                                        ? "h-[380px] lg:h-auto lg:flex-[3.5] shadow-xl ring-1 ring-black/5"
                                        : "h-[70px] lg:h-auto lg:flex-[1] shadow-sm hover:opacity-90"
                                )}
                            >
                                {/* Imagen de fondo (mutación visual vía CSS puro) */}
                                <div
                                    className={cn(
                                        "absolute inset-0 w-full h-full transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] origin-center",
                                        isActive ? "opacity-100 grayscale-0 brightness-100 scale-100" : "opacity-40 grayscale-[80%] brightness-75 scale-105"
                                    )}
                                >
                                    <img
                                        src={item.src}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Gradiente oscuro para contraste de texto */}
                                <div className={cn(
                                    "absolute inset-0 transition-opacity duration-700",
                                    isActive ? "bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100" : "bg-black/80 opacity-60"
                                )} />

                                {/* Contenido Inteligente */}
                                <div
                                    className={cn(
                                        "absolute inset-0 p-4 lg:p-6 flex flex-col justify-end transition-all duration-[600ms]",
                                        isActive ? "items-start" : "items-center"
                                    )}
                                >
                                    {/* CONTENIDO ACTIVO */}
                                    <div
                                        className={cn(
                                            "transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden w-full",
                                            isActive
                                                ? "bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 rounded-2xl md:max-w-md shadow-2xl opacity-100 translate-y-0"
                                                : "opacity-0 invisible h-0 absolute translate-y-8 pointer-events-none"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white text-brand shadow-sm">
                                                <Icon size={24} strokeWidth={2} />
                                            </div>

                                            <h3 className="font-display font-bold whitespace-nowrap text-xl text-white">
                                                {item.title}
                                            </h3>
                                        </div>

                                        <div className={cn(
                                            "grid transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                                            isActive ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"
                                        )}>
                                            <div className="overflow-hidden">
                                                <p className="text-white/90 text-sm leading-relaxed pr-4">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* CONTENIDO INACTIVO (Rotado en Desktop) */}
                                    <div
                                        className={cn(
                                            "transition-all duration-[600ms] absolute inset-0 flex flex-row lg:flex-col items-center justify-center lg:justify-end lg:pb-10 gap-3 lg:gap-6",
                                            !isActive
                                                ? "opacity-100 visible delay-100 scale-100 translate-y-0"
                                                : "opacity-0 invisible pointer-events-none scale-95 translate-y-4"
                                        )}
                                    >
                                        <h3
                                            className="hidden lg:block font-display font-semibold text-white/90 tracking-[0.25em] uppercase text-sm whitespace-nowrap"
                                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                                        >
                                            {item.title}
                                        </h3>
                                        <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full flex items-center justify-center shrink-0 bg-white/20 backdrop-blur-sm text-white border border-white/30 transition-transform duration-500 hover:scale-110">
                                            <Icon size={20} strokeWidth={2} />
                                        </div>
                                        <h3 className="lg:hidden font-display font-bold text-white tracking-widest uppercase text-sm whitespace-nowrap">
                                            {item.title}
                                        </h3>
                                    </div>

                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
};

export default InfrastructureGallery;