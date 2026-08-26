---
name: Soccermerce
description: Camisetas del fútbol inglés, originales y verificadas — tu club, tu pub.
colors:
  wood: "#221912"
  wood-deep: "#171009"
  panel: "#2c2016"
  card: "#33261a"
  chalk: "#1c3327"
  cream: "#f2e8d0"
  cream-soft: "#d9cba9"
  cream-faint: "#ab9873"
  brass: "#c9a24b"
  brass-bright: "#e0bc62"
  silver: "#a89878"
  line: "#4a3a28"
  line-strong: "#5f4c33"
  alert: "#d06a52"
  success: "#58a56c"
typography:
  display:
    fontFamily: "Anton, sans-serif"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontWeight: 400
    letterSpacing: "0.02em"
rounded:
  sm: "2px"
  lg: "12px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.wood}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
---

# Design System: Soccermerce

## Overview

**Creative North Star: "El Pub del Barrio"**

Soccermerce se siente como el pub local de un club inglés querido: madera oscura y cuero en el ground, crema de pizarra para el texto, latón como acento, y una sección de pizarra verde para lo retro. Es el lugar al que van los hinchas después del partido — cálido, de barrio, de los nuestros, no una tienda fría.

La identidad nace de la escena del fútbol inglés (partido, canto, pub) y del material del pub: madera, latón, pizarra. Los colores de club viven en el producto (el swatch de la camiseta), no en el chrome, para que la casa no compita con la identidad del equipo. La calidez manda: es una casa del club, no un catálogo.

**Key Characteristics:**

- Ground de madera oscura (`wood`) con grano; crema de pizarra para texto, nunca blanco puro.
- Latón/dorado de cerveza como acento de escasez y foco.
- Sección de pizarra verde (`chalk`) para lo retro.
- Slots numerados en mono (Nº 001) como índice de la barra.
- Colores de club confinados al producto; el chrome es neutro.
- Esquinas suaves (12px en tarjetas/posavasos, 2px en controles), sin sombras: profundidad por capas tonales.

## Colors

Paleta oscura y cálida de madera y latón, con un acento verde pizarra. Los colores de club son datos de producto, no tokens del sistema.

### Primary

- **Brass** (#c9a24b): el acento del pub. Foco, selección de texto, hover de bordes, y el punto de "establecido". Nunca como color de fondo de región.

### Neutral

- **Wood** (#221912): fondo base de la página.
- **Wood Deep** (#171009): fondo del footer (la parte más oscura del bar).
- **Panel** (#2c2016): superficies elevadas (placa del hero).
- **Card** (#33261a): fondo de tarjetas y asides.
- **Chalk** (#1c3327): fondo de la sección retro (la pizarra).
- **Cream** (#f2e8d0): texto principal y fondo de botones primarios.
- **Cream Soft** (#d9cba9): texto secundario.
- **Cream Faint** (#ab9873): labels, metadatos, texto de menor jerarquía.
- **Line** (#4a3a28): bordes y divisores.
- **Line Strong** (#5f4c33): bordes de controles interactivos.
- **Silver** (#a89878): reservado, sin uso actual.
- **Alert** (#d06a52): errores.
- **Success** (#58a56c): señales de verificación/autenticidad.

### Named Rules

**The Club-Colors-Live-In-The-Product Rule.** Los colores de club (el rojo del Arsenal, las rayas del Newcastle) aparecen solo en el swatch de la camiseta. El chrome se mantiene neutro (madera/crema/latón) para que la casa no compita con la identidad del equipo.

## Typography

**Display Font:** Anton (sans-serif)
**Body Font:** Archivo (sans-serif)
**Label/Mono Font:** IBM Plex Mono (monospace)

**Character:** Display condensada y pesada con peso de cartel de pub y marcador; body limpia y legible; mono para índices de slot y metadatos, como el listado de la pizarra.

### Hierarchy

- **Display** (400, clamp 3rem–4.5rem, line-height 0.95): titulares de página y nombres de club. Uppercase, tracking apretado.
- **Headline** (400, 1.875rem–2.25rem, line-height 1): títulos de sección (En la barra, De otra época).
- **Title** (400, 1.25rem–1.5rem): títulos de tarjeta y resúmenes.
- **Body** (400, 1rem–1.125rem, line-height 1.6): párrafos y descripciones. Medida máxima ~65ch.
- **Label** (400, 0.75rem, letter-spacing 0.02em, uppercase): índices de slot, metadatos. Siempre en mono.

### Named Rules

**The Slot-Number Rule.** Todo índice de la barra (Nº 001) usa mono tabular, nunca la display ni la body.

## Layout

Contenedor máximo `max-w-6xl` (72rem) centrado, con padding horizontal `px-4` (mobile) / `px-6` (sm+). Grid de producto: 1 columna (mobile) → 2 (sm) → 3 (lg), con gap de 20px. Detalle de producto y carrito/checkout usan grid de 2 columnas en desktop (contenido + aside de 320px), apilado en mobile. Ritmo de espaciado: 8/16/24px, con más espacio arriba de un heading que abajo.

## Elevation & Depth

Sin sombras. La profundidad se transmite por capas tonales sobre la madera: wood → panel → card → wood-deep, separadas por bordes de 1px (`line`). El brass sheen (gradiente dorado) es el único efecto de "brillo", reservado para ediciones limitadas y retro. El `text-shadow` sutil (rgba(0,0,0,0.18)) da relieve al código del club sobre el swatch.

### Named Rules

**The Flat-By-Default Rule.** Las superficies son planas. No hay sombras de elevación; la jerarquía viene del tono y del borde.

## Shapes

Dos radios: 12px (`rounded-lg`) en tarjetas y en la placa del hero (los posavasos del pub); 2px (`rounded-sm`) en botones, inputs y chips. Bordes de 1px en `line`/`line-strong`. El swatch de camiseta usa `aspect-[4/5]` en tarjetas y `aspect-square` redondo en la placa del hero.

## Components

### Buttons

- **Shape:** radio 2px, sin sombra.
- **Primary:** fondo `cream`, texto `wood`, padding 12px 20px. Hover: fondo `brass-bright`.
- **Secondary:** fondo transparente, borde `line-strong`, texto `cream`. Hover: borde `brass`.
- **Focus:** outline 2px `brass`, offset 2px.

### Cards / Containers

- **Corner Style:** radio 12px.
- **Background:** `card`.
- **Border:** 1px `line`; hover `brass`.
- **Internal Padding:** 12px (header) / 12px (body).

### Inputs / Fields

- **Style:** borde 1px `line-strong`, fondo `card`, radio 2px, padding 10px 12px.
- **Focus:** borde `brass`.
- **Placeholder:** `cream-faint`.

### Navigation

- **Header:** sticky, fondo `wood` con blur, borde inferior `line`. Marca en display uppercase + label mono en brass ("el pub del barrio"). Links en `cream-soft`, hover `cream`. Carrito con borde `line-strong`, hover `brass`.

### Signature Component: Jersey Swatch

El swatch de camiseta es el corazón del sistema: un bloque `aspect-[4/5]` con gradiente de los colores del club (primary 0–55%, secondary 55–100%), el código corto del club en display, y un sheen de latón superpuesto para ediciones limitadas/retro. En camisetas claras (Tottenham) el código usa crema oscura; en oscuras, crema. Es la "figurita" de la barra.

## Do's and Don'ts

### Do

- **Do** usar madera oscura como ground y crema para texto; nunca blanco puro ni gris frío.
- **Do** reservar el latón para escasez, foco y el acento de "establecido".
- **Do** numerar cada producto como slot de la barra (Nº 001) en mono tabular.
- **Do** confinar los colores de club al swatch del producto.
- **Do** usar la pizarra verde (`chalk`) solo para la sección retro.

### Don't

- **Don't** usar gradientes de texto (el latón se aplica como color sólido, no como `bg-clip-text`).
- **Don't** usar kickers/eyebrows sobre headings; el heading lleva su propio peso (el índice de slot vive fuera del heading, como metadato).
- **Don't** usar glifos Unicode o emoji como iconos; dibujar SVG en un solo trazo.
- **Don't** usar sombras de elevación; la profundidad es tonal.
- **Don't** usar colores de club en el chrome de la interfaz.
- **Don't** aclarar el ground a beige claro; la calidez del pub es oscura.
