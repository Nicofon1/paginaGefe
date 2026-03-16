# 🚀 Plan de Tareas y Desarrollo: Proyecto Accelerate

Este documento esboza el paso a paso exacto que se debe seguir para cumplir con los estándares solicitados por el Director del Proyecto. Se prioriza un desarrollo estructurado, enfocado primero en el análisis y el diseño, antes que en la codificación técnica.

> ⚠️ **REGLA ESTRICTA DE EJECUCIÓN:** 
> Te debes enfocar en cada paso **uno a uno**. Debes hacer la tarea, volver a leer el paso, validar internamente que sí lo hayas hecho bien y cumplido todas sus restricciones, y **SÓLO una vez estés seguro** de haberlo hecho perfecto, puedes pasar al siguiente paso. Está prohibido saltarse validaciones u operar en múltiples fases a la vez.

---

## 📅 Fase 0: Aprobación del Plan de Acción
1. **[X] Redactar el presente documento de tareas (`desarrollo/tareas_paso_a_paso.md`).**
2. **[ ] Solicitar validación al Jefe.** No se avanzará al código hasta que este documento sea aprobado en su totalidad.

---

## 🔍 Fase 1: Análisis Exhaustivo de Contenido y Referencias
**Objetivo:** Entregar un análisis profundo de absolutamente todo el material entregado, tanto los requerimientos y aspiraciones del jefe, como de las referencias visuales de la competencia.

1. **[X] Estudio Profundo de la Carpeta `Contenido` (Prioridad Alta - Deseos del Jefe y Copy):**
   - Analizar `Contenido/mensaje_jefe_20260315_2156.md` para entender sus expectativas exactas, visión de marca (V4, Marcus Marques, Monks), sus gustos sobre las animaciones (no excesivas, bien cuidadas) y el tono de comunicación de las referencias en las que se basa.
   - Analizar `Contenido/contenido_20260315_2157.md` para extraer la estructura block-by-block solicitada y el copy textual de alta conversión para los dueños de negocios B2B High Ticket.
   - Analizar `Contenido/info_adicional_del_jefe_por_si_acaso_20260315_2200.md` para asimilar sus casos de éxito, premios (Placa Roja, Placa Azul), ROAS obtenidos y los testimonios exactos a usar en el bloque de "Prueba Social".
2. **[X] Exploración de la Carpeta `Referencias` (Visuales, Funcionales y Estructurales):**
   - Examinar `Referencias/Acelerador Empresarial (15_3_2026 21：52：34).html` y su respectiva captura (`...aceleradorempresarial-br-site...png`) centrándose en el uso de colores oscuros y la comunicación dirigida a dueños de negocios de Marcus Marques.
   - Examinar `Referencias/V4 Company - Marketing digital para vender mais! (15_3_2026 21：54：30).html` y su captura (`...v4company...png`) observando la estructura lógica de los bloques, el diseño corporativo, el esquema de colores y cómo destruyen objeciones.
   - Examinar `Referencias/Monks (15_3_2026 21：54：01).html` y su captura (`...monks-pt...png`) evaluando a nivel ingeniería la fluidez técnica, el uso magistral del whitespace en las animaciones y la tipografía cinética.
3. **[X] Analizar la Base Propuesta:**
   - Echarle un vistazo final a `punto_inicial_propuesto_paranada_obligatorio.html` como idea inicial de Stich, **restandole importancia por completo** a su estructura, no se debe considerar una restricción.
4. **[X] Entregable de la Fase 1:**
   - Escribir un archivo Markdown detallado (`desarrollo/analisis_competencias_y_referencias.md`) que desglose para CADA referencia: Fortalezas comunicativas, Estética, Estructura y Layout (poniendo especial atención técnica a las animaciones fluidas del sitio de Monks).
   - Escribir un archivo Markdown detallado (`desarrollo/analisis_contenido.md`) que centralice los requerimientos del jefe, la visión técnica desde los documentos de texto, y los KPIs de casos de éxito.

---

## 🎨 Fase 2: Planificación UX/UI (Obligatorio - Medir 2 veces, Codificar 1 vez)
**Objetivo:** Cumplir el requerimiento estricto del Arquitecto UI/UX y tener una hoja de ruta de diseño inquebrantable.

1. **[X] Creación del Design Spec (`desarrollo/design_spec.md`):**
   Este documento detallará:
   - **Paleta de Colores:** Valores HEX exactos para fondos (Dark Mode preferido, estilo Linear), acentos (Naranja/Brand) y jerarquía de textos.
   - **Sistema Tipográfico:** Elección de fuentes sin serifa modernas (ej. Inter, Roboto o similares), pesos, tamaños (H1, H2, body) en rem/em.
   - **Estructura de Componentes Principal:** Componentes base (Cards, Botones, Accordions).
   - **Directrices Estéticas de Alta Conversión:** 
     - *Whitespace:* Especificación del espaciado base (ej. padding sections de 6rem a 8rem).
     - *Glassmorphism:* Definición sutil para navbars y fondos de tarjetas (ej. `backdrop-filter: blur(10px); background: rgba(255,255,255,0.05)`).
     - *Sombras Difuminadas:* Valores exactos para dar profundidad sin emsuciar la UI.
   - **Guía de Micro-interacciones (Motion):** Estandarización de toda transición/hover a `120ms ease-out`, además de directrices estrictas de superposiciones (Z-Index).
2. **[X] Entregable de la Fase 2:**
   - Archivo `design_spec.md`.
   - **Punto de Control:** *Revisión y Aprobación necesaria por parte del Jefe antes de pasar a la ejecución de código.*

---

## 🏗️ Fase 3: Setup de Estructura y Menú Raíz
**Objetivo:** Organizar las propuestas de trabajo.

1. **[X] Página Menú Central:**
   - Crear un archivo `index.html` en la raíz (`paginaGefe/index.html`) que sea excepcionalmente limpio y simple.
   - Agregar 3 botones grandes para dirigir a: `Propuesta 1`, `Propuesta 2` y `Propuesta 3`.
2. **[X] Acondicionamiento de Carpetas:**
   - Validar que exista `/propuesta_1` (migrando si es necesario los códigos previamente escritos).
   - Crear carpetas en blanco para `/propuesta_2` y `/propuesta_3` preparándolas para el futuro.

---

## 💻 Fase 4: Desarrollo de Propuesta 1 (El Piloto Principal)
**Objetivo:** Plasmar el bloque 1 sobre código siguiendo las restricciones estéticas.

1. **[X] Traducción del Contenido:**
   - Tomar `contenido.md` de manera idéntica y transferir cada frase.
   - Eliminar todo emoji existente. Reemplazarlo por iconos minimalistas de `Google Material Symbols`, `Heroicons` o `Lucide Icons`.
2. **[X] Implementación UI/UX (Basado en `design_spec.md`):**
   - Construir HTML semántico y estructurar las clases CSS.
   - Aplicar el "Efecto Cebra", Whitespace, y el Glassmorphism establecido.
3. **[X] Motion y JavaScript:**
   - Implementar las entradas fluidas y transiciones configuradas rígidamente a `120ms ease-out`.
   - Validar z-index en modales/popups para evitar bugs de superposición visual.
4. **[X] Entregable de la Fase 4:**
   - Código final en la carpeta `/propuesta_1`. Confirmar si los textos funcionan visualmente en el layout o hacer ajustes justificados si la estructura padece.
