📘 GLOBALTECH 2.0 - MASTER ARCHITECTURE & CONTEXT DOCUMENT
Target: AI Coding Agent (Antigravity)
Role: Senior Lead Frontend Architect
Project: Reconstrucción total de la Landing Page Corporativa B2B de GlobalTech.

🏢 1. CONTEXTO DE NEGOCIO Y OBJETIVOS
GlobalTech es una empresa argentina de telecomunicaciones e infraestructura IT con operaciones desde 1996. Proveen servicios de misión crítica a más de 1000 empresas corporativas.
El Problema Actual: La web actual (https://globaltech.ar) tiene una arquitectura obsoleta (estilo 2015), rutas rotas, y un diseño que no refleja el alto nivel técnico de sus servicios.
El Objetivo: Construir una web "One-Pager Extendida" ultra-rápida, con estética "Fluid SaaS / Enterprise", orientada a la conversión B2B (Lead Gen) para Gerentes de IT, CTOs y dueños de empresas.

🎨 2. SISTEMA DE DISEÑO (FLUID SAAS B2B)
El diseño debe transmitir extrema limpieza, velocidad, solidez institucional y modernidad tecnológica. ESTÁ PROHIBIDO USAR COMPONENTES PREARMADOS DE LIBRERÍAS COMO DAISYUI O BOOTSTRAP. Todo se construye con Tailwind puro y utilidades.

Paleta de Colores (Estricta):

brand: Celeste GlobalTech / Sky Blue (#0ea5e9). Este es el color core. Se usa para acentos, botones primarios, iconos activos y glows. (Variantes: brand-light: #38bdf8, brand-dark: #0284c7).

accent: Azul profundo (#2563eb) solo para contrastes muy específicos.

backgrounds: bg-slate-50 para vistas limpias/diurnas, y bg-slate-950 para secciones de alto impacto (Hero oscuro, Footer, Métricas).

text: text-slate-900 para títulos, text-slate-600 para párrafos sobre claro. text-white y text-slate-400 para fondos oscuros. Jamás usar #000000 puro.

Tipografía: * font-display y font-sans: Plus Jakarta Sans. Usar tracking apretado (tracking-tight) en títulos enormes (text-5xl a text-7xl) con pesos font-bold o font-extrabold.

Formas y Profundidad:

Bordes muy redondeados: rounded-3xl o rounded-[2rem] para tarjetas y contenedores grandes.

Efectos Glassmorphism: bg-white/70 backdrop-blur-md border border-white/20 para Navbars y headers flotantes.

Sombras: Suaves, grandes y teñidas. Ej: shadow-xl shadow-brand/10.

🛠 3. TECH STACK & ESTRUCTURA
Core: React 18 + Vite + TypeScript (SWC).

Routing: React Router DOM v6.

Estilos: Tailwind CSS. Manejo dinámico de clases con clsx y tailwind-merge (obligatorio usar un helper cn()).

Animaciones: Framer Motion (motion.div, AnimatePresence).

Iconografía: Lucide React.

Estructura de Carpetas (src/):

/components/ui: Componentes base (Button, Badge, Card).

/components/layout: Layout general (Navbar, Footer, AppLayout).

/components/sections: Bloques grandes de página (Hero, BentoGrid, Features, Testimonials).

/pages: Vistas enrutables (Home, Cloud, Conectividad, Contacto).

/hooks y /utils: Lógica compartida.

🧠 4. CONTENIDO EXACTO POR UNIDAD DE NEGOCIO (THE COPY)
Antigravity debe usar esta información real extraída de la empresa para rellenar los componentes, evitando el "Lorem Ipsum".

A. Conectividad / Internet Dedicado
Core: Modalidad FTTO (Fiber to the Office) usando tecnología Active Ethernet.

Servicios: Internet Simétrico, Internet Dedicado, Internet Mitigado.

Red de Datos: Transporte de datos punto a punto y multipunto para altos volúmenes de información.

Soluciones IT: Conexiones multi-cloud, seguridad, WiFi corporativo, licenciamiento Microsoft 365.

B. Huawei Cloud (Partnership Estratégico)
Core: Primera nube con presencia física en LATAM (menor latencia garantizada).

Ventaja: Precios más competitivos de Argentina, facturación local, escalabilidad inmediata.

Servicios: Máquinas Virtuales (VMs) con Bases de Datos, Contenedores, Inteligencia Artificial.

C. Comunicaciones / Central Virtual y Call Center
Tecnología Base: VitalPBX / GlobalSuite.

Ventajas: Elimina la necesidad de equipos físicos, actualizaciones sin costo, ideal para trabajo remoto.

Funciones Central: Operadora automática (IVR), Colas de llamadas, Grupos de anillo, Salas de conferencia, Acceso directo al sistema interno (DISA), BLF, Spy/Whisper (Llamar espía).

Funciones Call Center: Grabación de llamadas (exportable a WAV/MP3), paneles de métricas en tiempo real, reportes CDR (Call Detail Record), monitoreo y coaching de agentes.

D. Infraestructura
Core: Data Centers virtuales, despliegue de redes físicas, obras civiles para telecomunicaciones.

E. Contacto & Presencia
Teléfono Principal: 0800-345-9292

Sedes: CABA, Buenos Aires (San Martín 663 PB Of. 5) | Miami, USA (+1 305 704 2336) | México (+52 55 3687 7145).

Email: info@globaltech.ar

🗺 5. ARQUITECTURA DE RUTAS (SITEMAP)
/ -> Home: Elevator pitch, Marquee de clientes, Grilla Bento con los 4 servicios principales, métricas clave.

/conectividad -> Internet Dedicado & Datos: Enfoque en fibra, FTTO y SLAs.

/cloud -> Huawei Cloud: Enfoque en latencia, IA y VMs.

/comunicaciones -> Central Virtual & Call Center: Enfoque en VitalPBX, IVR y analíticas.

/empresa -> Sobre Nosotros: Trayectoria desde 1996, sedes internacionales, certificaciones.

/contacto -> Lead Generation: Formulario avanzado y listado de sedes.

🛑 6. REGLAS ESTRICTAS DE DESARROLLO PARA EL AGENTE
High DPI Canvas: Cualquier animación en Canvas (como el fondo de nodos de red) debe estar optimizada para pantallas Retina multiplicando el width y height por window.devicePixelRatio.

No Whitespace Breaking: Usa overflow-hidden en contenedores padre (como el Marquee o el Layout principal) para evitar scroll horizontal accidental en mobile.

Componentes "Tontos" (Dumb Components): Toda tarjeta de servicio en la UI debe ser capaz de recibir props (title, description, icon, href) para ser reutilizable.

Hover States Premium: Los botones y tarjetas B2B no "saltan" agresivamente. Usa animaciones suaves: transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20.

Contraste Accesible: Si el fondo es bg-brand (Celeste), el texto adentro debe ser text-white. Si el fondo es bg-slate-950, el texto secundario debe ser text-slate-400.