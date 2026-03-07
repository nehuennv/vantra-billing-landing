import { motion } from 'framer-motion';
import { Wrench, Settings, ShieldCheck, Cpu } from 'lucide-react';
import { SpotlightCard } from '../../ui/MotionSpotlightCard';

const ServiciosEspecializados = () => {
    return (
        <section className="py-24 relative overflow-hidden ">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2, margin: "100px" }}
                    className="text-center mb-16 relative"
                >
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
                        Servicios Técnicos <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">Especializados</span>
                    </h3>
                    <p className="mt-4 text-slate-500 text-base md:text-lg max-w-2xl mx-auto">En Globaltech entendemos que la comunicación es el corazón de tu negocio. Contamos con laboratorio propio y técnicos certificados para resolver fallas en equipos In-Situ.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        {
                            title: 'Reparación de Hardware',
                            description: 'Cambiamos de fuentes de alimentación, placas de internos (analógicos/digitales) y placas de líneas urbanas.',
                            icon: Wrench,
                            colorClass: 'text-amber-500',
                            bgClass: 'bg-amber-100',
                            borderClass: 'border-amber-200',
                            spotlightColor: 'rgba(245, 158, 11, 0.15)'
                        },
                        {
                            title: 'Programación y Configuración',
                            description: 'Ajuste de pre-atendedores (IVR), restricciones de llamadas, desvíos y planes de numeración interna para máxima eficiencia.',
                            icon: Settings,
                            colorClass: 'text-sky-500',
                            bgClass: 'bg-sky-100',
                            borderClass: 'border-sky-200',
                            spotlightColor: 'rgba(14, 165, 233, 0.15)'
                        },
                        {
                            title: 'Mantenimiento Preventivo',
                            description: 'Limpieza de equipos, ordenamiento de racks y testeo de cableado para eliminar ruidos o caídas de línea molestas.',
                            icon: ShieldCheck,
                            colorClass: 'text-emerald-500',
                            bgClass: 'bg-emerald-100',
                            borderClass: 'border-emerald-200',
                            spotlightColor: 'rgba(16, 185, 129, 0.15)'
                        },
                        {
                            title: 'Repuestos Originales',
                            description: 'Contamos con un amplio stock de placas, módulos y teléfonos específicos para modelos discontinuados y modernos.',
                            icon: Cpu,
                            colorClass: 'text-indigo-500',
                            bgClass: 'bg-indigo-100',
                            borderClass: 'border-indigo-200',
                            spotlightColor: 'rgba(99, 102, 241, 0.15)'
                        }
                    ].map((feat, idx) => (
                        <SpotlightCard
                            key={idx}
                            spotlightColor={feat.spotlightColor}
                            initial={{ opacity: 0, y: 30, scale: 0.97 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2, margin: "100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                            className="group relative flex flex-col bg-white border border-slate-200/80 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 p-6 sm:p-8 md:p-10"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${feat.bgClass} border ${feat.borderClass} ${feat.colorClass} flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:shadow-lg transition-all duration-500 mb-6`}>
                                <feat.icon size={30} strokeWidth={1.5} />
                            </div>

                            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-brand transition-colors duration-300">
                                {feat.title}
                            </h4>

                            <p className="text-slate-600 leading-relaxed text-[16px] z-10 relative">
                                {feat.description}
                            </p>
                        </SpotlightCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiciosEspecializados;
