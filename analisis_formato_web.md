# Análisis de Formato Web Vantra / Globaltech

Este documento detalla las estructuras, estilos, tipografías y animaciones aplicadas en los archivos base **IzziChat.tsx**, **CallCenter.tsx**, **Infraestructura.tsx** y **Conectividad.tsx**. Estas interfaces comparten un sistema de diseño B2B muy premium, priorizando legibilidad, performance visual y fluidez ("Fluid Storytelling").

A continuación, la división exhaustiva del formato.

---

## 1. Estructura Global y Background
Toda la página está contenida en una etiqueta `<main>` que abarca el 100% del alto, usando tipografía de variables de Tailwind configuradas desde un tema maestro.
- **Contenedor Principal (`main`):**
  - Clases frecuentes: `relative flex flex-col min-h-screen bg-white text-slate-900 font-sans`
  - Marca de selección especial: `selection:bg-brand/20 selection:text-brand-dark` para aplicar color temático al resaltar texto.
- **Fondo Global:**
  - En lugar de un fondo blanco/gris plano, utilizan un **patrón superpuesto de "dots" (puntos) muy sutil**:
    ```html
    <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-70 pointer-events-none z-0" />
    ```
  - Esto se ve transversalmente en todas las páginas de servicios.

---

## 2. Sección HERO (Presentación Principal)
Siguen un formato alineado a la izquierda para escritorio, dividiendo en 12 columnas: 7 para texto y 5 para un componente visual/imágen de apoyo.
- **Padding:** Usa `pt-32 pb-16 md:pt-48 md:pb-24 px-6`, forzando un respiro masivo arriba para dar una lectura calmada (*whitespace* abundante).
- **Badge Superior:** Siempre comienza con una "pastilla" descriptiva. Ej: `<Badge delay={0} className="mb-6">`. Suele usar texto pequeño, en mayúsculas y muy espaciado (`uppercase tracking-widest text-xs`).
- **Títulos (H1 / Heading Principal):**
  - **Tipografía:** Letra fuente separada, la de "Display". Ej: `font-display font-bold text-slate-900`.
  - **Tamaños:** Escala agresiva para que sea dominante en escritorio (`text-4xl md:text-5xl lg:text-6xl`).
  - **Espaciado y Líneas:** `tracking-tight leading-[1.1]` (kerning muy apretado y poca altura de línea para un peso corporativo/impactante).
  - **Colorido Degradado:** Siempre hay una frase clave enfatizada utilizando un gradiente mágico:
    ```html
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500 drop-shadow-sm">...</span>
    ```
- **Párrafo (Subtítulo):**
  - **Configuración:** Usa fuente `sans`, `text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-2xl`. Suelen acotar el ancho a un "2xl" máximo para que la línea no sea de lectura cansadora.
- **Botón Global (Call to Action principal):**
  - Suele verse como una pastilla oscura: `bg-slate-900 text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.15)]`.
  - En hover: Sombra más pronunciada `hover:shadow-[0_15px...]`, reducción sutil de traslación `-translate-y-1`.
  - Contiene un ícono de flecha (ArrowRight) que también tiene hover (`group-hover:translate-x-1`).

---

## 3. Animaciones y Transiciones (Framer Motion)
El ecosistema completo confía enormemente en las capacidades matemáticas de la librería *Framer Motion*.

- **Entradas desde el Scroll (Viewport Animations):**
  A lo largo de las páginas, los textos y contenedores jamás están estáticos. Suelen tener variaciones de entrada.
  - Ejemplo `Title` Entrada: `initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}`.
  - Cuando se interactúa mediante desplazamiento (Scroll), usan el prop `whileInView={{ opacity:1, y: 0 }}` con el offset regulable: `viewport={{ once: true, amount: 0.2, margin: "100px" }}`. Esto genera un efecto de aparición en bloque ordenado a medida que bajás de la pantalla.
- **Reflejos interactivos del cursor (SpotlightCard):**
  Un patrón repetitivo espectacular en IzziChat y afines, es la tarjeta sensible al mouse.
  Utilizan React Ref y hooks condicionales como `useMotionValue` para seguir la posición `x / y` de tu cursor. Dibuja detrás una "luz" transparente radial (radial-gradient) que te sigue por la superficie del componente, dando sensación de material sintético (Glassmorphism).
- **Parallax Background en el Hero:**
  Haciendo uso de `useScroll()` de Framer Motion, difuminan y desplazan los gradientes ubicados de fondo debajo del Hero.
  ```typescript
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  ```
- **Micro-Animaciones SVG Constantes (`animate-pulse` & Keyframes combinados):**
  En todos los visuales abstractos utilizan puntos titilantes que simulan estado Online, flujo de redes que viajan con `Infinity delay`, y barras de altura cambiante (ej: Call Center `StatsVisual`).

---

## 4. Visuales Abstractas y Z-Pattern ("Ecosistemas")
No usan fotografías de archivo ("Stock") aburridas en el cuerpo base (features). Reemplazan estas partes usando composiciones vectoriales llamadas *Z-Pattern* ("Patrón en Z" – visual y luego texto, siguiente fila texto y luego visual).
- **Glass / Tarjetas Grandes en los visuales:** En `Conectividad` y `Call Center`, se colocan tarjetas enormes redondeadas (`aspect-[4/3]`, `rounded-[2rem]` o `rounded-[3rem]`) con `bg-white/40` o de escala `bg-slate-50/50`. Tienen `blur` y sutiles bordes con sombras (`shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]`).
- **Iconografía Compleja (Lucide-React y Vectores a medida):**
  - Viñetas: Reemplazan los tildes estándar con iconos de tilde o puntos abstractos que escalan al hacer `:hover` sobre sus divs contenedores (`group-hover:scale-150`).
  - Tarjetas Secundarias: `w-14 h-14 rounded-2xl bg-white/50 text-sky-500 ... group-hover:-rotate-5`.
- **Efectos Neón Internos / Glow Mágico:**
  Usan divs decorativos redondos, a los cuales aplican un "desenfoque" monumental para crear luces místicas.
  - Clase habitual: `rounded-full bg-cyan-400/20 blur-[80px] o blur-[100px] absolute inset-0 ...`

---

## 5. Diseño Complejo (Bento Grid o Desafío/Solución)
Páginas como **IzziChat.tsx** (y a veces partes de infraestructura) concentran mucha historia en "Bloques Divididos Combinados" para impactar emocionalmente al usuario (El dolor / La solución).

- **"El Desafío" (Estética de Dolor - Oscura):**
  - Fondo sombrío (`bg-slate-900`) con luces tenues `bg-red-500/10` escondidas en el `blur-[100px]`.
  - Viñetas de puntos negativos usando crucecillas rojas en un recuadro.
  - Títulos con texturas degradadas al rojo/naranja alertivo.
- **"La Solución" (Estética Fresca y Moderna - Clara):**
  - Fondo sumamente claro o verde agua translúcido (`bg-gradient-to-br from-white via-sky-50/30 to-emerald-50/20`).
  - Iluminación azul/verdosa (`bg-brand/6` blur-[100px]).
  - Uso vibrante de texto brillante con el logo / producto iluminado. Este contraste se encuentra encerrado todo bajo un único gran div "bordeado" (el `<SpotlightCard>`) de contornos muy curvos `rounded-[2.5rem]`.

---

## Conclusión Numérica
- **Grulla Base:** Tailwind CSS 12 Columnas en desktop, 1 Columna padding-6 en Mobile (`max-w-7xl px-6 lg:grid-cols-12`).
- **Radio de Esquinas:** Extremo. Tienen favoritismo por bordes masivamente curvos: `rounded-3xl` (24px), `rounded-[2.5rem]` (40px) y `rounded-[3rem]` (48px).
- **Tipografías:** `sans` genérico para legibilidad de cuerpo; y una personalizada configurada en Tailwind como `display` para "H1 / H2 / H3" de enorme peso y *letter-spacing* muy reducido.
- **Líneas divisorias y sombras:** Excesivamente sutiles. Se apoyan en sombreados difusos tipo `0_20px_60px_-15px_rgba(14,165,233,0.15)` en vez de bordes sólidos, o si usan bordes es de un gris transparente al 60% tipo `border border-slate-200/60`. Un formato muy liviano y premium a la vista.
