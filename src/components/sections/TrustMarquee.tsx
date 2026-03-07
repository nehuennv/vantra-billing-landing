import { motion } from 'framer-motion';

import logoCastelli from '../../img/CASTELLi-ciudad-logo.webp';
import logoEmbajadaEspana from '../../img/EMBAJADA-DE-ESPANA-EN-ARGENTINA-.webp';
import logoEmbajadaEmiratos from '../../img/EMBAJADA-DE-Emiratos-arabes-en-argentina.webp';
import logoAmhys from '../../img/amhys-logo.webp';
import logoAsociacion23 from '../../img/asociacion-23-diciembre-logo.webp';
import logoClubdip from '../../img/clubdip.webp';
import logoEdese from '../../img/edese-logo.webp';
import logoOca from '../../img/oca-logo.webp';
import logoSidesys from '../../img/sidesys-solutions-logo.webp';

const logos = [
    { name: 'Embajada de España en Argentina', src: logoEmbajadaEspana },
    { name: 'Embajada de Emiratos Árabes en Argentina', src: logoEmbajadaEmiratos },
    { name: 'OCA', src: logoOca },
    { name: 'Sidesys Solutions', src: logoSidesys },
    { name: 'Amhys', src: logoAmhys },
    { name: 'Castelli Ciudad', src: logoCastelli },
    { name: 'Asociación 23 de Diciembre', src: logoAsociacion23 },
    { name: 'Clubdip', src: logoClubdip },
    { name: 'EDESE', src: logoEdese },
];

// Duplicamos los items para el truco del scroll infinito sin saltos
const marqueeItems = [...logos, ...logos];

const TrustMarquee = () => {
    return (
        <section className="py-12 border-y border-slate-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                    La infraestructura elegida por líderes en LATAM y Europa
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1 }}
                className="relative w-full overflow-hidden"
            >
                {/* === Fade Masks Premium === */}
                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

                {/* === Riel Animado === */}
                {/* Framer Motion mueve esto desde x:0% a x:-50%. Como el contenido está duplicado, el final es idéntico al inicio. */}
                <motion.div
                    className="flex items-center w-max py-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        ease: "linear",
                        duration: 40, // Ajustar velocidad: nro más alto = más lento
                        repeat: Infinity,
                    }}
                >
                    {marqueeItems.map((logo, i) => (
                        <div
                            key={i}
                            // Espaciado horizontal entre logos (mx-8 = 64px total entre cada uno)
                            className="relative mx-8 md:mx-12 flex items-center justify-center"
                        >
                            {/* ESTILOS CLAVE PARA LOOK "SERIO":
                                - h-10 md:h-12: Altura fija, el ancho se ajusta solo. Mantiene todo alineado.
                                - grayscale: Pone todo en blanco y negro.
                                - opacity-50: Los hace sutiles para no robar atención.
                                - hover:...: Al pasar el mouse, recuperan color y opacidad.
                            */}
                            <img
                                src={logo.src}
                                alt={logo.name}
                                className="h-10 md:h-12 w-auto object-contain grayscale opacity-40 contrast-125 mix-blend-multiply hover:grayscale-0 hover:opacity-100 transition-all duration-500 ease-out select-none"
                                draggable={false}
                            />
                        </div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default TrustMarquee;