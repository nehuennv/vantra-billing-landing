import React from 'react';
import {
    Mic,
    Activity,
    MessageSquare,
    MessageSquareShare,
    GitMerge,
    Bot,
    ShieldCheck,
    Ear,
    PhoneOutgoing,
    TimerReset,
    Scaling,
    ActivitySquare,
    Box,
    CheckCircle2,
    BarChart3,
    Zap,
    ArrowRight,
    Tags,
    FileAudio,
    Database,
    FileText,
    Trash2,
    Route,
    Download,
    BarChart2,
    Users,
    PhoneCall,
    UserCheck,
    Headphones,
    Sliders,
    LayoutDashboard,
    Network,
    Monitor,
    Globe,
    Smartphone,
    Settings,
    ClipboardList
} from 'lucide-react';

// 1. Mapeo estricto: Solo importamos y registramos los iconos que USAREMOS.
// Esto evita que Webpack/Vite empaqueten los +1000 iconos de Lucide (Tree-Shaking seguro).
const iconMap = {
    Mic,
    Activity,
    MessageSquare,
    MessageSquareShare,
    GitMerge,
    Bot,
    ShieldCheck,
    Ear,
    PhoneOutgoing,
    TimerReset,
    Scaling,
    ActivitySquare,
    Box,
    CheckCircle2,
    BarChart3,
    Zap,
    ArrowRight,
    Tags,
    FileAudio,
    Database,
    FileText,
    Trash2,
    Route,
    Download,
    BarChart2,
    Users,
    PhoneCall,
    UserCheck,
    Headphones,
    Sliders,
    LayoutDashboard,
    Network,
    Monitor,
    Globe,
    Smartphone,
    Settings,
    ClipboardList
} as const;

export type IconName = keyof typeof iconMap;

interface DynamicIconProps {
    name: string;
    size?: number | string;
    className?: string;
    strokeWidth?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({
    name,
    size = 24,
    className = "",
    strokeWidth = 2
}) => {
    // 2. Comprobación de seguridad en tiempo de ejecución
    const IconComponent = iconMap[name as IconName];

    // 3. Fallback visual si el icono viene mal escrito en el JSON
    if (!IconComponent) {
        console.warn(`[DynamicIcon] El icono '${name}' no está registrado en iconMap.`);
        return <Box size={size} className={className} strokeWidth={strokeWidth} />;
    }

    return <IconComponent size={size} className={className} strokeWidth={strokeWidth} />;
};
