const companies = [
    'Embajada de España',
    'Embajada de Emiratos Árabes',
    'OCA',
    'Sidesys Solutions',
    'Amhys',
    'Partnership Exclusivo Huawei Cloud',
];

// Duplicate for seamless loop
const marqueeItems = [...companies, ...companies];

const TrustMarquee = () => {
    return (
        <section className="py-12 bg-white border-y border-slate-200 overflow-hidden">
            <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
                Confiado por empresas e instituciones líderes en LATAM, España y U.S.A.
            </p>

            <div className="relative overflow-hidden">
                {/* Fade masks */}
                <div className="pointer-events-none absolute left-0 inset-y-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                <div className="pointer-events-none absolute right-0 inset-y-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

                <div className="flex gap-16 w-max animate-marquee">
                    {marqueeItems.map((name, i) => (
                        <span
                            key={i}
                            className="text-slate-300 font-display text-lg font-bold whitespace-nowrap select-none tracking-wide"
                        >
                            {name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustMarquee;
