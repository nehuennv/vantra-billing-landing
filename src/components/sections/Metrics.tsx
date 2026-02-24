import { motion } from 'framer-motion';

const metrics = [
    { value: '+1,000', label: 'Clientes Corporativos', sub: 'Empresas e instituciones que confían en nuestra infraestructura.' },
    { value: 'FTTO', label: 'Enlaces de Fibra Dedicada', sub: 'Fiber to the Office con latencia ultra baja para operaciones de misión crítica.' },
    { value: '26', label: 'Años de Experiencia', sub: 'Know-how tecnológico acumulado desde 1996.' },
    { value: '24/7', label: 'Soporte Técnico', sub: 'Expertos disponibles las 24 hs. para resolver cualquier incidencia.' },
];

const Metrics = () => {
    return (
        <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
            {/* Background glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
                <div className="w-[800px] h-[400px] rounded-full bg-brand/12 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-sm font-semibold uppercase tracking-widest text-brand">
                        Por qué GlobalTech
                    </span>
                    <h2 className="mt-2 text-4xl font-display font-bold text-white">
                        Números que hablan por sí solos
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-0 text-center divide-x divide-slate-800">
                    {metrics.map((m, i) => (
                        <motion.div
                            key={m.label}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.10 }}
                            className="py-10 px-6 flex flex-col items-center first:border-l-0"
                        >
                            <span className="text-6xl font-display font-bold text-brand leading-none tabular-nums">
                                {m.value}
                            </span>
                            <span className="mt-3 text-base font-semibold text-white">{m.label}</span>
                            <p className="mt-2 text-sm text-slate-400 max-w-[160px] leading-relaxed">{m.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Metrics;
