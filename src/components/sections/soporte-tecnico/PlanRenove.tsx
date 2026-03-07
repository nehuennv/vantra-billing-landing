import { TrendingUp, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../ui/Badge';
import { SpotlightCard } from '../../ui/MotionSpotlightCard';

const PlanRenove = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-white">
            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <SpotlightCard
                    spotlightColor="rgba(14,165,233,0.12)"
                    className="w-full border border-slate-200/80 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden bg-gradient-to-br from-white to-sky-50/50"
                >
                    {/* Contenedor Flex Interno: Usamos items-stretch para que ambas columnas midan lo mismo */}
                    <div className="flex flex-col md:flex-row items-stretch w-full h-full">

                        {/* Columna Izquierda: Textos (justify-center para centrado vertical) */}
                        <div className="p-6 sm:p-10 md:p-14 w-full md:w-3/5 flex flex-col justify-center">
                            <div className="self-start mb-6">
                                <Badge delay={0}>Plan Renove Globaltech</Badge>
                            </div>

                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-slate-900 mb-4 leading-tight">
                                No inviertas más en tecnología <span className="text-rose-500">obsoleta.</span>
                            </h3>

                            <p className="text-slate-600 mb-8 text-base md:text-lg font-medium leading-relaxed">
                                Si tu equipo no tiene arreglo o decidís no repararlo, te ofrecemos una <strong className="text-slate-900">bonificación exclusiva</strong> en la migración a nuestra Central Virtual Cloud o a la plataforma IZZIchat.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                                    <span className="text-slate-700 font-medium">
                                        <strong className="text-slate-900">Migración Transparente:</strong> Mantenemos tus números actuales (Portabilidad).
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                                    <span className="text-slate-700 font-medium">
                                        <strong className="text-slate-900">Puesta en marcha inmediata:</strong> Sin obras civiles ni instalaciones.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                                    <span className="text-slate-700 font-medium">
                                        <strong className="text-slate-900">Ahorro Operativo:</strong> Reducción de hasta 50% en abonos telefónicos.
                                    </span>
                                </li>
                            </ul>
                        </div>

                        {/* Columna Derecha: Banner Oscuro (min-h-full asegura que llegue hasta abajo en desktop) */}
                        <div className="w-full md:w-2/5 min-h-[300px] md:min-h-full relative bg-slate-900 flex flex-col items-center justify-center p-10 overflow-hidden shrink-0">
                            {/* Texturas y Glows */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand/20 rounded-full blur-[80px] pointer-events-none" />

                            {/* Contenido del Banner */}
                            <div className="relative z-10 flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/10 shadow-xl">
                                    <TrendingUp size={40} className="text-white drop-shadow-lg" />
                                </div>
                                <h4 className="text-white text-2xl sm:text-3xl font-display font-bold mb-3 tracking-tight">
                                    Bonificación 100%
                                </h4>
                                <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-[250px]">
                                    Alta de servicio bonificada al actualizar desde una central obsoleta.
                                </p>
                            </div>
                        </div>

                    </div>
                </SpotlightCard>
            </div>
        </section>
    );
};

export default PlanRenove;