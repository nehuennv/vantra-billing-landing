import logoSrc from '../../img/logo/logoGlobalTech.svg';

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

    // Adaptación inteligente al fondo
    const wordColor = variant === 'dark' ? 'text-slate-900' : 'text-white';
    const accentColor = variant === 'dark'
        ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500'
        : 'text-cyan-400';

    return (
        <a href="/" className={`inline-flex items-center gap-1 group select-none ${className}`}>

            {/* ── Isotipo ── */}
            <div
                className="relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-[1.05]"
                style={{ width: markSize, height: markSize }}
            >
                {/* Resplandor ambiental suave en hover */}
                <div className="absolute inset-0 bg-brand/20 rounded-xl blur-md group-hover:bg-brand/40 group-hover:scale-110 transition-all duration-500 z-0" />

                <img
                    src={logoSrc}
                    alt="GlobalTech Logo"
                    className="relative z-10 w-full h-full object-contain drop-shadow-sm"
                />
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