# Design Specification (UX/UI Roadmap)
**Proyecto:** Landing Page Accelerate
**Objetivo:** Establecer las reglas visuales y técnicas inquebrantables antes de empezar a programar (HTML/CSS/JS).

---

## 1. Sistema de Colores (La Regla Cebra)

Para la paleta, usaremos colores sobrios B2B (estilo Marcus Marques) con el contraste alterno (estilo V4).

*   **Bloques Oscuros (Black Sections):**
    *   Fondo Principal: `#0a0a0a` (Negro muy profundo, casi puro).
    *   Fondo de Tarjetas/Elementos sobre Negro: `#141414` (Gris antracita).
    *   Texto Principal (H1/H2): `#ffffff` (Blanco puro).
    *   Texto Secundario (Párrafos): `#a3a3a3` (Gris claro para legibilidad).
    *   Bordes Sutiles: `#262626` (Gris medio-oscuro).

*   **Bloques Claros (White Sections):**
    *   Fondo Principal: `#ffffff` (Blanco puro para el "descanso visual").
    *   Fondo de Tarjetas/Elementos sobre Blanco: `#f5f5f5` (Gris muy tenue).
    *   Texto Principal (H1/H2): `#0a0a0a` (Negro profundo).
    *   Texto Secundario (Párrafos): `#525252` (Gris oscuro).
    *   Bordes Sutiles: `#e5e5e5` (Gris muy claro).

*   **Acentos y Llamados a la Acción (CTAs):**
    *   **Naranja Vibrante (Primario):** `#ff5a1f` (El protagonista visual, usado en todos los botones y detalles clave).
    *   Naranja Hover: `#e04b16` (Ligeramente más oscuro para interacción).
    *   Acento Terciario (Éxito/Verificación): `#10b981` (Verde esmeralda para checkmarks sutiles).

---

## 2. Sistema Tipográfico

Buscamos una lectura impecable, profesional y moderna. Las fuentes sin serifa geométricas son la elección.

*   **Fuente Principal (Headings y Body):** `Inter` o `Geist` (Google Fonts). Si no está disponible, `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
*   **Jerarquía de Tamaños (Base 16px = 1rem):**
    *   Sobretítulo (Naranja): `0.875rem` (14px), Uppercase, Letter-spacing `0.1em`, Font-weight `600`.
    *   Título H1 (Hero): `3rem` (48px) a `4.5rem` (72px) en Desktop. Font-weight `800`. Line-height `1.1`.
    *   Título H2 (Secciones): `2.25rem` (36px) a `3rem` (48px) en Desktop. Font-weight `700`. Line-height `1.2`.
    *   Título H3 (Tarjetas): `1.25rem` (20px) a `1.5rem` (24px). Font-weight `600`.
    *   Párrafos (Body): `1rem` (16px) a `1.125rem` (18px). Font-weight `400`. Line-height `1.6`.

---

## 3. Composición y Whitespace (Layout)

La respiración del diseño es lo que lo hará ver Premium (High Ticket).

*   **Espaciado de Secciones (Padding Y):** Obligatorio `6rem` (96px) a `8rem` (128px) arriba y abajo de cada bloque principal (Secciones Cebra).
*   **Contenedor Principal (Max-width):** `1200px` o `1280px` centrado por sección para alinear el contenido de forma cómoda.
*   **Espaciado Interno en Tarjetas:** `2rem` (32px) de padding interno.
*   **Radio de Borde (Border Radius):** 
    *   Estructuras corporativas, pero modernas: `0.75rem` (12px) a `1rem` (16px) en tarjetas.
    *   Botones: `0.5rem` (8px) para un look tech/sólido, no excesivamente redondeado.

---

## 4. Estilo de Componentes Clave

1.  **Botones (CTAs):**
    *   Fondo: `#ff5a1f`.
    *   Texto: Blanco puro, `font-weight: 600`.
    *   Padding: `1rem` vertical, `2rem` horizontal.
    *   *Hover State:* Escala sutil (`transform: scale(1.02)`), color de fondo viaja a `#e04b16`, sombra exterior (`box-shadow: 0 10px 15px -3px rgba(255, 90, 31, 0.3)`).

2.  **Tarjetas (Cards/Espejo/Prueba Social):**
    *   Fondo según la sección (Gris antracita `#141414` en dark, Gris tenue `#f5f5f5` en light).
    *   Borde muy sutil de 1px.
    *   *Hover State (en secciones oscuras):* El borde se ilumina sutilmente con el color de acento (`border-color: rgba(255, 90, 31, 0.5)`).

3.  **Glassmorphism (Uso limitado):**
    *   Si se utilizan menús flotantes sutiles o etiquetas sobre imágenes de fondo, usar `backdrop-filter: blur(12px)` con un fondo blanco/negro al `10%` o `20%` de opacidad.

---

## 5. Directrices de Motion y Animación (Estilo Media.Monks)

Las animaciones deben gritar "Alta tecnología", no "PowerPoint".
**REGLA DE ORO:** Todas las duraciones serán ágiles. Nada debe retrasar la lectura.

*   **Timings Estándar:**
    *   Micro-interacciones (Hovers en botones/links): `150ms ease-out` o `200ms ease`.
    *   Entrada de Elementos (Fade-up): `600ms cubic-bezier(0.16, 1, 0.3, 1)` (Desaceleración suave al final).
*   **Efecto Fade-Up:**
    *   Estado inicial: `opacity: 0; transform: translateY(30px)`.
    *   Estado visible: `opacity: 1; transform: translateY(0)`.
*   **Entrada en Cascada (Staggered Cards):**
    *   Cuando aparecen 3 o 4 tarjetas (Bloque 2 y 4), la tarjeta 1 entra sin retraso, la tarjeta 2 con `100ms` de retraso, la tarjeta 3 con `200ms`, etc.
*   **Fondo Dinámico (Bloques 1, 3, 5):**
    *   Uso de CSS keyframes o un pseudo-elemento muy suave de textura/ruido (noise) moviéndose lentamente en el fondo, con opacidad no mayor al `5% - 10%`, o un degradado radial larguísimo rotando (`20s+`).

---

Con esto, nuestra receta arquitectónica está completa. Procederemos a programar guiados exclusivamente por este documento.
