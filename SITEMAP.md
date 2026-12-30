# 🗺️ SITEMAP - CUBO Landing Page

Mapa visual de la estructura y navegación del sitio.

## 📄 Estructura de Páginas

```
CUBO Landing Page
│
└─── Página Principal (/)
     │
     ├─── 1. HERO
     │    ├─ Título principal
     │    ├─ Subtítulo
     │    ├─ CTA: "Descubrir Producto" → #producto
     │    ├─ CTA: "Comprar Ahora" → #comprar
     │    └─ Imagen hero del producto
     │
     ├─── 2. PRESENTACIÓN DEL PRODUCTO (#producto)
     │    ├─ Título: "No es solo un temporizador"
     │    ├─ Descripción
     │    ├─ Galería de fotos (3 ángulos)
     │    └─ 3 Features principales
     │
     ├─── 3. CÓMO FUNCIONA
     │    ├─ Título: "Activarlo es así de simple"
     │    └─ 3 Pasos ilustrados
     │         ├─ Paso 1: Selecciona el tiempo
     │         ├─ Paso 2: Activa el temporizador
     │         └─ Paso 3: Concéntrate
     │
     ├─── 4. CASOS DE USO
     │    ├─ Título: "Un cubo. Muchas posibilidades"
     │    └─ Grid de 6 contextos
     │         ├─ Estudio
     │         ├─ Trabajo
     │         ├─ Cocina
     │         ├─ Ejercicio
     │         ├─ Meditación
     │         └─ Juegos
     │
     ├─── 5. DETALLES DE DISEÑO
     │    ├─ Título: "Diseñado para destacar"
     │    ├─ Galería de detalles
     │    └─ 4 Características clave
     │         ├─ Compacto
     │         ├─ Minimalista
     │         ├─ Legible
     │         └─ Elegante
     │
     ├─── 6. LLAMADA A LA ACCIÓN (#comprar)
     │    ├─ Título: "Tu tiempo no se detiene"
     │    ├─ Precio del producto
     │    ├─ CTA: "Quiero el mío"
     │    ├─ CTA: "Consultar por WhatsApp"
     │    └─ Beneficios (envíos, pagos, atención)
     │
     ├─── 7. PREGUNTAS FRECUENTES
     │    ├─ Accordion con 8 preguntas
     │    └─ CTA final de contacto
     │
     └─── 8. FOOTER
          ├─ Brand info
          ├─ Navegación interna
          ├─ Contacto
          │   ├─ Email
          │   ├─ WhatsApp
          │   └─ Instagram
          └─ Legal
              ├─ Términos y Condiciones
              ├─ Política de Privacidad
              ├─ Política de Devolución
              └─ Envíos y Entregas
```

---

## 🔗 Navegación y Enlaces

### Scroll Interno (Anchors)
```
Hero → #producto (Presentación del Producto)
Hero → #comprar (CTA Principal)
UseCases → #comprar (CTA Principal)
```

### Enlaces Externos
```
WhatsApp Button (flotante) → WhatsApp con mensaje
CTA WhatsApp → WhatsApp directo
FAQ WhatsApp → WhatsApp directo
Footer WhatsApp → WhatsApp directo
Footer Email → Cliente de correo
Footer Instagram → Perfil de Instagram
```

---

## 📱 Componentes por Sección

### Hero (Hero.tsx)
- **Ubicación:** Top de la página
- **Elementos:**
  - H1: Título principal
  - Párrafo: Subtítulo
  - 2 Botones CTA
  - Imagen del producto
  - Scroll indicator
- **Animaciones:** Fade in, slide up
- **Responsive:** Stack en mobile

### Presentación del Producto (ProductPresentation.tsx)
- **Ubicación:** Sección 2
- **Elementos:**
  - H2: Título de sección
  - Párrafo descriptivo
  - Grid de 3 imágenes
  - 3 Features en cards
- **Animaciones:** Scroll reveal con delays
- **Responsive:** 2 columnas → 1 columna

### Cómo Funciona (HowItWorks.tsx)
- **Ubicación:** Sección 3
- **Elementos:**
  - H2: Título
  - 3 Pasos numerados
  - Visuales de cada paso
  - Conectores entre pasos
- **Animaciones:** Aparición secuencial
- **Responsive:** 3 columnas → 1 columna

### Casos de Uso (UseCases.tsx)
- **Ubicación:** Sección 4
- **Elementos:**
  - H2: Título
  - Grid 3x2 de contextos
  - Hover effects
  - CTA bottom
- **Animaciones:** Staggered appearance
- **Responsive:** 3 → 2 → 1 columnas

### Detalles de Diseño (DesignDetails.tsx)
- **Ubicación:** Sección 5
- **Elementos:**
  - H2: Título
  - Layout asimétrico de imágenes
  - 4 Features destacadas
  - Quote editorial
- **Animaciones:** Parallax sutil
- **Responsive:** 2 columnas → 1 columna

### CTA (CTA.tsx)
- **Ubicación:** Sección 6
- **Elementos:**
  - Fondo oscuro
  - Imagen del producto
  - H2: Título de urgencia
  - Precio
  - 2 CTAs principales
  - 3 Beneficios con íconos
- **Animaciones:** Scale in
- **Responsive:** Stack vertical en mobile

### FAQ (FAQ.tsx)
- **Ubicación:** Sección 7
- **Elementos:**
  - H2: Título
  - Accordion interactivo
  - 8 Preguntas
  - Contact card
- **Animaciones:** Expand/collapse
- **Responsive:** Full width adaptativo

### Footer (Footer.tsx)
- **Ubicación:** Bottom
- **Elementos:**
  - Brand section
  - 4 Columnas de links
  - Copyright
- **Responsive:** 4 → 2 → 1 columnas

### WhatsApp Button (WhatsAppButton.tsx)
- **Ubicación:** Fixed bottom-right
- **Elementos:**
  - Botón flotante
  - Tooltip
  - Pulse animation
- **Comportamiento:** Aparece al scroll
- **Responsive:** Siempre visible

---

## 🎨 Flujo del Usuario

### Visitante Nuevo
```
Landing en Hero
    ↓
Lee título impactante
    ↓
Ve el producto
    ↓
Scroll para explorar
    ↓
Lee beneficios
    ↓
Ve casos de uso
    ↓
Convencido → Click CTA
    ↓
WhatsApp o Compra
```

### Usuario Interesado (retorno)
```
Landing
    ↓
Scroll directo a CTA (#comprar)
    ↓
Revisa FAQ si tiene dudas
    ↓
Contacta o Compra
```

### Usuario Móvil
```
Hero (impacto visual)
    ↓
Swipe vertical
    ↓
Ve galería
    ↓
WhatsApp flotante siempre visible
    ↓
Click rápido para consultar
```

---

## 📊 Jerarquía de CTAs

### Primarios (Negro/Blanco sólido)
1. **Hero:** "Comprar Ahora"
2. **CTA Section:** "Quiero el mío"

### Secundarios (Outline)
1. **Hero:** "Descubrir Producto"
2. **CTA Section:** "Consultar por WhatsApp"
3. **UseCases:** "Explorar Más"

### Terciarios (Links)
1. **FAQ:** "Contactar por WhatsApp"
2. **Footer:** Todos los links

### Flotante
1. **WhatsApp Button:** Siempre visible después de scroll

---

## 🎯 Conversión Funnel

```
100% → Landing
    ↓
70% → Scroll pasado hero
    ↓
40% → Llegan a CTA
    ↓
20% → Leen FAQ
    ↓
5-10% → Click en CTA principal
    ↓
2-5% → Conversión final
```

**Objetivos de optimización:**
- Aumentar % que llega a CTA
- Reducir fricción en FAQ
- Mejorar claridad de propuesta de valor

---

## 📱 Responsive Breakpoints

```
Mobile     → < 768px   (1 columna)
Tablet     → 768-1024px (2 columnas)
Desktop    → > 1024px   (3+ columnas)
Large      → > 1440px   (Max width container)
```

---

## 🔄 Estados y Variantes

### Botones
- **Normal:** Color base
- **Hover:** Cambio de color + escala
- **Active:** Ligeramente más oscuro
- **Disabled:** Gris + cursor not-allowed

### Cards
- **Normal:** Estático
- **Hover:** Overlay + elevación
- **Active:** N/A

### Accordion
- **Closed:** Altura 0
- **Open:** Auto height con animación
- **Icono:** Rotación 180°

---

## 🎨 Paleta de Interacción

```
CTA Primario:
  Normal:  bg-black text-white
  Hover:   bg-gray-dark

CTA Secundario:
  Normal:  border-white text-white
  Hover:   bg-white text-black

Links:
  Normal:  text-gray-light
  Hover:   text-white
```

---

## 📐 Grid System

### Desktop (1440px container)
```
├─────────────────────────────────┤
│  Padding: 96px                   │
│  ┌─────────────────────────┐    │
│  │  Content: 1248px         │    │
│  │  Columns: 12             │    │
│  │  Gutter: 32px            │    │
│  └─────────────────────────┘    │
├─────────────────────────────────┤
```

### Mobile (375px)
```
├──────────────────┤
│ Padding: 24px    │
│ ┌──────────────┐ │
│ │ Content      │ │
│ │ 1 Column     │ │
│ └──────────────┘ │
├──────────────────┤
```

---

## 🎬 Animaciones Timeline

### Page Load (Hero)
```
0ms    → Hero fade in starts
200ms  → Title appears
400ms  → Subtitle appears
600ms  → Buttons appear
800ms  → Product image scales in
1200ms → Scroll indicator appears
```

### Scroll Animations
```
Section enters viewport
    ↓
Delay 100ms
    ↓
Fade in + Slide up (600ms)
    ↓
Children stagger (200ms between each)
```

---

## 💡 SEO Structure

```html
<html lang="es">
  <head>
    <title>CUBO - El Tiempo a Tu Manera</title>
    <meta name="description" content="...">
    <meta property="og:image" content="...">
  </head>
  <body>
    <main>
      <section> <!-- Hero -->
      <section> <!-- Producto -->
      <section> <!-- Cómo Funciona -->
      <section> <!-- Casos de Uso -->
      <section> <!-- Diseño -->
      <section> <!-- CTA -->
      <section> <!-- FAQ -->
    </main>
    <footer>
      <!-- Footer content -->
    </footer>
  </body>
</html>
```

---

## 📊 Métricas a Trackear

### Engagement
- Scroll depth
- Time on page
- Sections viewed
- CTA clicks

### Conversion
- WhatsApp button clicks
- Primary CTA clicks
- FAQ interactions
- Email clicks

### Technical
- Page load time
- Largest Contentful Paint
- Cumulative Layout Shift
- First Input Delay

---

Este sitemap sirve como referencia visual de toda la estructura y flujo del sitio.

**Última actualización:** Diciembre 2026
