import { motion } from 'framer-motion';
import { MapPin, Globe, Server } from 'lucide-react';

const GlobalPresence = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

                {/* Cabecera ASIMÉTRICA */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-20">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1] mb-6"
                        >
                            Estamos donde tu <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                operación lo exige.
                            </span>
                        </motion.h2>
                    </div>
                    <div className="lg:pb-3">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-base md:text-lg lg:text-xl text-slate-600 leading-relaxed font-medium max-w-lg"
                        >
                            Contamos con centros de negocio estratégicos para prestar un servicio rápido, eficaz y con amplia experiencia en despliegues internacionales.
                        </motion.p>
                    </div>
                </div>

                {/* Grid Premium de Ubicaciones */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
                    {/* Tarjeta Principal (Argentina) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="md:col-span-12 lg:col-span-6 group relative bg-slate-900 rounded-[2.5rem] overflow-hidden min-h-[350px]"
                    >
                        {/* Background Map Image */}
                        <div className="absolute inset-0 opacity-40 mix-blend-overlay group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000">
                            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" alt="World Map" className="w-full h-full object-cover grayscale" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                        <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                            <div className="flex justify-between items-start">
                                <div className="w-16 h-12 rounded-lg overflow-hidden border-2 border-white/20 shadow-xl">
                                    <img src="https://flagcdn.com/w160/ar.png" alt="Bandera Argentina" className="w-full h-full object-cover" />
                                </div>
                                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
                                    <Server className="w-6 h-6" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">Argentina</h3>
                                <div className="inline-flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                                    <p className="text-lg font-medium text-slate-300">Sede Central</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Tarjetas Secundarias */}
                    <div className="md:col-span-12 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* USA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="group relative bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 flex flex-col justify-between min-h-[350px] overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-50 rounded-bl-full opacity-50 group-hover:scale-110 group-hover:bg-cyan-100 transition-all duration-500" />

                            <div className="relative z-10 flex justify-between items-start">
                                <div className="w-14 h-10 rounded-md overflow-hidden border border-slate-200 shadow-sm">
                                    <img src="https://flagcdn.com/w160/us.png" alt="Bandera USA" className="w-full h-full object-cover" />
                                </div>
                                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-brand">
                                    <Globe className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-display font-bold text-slate-900 mb-1 group-hover:text-brand transition-colors">Miami, U.S.A.</h3>
                                <p className="text-slate-500 font-medium">Hub Internacional</p>
                            </div>
                        </motion.div>

                        {/* Mexico */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="group relative bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 flex flex-col justify-between min-h-[350px] overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full opacity-50 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-500" />

                            <div className="relative z-10 flex justify-between items-start">
                                <div className="w-14 h-10 rounded-md overflow-hidden border border-slate-200 shadow-sm">
                                    <img src="https://flagcdn.com/w160/mx.png" alt="Bandera Mexico" className="w-full h-full object-cover" />
                                </div>
                                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-brand">
                                    <MapPin className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-display font-bold text-slate-900 mb-1 group-hover:text-brand transition-colors">México</h3>
                                <p className="text-slate-500 font-medium">Operaciones LATAM</p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Nota al pie destacada */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex justify-center"
                >
                    <div className="inline-flex items-center gap-4 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                        </div>
                        <span className="text-sm sm:text-base font-semibold text-white tracking-wide">
                            Brindamos servicios activos y cobertura en toda Latinoamérica y España.
                        </span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default GlobalPresence;
