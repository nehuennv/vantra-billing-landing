# 🏠 GlobalTech — Home Page Copywriting Guide

> Documento de referencia con **todo el copywriting** de la Home Page, sección por sección. Aplicado al estándar **Premium Fluid SaaS B2B**.

---

## Orden de secciones (flujo de scroll)

```
1. Navbar (fijo)
2. Hero
3. TrustMarquee
4. SolutionsShowcase
5. Metrics
6. BottomCTA
```

> [!IMPORTANT]
> Se eliminan las secciones **About** y **WhyUs**. La autoridad institucional se demuestra con la grilla de servicios, el social proof del marquee y las métricas. Un gerente de IT no lee bloques de misión/visión.

---

## 1. Navbar

| Elemento | Copy | Destino |
|---|---|---|
| Logo | **Global**Tech | `/` |
| Link 1 | Soluciones | `/conectividad` |
| Link 2 | Cloud | `/cloud` |
| Link 3 | Empresa | `#empresa` |
| Link 4 | Contacto | `/contacto` |
| CTA Desktop | Cotizar →  | `/contacto` |
| CTA Mobile | Solicitar Cotización → | `/contacto` |
| Microcopy Mobile | Respuesta en menos de 24 h · Sin compromiso | — |

**Propósito:** Navegación principal con conversión directa. El CTA "Cotizar" es siempre visible en desktop. El menú mobile tiene un CTA prominente con microcopy de confianza.

---

## 2. Hero

**Fondo:** `bg-slate-50` (claro) con canvas interactivo de red detrás.

| Elemento | Copy |
|---|---|
| Badge | ⚡ Infraestructura Enterprise · Más de 26 años |
| Headline (h1) | La Red que mueve a la **Empresa** del futuro |
| Párrafo | Soluciones de conectividad, cloud e infraestructura diseñadas para empresas que no pueden permitirse interrupciones. **Disponibilidad 99.9% garantizada.** |
| CTA primario | Solicitar Cotización → (`/contacto`) |
| CTA secundario | Ver Soluciones (`/conectividad`) |

**Propósito:** Elevator pitch en 3 segundos. El badge valida antigüedad (26 años). El headline posiciona a GlobalTech como infraestructura del futuro. El párrafo refuerza confiabilidad (99.9% SLA). Doble CTA: conversión directa + exploración.

---

## 3. TrustMarquee

**Título superior:**
> Confiado por empresas e instituciones líderes en LATAM, España y U.S.A.

**Empresas en el marquee (filtrado institucional):**
- Embajada de España
- Embajada de Emiratos Árabes
- OCA
- Sidesys Solutions
- Amhys
- Partnership Exclusivo Huawei Cloud

**Propósito:** Social proof inmediato post-hero. Solo nombres de alto peso institucional: embajadas, partners tecnológicos de primer nivel y empresas reconocidas. El scroll infinito da la sensación de "muchos más de los que se muestran". Los fade masks laterales crean un efecto premium.

---

## 4. SolutionsShowcase (Filas Alternadas Z-Pattern)

**Layout:** Filas de ancho completo (100%), cada fila dividida en **50% copy + 50% visual abstracto**. Las filas de índice impar invierten el orden (`md:flex-row-reverse`) para crear el patrón Z visual.

| Elemento | Copy |
|---|---|
| Etiqueta | NUESTRAS SOLUCIONES |
| Headline (h2) | Infraestructura que impulsa tu operación |

### Filas de Servicios

| # | Icono | Etiqueta | Título | Descripción | Bullets | Link |
|---|---|---|---|---|---|---|
| 1 | 📶 Wifi | CONECTIVIDAD | Internet Dedicado Simétrico | Enlace de fibra óptica dedicada con tecnología Active Ethernet, diseñado para operaciones críticas que exigen disponibilidad absoluta y rendimiento constante. | Enlace FTTO Simétrico · SLA 99.9% Garantizado · Soporte proactivo 24/7 | `/conectividad` |
| 2 | ☁️ Cloud | CLOUD | Huawei Cloud — Partnership Estratégico | La primera nube con presencia física en Latinoamérica. Escalabilidad inmediata, precios competitivos y facturación local para empresas argentinas. | Menor latencia de LATAM · Facturación local en ARS · Máquinas Virtuales e IA | `/cloud` |
| 3 | 📞 PhoneCall | COMUNICACIONES | Central Virtual & Call Center | Plataforma VitalPBX con operadora automática, colas inteligentes y analíticas avanzadas. Elimina la dependencia de hardware físico. | Central VitalPBX · Grabación y métricas en tiempo real · Cero hardware físico | `/comunicaciones` |
| 4 | 🖥 Server | INFRAESTRUCTURA | Data Center & Redes | Diseño, despliegue y operación de infraestructura física y virtual para telecomunicaciones empresariales de alta exigencia. | Tendido de fibra óptica · Data Centers virtuales · Obras civiles y CCTV | `/contacto` |

Cada fila tiene:
- **Lado texto:** Etiqueta, título, párrafo, 3 bullets con icono `CheckCircle2` en `text-brand`, y botón "Conocer más" (outline, rounded-full)
- **Lado visual:** Contenedor `aspect-square md:aspect-[4/3]`, fondo `bg-slate-50`, borde `rounded-[2rem]`, icono grande (64px) centrado en círculo blanco con `shadow-2xl shadow-brand/10` y glow de fondo `bg-brand/5`

**Propósito:** Dar espacio completo a cada unidad de negocio para explicar su profundidad técnica. El patrón Z guía la mirada de forma natural, los bullets consolidan la propuesta técnica, y el visual abstracto mantiene la estética premium sin necesidad de fotografías.

---

## 5. Metrics (Números)

**Fondo:** `bg-slate-950` (oscuro) — alto impacto visual.

| Elemento | Copy |
|---|---|
| Etiqueta | POR QUÉ GLOBALTECH |
| Headline (h2) | Números que hablan por sí solos |

### Métricas

| Valor | Label | Descripción |
|---|---|---|
| +1,000 | Clientes Corporativos | Empresas e instituciones que confían en nuestra infraestructura. |
| FTTO | Enlaces de Fibra Dedicada | Fiber to the Office con latencia ultra baja para operaciones de misión crítica. |
| 26 | Años de Experiencia | Know-how tecnológico acumulado desde 1996. |
| 24/7 | Soporte Técnico | Expertos disponibles las 24 hs. para resolver cualquier incidencia. |

> [!CAUTION]
> **ELIMINADO:** La métrica "12 Meses de Garantía" ya que GlobalTech vende servicios continuos (SaaS/ISP), no productos con garantía de retail. Reemplazada por "Enlaces FTTO" que refuerza la propuesta técnica core.

> [!CAUTION]
> **CORREGIDO:** "+2,000 Clientes Satisfechos" → **"+1,000 Clientes Corporativos"** según dicta el documento de arquitectura.

**Propósito:** Prueba cuantitativa de solidez. Los números grandes en `text-brand` sobre fondo oscuro crean impacto visual inmediato. La sección actúa como "cierre racional" antes del CTA final, reforzando capacidades técnicas (FTTO, latencia) y escala operativa (+1,000 clientes, 26 años).

---

## 6. BottomCTA (Llamada a la acción final)

**Fondo:** Tarjeta `bg-slate-900` con `rounded-[3rem]` sobre `bg-slate-50`.

| Elemento | Copy |
|---|---|
| Etiqueta | HABLEMOS |
| Headline (h2) | ¿Listo para escalar tu **infraestructura**? |
| Párrafo | Un especialista de GlobalTech te contactará en menos de 24 horas para diseñar la solución ideal para tu empresa. |
| CTA primario | Hablar con un Experto → (`/contacto`) |
| CTA secundario | 📞 0800-345-9292 (`tel:08003459292`) |

> [!CAUTION]
> **ELIMINADO:** La palabra "Gratis" de todos los CTAs. En infraestructura Enterprise no se usan tácticas de retail. El CTA primario pasa de "Solicitar Cotización Gratis" a **"Hablar con un Experto"**.

**Propósito:** Cierre de conversión con dos vías de contacto inmediato: formulario web y teléfono gratuito. La tarjeta elevada con glows decorativos crea urgencia visual sin ser agresiva. El microcopy "menos de 24 horas" reduce fricción.

---

## Notas de estilo transversales

- **"Empresa" y "infraestructura"** siempre van destacados en `text-brand` (celeste sky #0ea5e9)
- Todas las CTAs primarias usan `bg-brand` con `hover:bg-brand-dark`, `rounded-full`, `shadow-brand/30`
- Los textos de párrafo son `text-slate-500` sobre fondo claro, `text-slate-400` sobre fondo oscuro
- Las etiquetas de sección (`PORTAFOLIO`, `POR QUÉ GLOBALTECH`, etc.) son `text-brand uppercase tracking-widest text-sm font-semibold`
- Cada sección entra con animación Framer Motion `whileInView` para reveal al hacer scroll

---

## Resumen de correcciones aplicadas

| # | Corrección | Estado |
|---|---|---|
| 1 | Eliminación de secciones About y WhyUs (relleno) | ✅ Eliminado |
| 2 | Eliminación tarjeta Software + corrección matemática del Bento Grid (3×2 = 6 celdas) | ✅ Corregido |
| 3 | Eliminación "Gratis" de CTAs, "12 Meses de Garantía" → "Enlaces FTTO", "+2,000" → "+1,000 Clientes Corporativos", "mercadeo" eliminado | ✅ Corregido |
| 4 | Filtrado Trust Marquee a nombres de alto peso institucional | ✅ Filtrado |
