# Imágenes del Producto

Coloca aquí las imágenes reales del temporizador CUBO.

## 📸 Imágenes Necesarias

### Principales
- `hero-product.png` - Imagen hero principal (1200x1200px mínimo)
- `product-front.png` - Vista frontal del cubo
- `product-top.png` - Vista superior
- `product-side.png` - Vista lateral

### Detalles
- `detail-screen.png` - Detalle de la pantalla LED
- `detail-compact.png` - Detalle del diseño compacto
- `detail-numbers.png` - Detalle de los números

### Contexto de uso
- `context-study.jpg` - En escritorio de estudio
- `context-work.jpg` - En espacio de trabajo
- `context-kitchen.jpg` - En cocina
- `context-exercise.jpg` - Durante ejercicio
- `context-meditation.jpg` - Durante meditación
- `context-games.jpg` - Durante juegos

## ✨ Especificaciones Recomendadas

### Formato
- **Preferido**: WebP (mejor compresión)
- **Alternativo**: PNG con transparencia
- **Fotografías**: JPG de alta calidad

### Resolución
- **Mínimo**: 1200x1200px
- **Recomendado**: 2400x2400px (para Retina/HiDPI)

### Peso
- Optimizar con herramientas:
  - [TinyPNG](https://tinypng.com)
  - [Squoosh](https://squoosh.app)
  - [ImageOptim](https://imageoptim.com)
- Target: < 200KB por imagen

### Fondo
- **Producto solo**: Fondo transparente (PNG)
- **Contexto**: Fondos con estética minimalista
- **Colores**: Mantener paleta consistente con el diseño

## 🎨 Estilo Fotográfico

Inspirado en Nothing.tech:
- Iluminación profesional y suave
- Composiciones limpias y centradas
- Alto contraste pero natural
- Fondos neutros (negro, blanco, gris)
- Fotografía de producto premium

## 📐 Proporciones

- **Cuadrado**: 1:1 (1200x1200) - Producto solo
- **Paisaje**: 16:9 (1920x1080) - Contextos de uso
- **Retrato**: 3:4 (1200x1600) - Detalles verticales

## 🔄 Cómo Actualizar

Una vez que tengas las imágenes:

1. Colócalas en esta carpeta (`public/images/`)
2. Actualiza las referencias en los componentes:

```tsx
// Ejemplo en Hero.tsx
<Image
  src="/images/hero-product.png"
  alt="Temporizador CUBO"
  width={1200}
  height={1200}
  priority
/>
```

## 💡 Mientras Tanto

Los placeholders actuales simulan:
- Pantalla digital con números LED
- Formato cubo
- Estética minimalista

Mantén esta estética al reemplazarlos con fotos reales.
