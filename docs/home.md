# 🏠 GlobalTech — Home Page Copywriting Guide

> Documento de referencia con **todo el copywriting** de la Home Page, sección por sección. Aplicado al estándar **Premium Fluid SaaS B2B**.

---

## Orden de secciones (flujo de scroll)

```
1. Navbar (fijo)
2. Hero
3. TrustMarquee
4. ServicesBento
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

## 4. ServicesBento (Grilla de Servicios)

**Layout:** Bento Grid de **3 columnas × 2 filas** (6 celdas totales).

| Elemento | Copy |
|---|---|
| Etiqueta | PORTAFOLIO |
| Headline (h2) | Nuestras Soluciones Enterprise |

### Tarjetas

| # | Icono | Etiqueta | Título | Descripción | Link | Span |
|---|---|---|---|---|---|---|
| 1 | 📶 Wifi | CONECTIVIDAD | Internet Dedicado Simétrico | Enlace FTTO con SLA 99.9%, ancho de banda garantizado y soporte técnico 24/7. Ideal para operaciones críticas que no toleran interrupciones. | `/conectividad` | **2 cols** |
| 2 | ☁️ Cloud | CLOUD | Huawei Cloud — primera nube con presencia en LATAM | Menor latencia garantizada, facturación local en ARS, VMs, contenedores e Inteligencia Artificial. Precios más competitivos de Argentina. | `/cloud` | **1 col** (dark) |
| 3 | 📞 PhoneCall | COMUNICACIONES | Central Virtual & Call Center | Plataforma VitalPBX con IVR, colas de llamadas, grabación exportable y paneles de métricas en tiempo real. Sin equipos físicos. | `/comunicaciones` | **1 col** |
| 4 | 🖥 Server | INFRAESTRUCTURA | Data Center & Redes | Centros de datos virtuales, despliegue de redes físicas y obras civiles para telecomunicaciones empresariales. | `/contacto` | **2 cols** |

> [!NOTE]
> **Validación matemática del grid:**
> - Fila 1: Conectividad (2 cols) + Cloud (1 col) = **3 cols** ✅
> - Fila 2: Comunicaciones (1 col) + Infraestructura (2 cols) = **3 cols** ✅
> - Total: **4 tarjetas = 6 celdas** ✅

Todas las tarjetas tienen un link **"Conocer más →"** al pie.

> [!CAUTION]
> **ELIMINADO:** La tarjeta de "Software" ha sido removida. GlobalTech es un ISP y proveedor de Infraestructura/Cloud, **NO** una software factory. No inventar servicios que la empresa no ofrece.

**Propósito:** Vitrina de servicios de un vistazo. La grilla Bento prioriza visualmente Conectividad (2 cols arriba) e Infraestructura (2 cols abajo), con Cloud destacado en modo dark. El CTA en cada tarjeta permite profundizar sin salir del flujo mental.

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
