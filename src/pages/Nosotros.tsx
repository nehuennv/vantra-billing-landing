import HeroNosotros from '../components/sections/nosotros/HeroNosotros';
import GlobalPresence from '../components/sections/nosotros/GlobalPresence';
import ExcellencePillars from '../components/sections/nosotros/ExcellencePillars';
import MissionVision from '../components/sections/nosotros/MissionVision';
import BottomCTA from '../components/sections/BottomCTA';

const Nosotros = () => {
    return (
        <div className="relative min-h-screen bg-white selection:bg-brand/20 selection:text-brand-dark flex flex-col overflow-hidden">
            <main className="flex-grow relative flex flex-col">
                {/* Global Ambient Dot Background */}
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col">
                    <HeroNosotros />
                    <MissionVision />
                    <ExcellencePillars />
                    <GlobalPresence />

                    {/* BottomCTA con Textos Personalizados para Nosotros */}
                    <BottomCTA
                        badgeText="Hablemos"
                        title={
                            <>
                                ¿Listo para potenciar <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    tu infraestructura?
                                </span>
                            </>
                        }
                        description="Dejanos tus datos y un especialista analizará tus requerimientos para ofrecerte la arquitectura exacta que tu empresa necesita."
                        buttonText="Solicitar atención personalizada"
                    />
                </div>
            </main>
        </div>
    );
};

export default Nosotros;
