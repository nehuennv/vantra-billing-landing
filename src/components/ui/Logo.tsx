interface LogoProps {
    size?: 'sm' | 'md' | 'lg';
    variant?: 'light' | 'dark';
    className?: string;
    withText?: boolean;
}

const Logo = ({ size = 'sm', variant = 'dark', className = '', withText = true }: LogoProps) => {
    // Escalas proporcionales
    const markSize = size === 'sm' ? 32 : size === 'md' ? 40 : 48;
    const textSize = size === 'sm' ? 'text-xl' : size === 'md' ? 'text-2xl' : 'text-3xl';

    // Adaptación al fondo
    const wordColor = variant === 'dark' ? 'text-slate-900' : 'text-white';
    const accentColor = variant === 'dark'
        ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500'
        : 'text-cyan-400';

    return (
        <a href="/" className={`inline-flex items-center gap-3 group select-none ${className}`}>

            {/* ── Isotipo Cloud Premium ── */}
            <div
                className="relative flex items-center justify-center shrink-0"
                style={{ width: markSize, height: markSize }}
            >
                {/* Resplandor externo */}
                <div className="absolute inset-0 bg-brand/30 rounded-xl blur-md group-hover:bg-brand/50 group-hover:scale-110 transition-all duration-500" />

                {/* Contenedor Principal (El Cubo de Cristal) */}
                <div className="relative w-full h-full rounded-[28%] bg-gradient-to-br from-brand to-cyan-500 shadow-inner flex items-center justify-center overflow-hidden border border-white/20 group-hover:scale-[1.05] transition-transform duration-300">

                    {/* Reflejos de cristal */}
                    <div className="absolute top-0 inset-x-0 h-[45%] bg-gradient-to-b from-white/40 to-transparent opacity-80" />
                    <div className="absolute bottom-0 inset-x-0 h-[30%] bg-gradient-to-t from-black/10 to-transparent" />

                    {/* Nube Sólida Enterprise */}
                    <svg
                        width="60%"
                        height="60%"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="relative z-10 drop-shadow-md"
                    >
                        {/* Forma de la nube moderna y minimalista */}
                        <path
                            d="M17.5 19H9A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 1 1 0 9Z"
                            fill="white"
                            className="group-hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.6)] transition-all duration-300"
                        />

                        {/* Micro-UI: Nodo Activo (Status Dot) */}
                        {/* Este punto cala la nube visualmente y pulsa, dándole el aspecto "Tech" */}
                        <circle
                            cx="15.5"
                            cy="14.5"
                            r="1.5"
                            className="fill-cyan-500 animate-pulse"
                        />
                    </svg>

                </div>
            </div>

            {/* ── Tipografía ── */}
            {withText && (
                <span className={`font-display font-extrabold tracking-tight ${textSize} ${wordColor}`}>
                    Global<span className={accentColor}>Tech</span>
                </span>
            )}
        </a>
    );
};

export default Logo;