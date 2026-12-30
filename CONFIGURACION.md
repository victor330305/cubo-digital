# 📋 GUÍA DE CONFIGURACIÓN

Esta guía te ayudará a personalizar la landing page con la información de tu producto.

## 🔧 Configuraciones Prioritarias

### 1. Número de WhatsApp

**Archivos a modificar:**

#### `components/WhatsAppButton.tsx`
```tsx
// Línea 18: href principal
href="https://wa.me/XXXXXXXXXXX?text=Hola!%20Estoy%20interesado%20en%20el%20temporizador%20CUBO"

// Reemplazar XXXXXXXXXXX con tu número en formato internacional
// Ejemplo: 5491112345678 para Argentina
```

#### `components/CTA.tsx`
```tsx
// Línea 68: Link de WhatsApp
href="https://wa.me/XXXXXXXXXXX"
```

#### `components/FAQ.tsx`
```tsx
// Línea 95: Link de WhatsApp en FAQ
href="https://wa.me/XXXXXXXXXXX"
```

#### `components/Footer.tsx`
```tsx
// Línea 56: Link de WhatsApp en Footer
href="https://wa.me/XXXXXXXXXXX"
```

**Formato del número:**
- Sin espacios, guiones ni paréntesis
- Código de país + código de área + número
- Ejemplo Argentina: 5491112345678
- Ejemplo México: 525512345678
- Ejemplo España: 34612345678

---

### 2. Precio del Producto

**Archivo:** `components/CTA.tsx`

```tsx
// Líneas 56-61
<div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg mb-4">
  <span className="text-gray-light text-sm">PRECIO</span>
  <div className="text-3xl font-bold">$XX.XXX</div>
  <span className="text-sm text-gray-light">* Precio a confirmar</span>
</div>
```

**Ejemplos:**
- Argentina: `$49.900`
- México: `$899`
- España: `49,90€`
- Colombia: `$189.900`

---

### 3. Email de Contacto

**Archivo:** `components/Footer.tsx`

```tsx
// Línea 46
<a href="mailto:contacto@cubo.com"
```

Reemplazar `contacto@cubo.com` con tu email real.

---

### 4. Redes Sociales

**Archivo:** `components/Footer.tsx`

#### Instagram
```tsx
// Línea 67
href="https://instagram.com/cubo"
```
Reemplazar `cubo` con tu usuario de Instagram (sin @).

#### Agregar otras redes

Puedes agregar Facebook, TikTok, Twitter, etc. usando el mismo patrón:

```tsx
<li>
  <a 
    href="https://facebook.com/tupagina"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-light hover:text-white transition-colors duration-300 flex items-center gap-2"
  >
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      {/* Ícono SVG de Facebook */}
    </svg>
    Facebook
  </a>
</li>
```

---

### 5. Respuestas de FAQ

**Archivo:** `components/FAQ.tsx`

Reemplazar los textos `[Información pendiente: ...]` con las respuestas reales:

```tsx
const faqs = [
  {
    question: "¿Cómo funciona el temporizador?",
    answer: "ESCRIBE AQUÍ LA RESPUESTA REAL",
  },
  // ... resto de preguntas
];
```

---

## 🖼️ Agregar Imágenes del Producto

### Paso 1: Preparar las imágenes

1. Crear carpeta: `public/images/`
2. Agregar imágenes optimizadas:
   - `hero-product.png` - Imagen principal (1200x1200px mínimo)
   - `product-front.png` - Vista frontal
   - `product-top.png` - Vista superior
   - `product-side.png` - Vista lateral
   - `product-detail-1.png` - Detalle 1
   - `product-detail-2.png` - Detalle 2

**Recomendaciones:**
- Formato: WebP o PNG
- Fondo: Transparente o consistente con el diseño
- Resolución: Alta calidad (2x para Retina)
- Peso: Optimizar con herramientas como TinyPNG

### Paso 2: Usar Next.js Image

Instalar si es necesario:
```bash
npm install next
```

En cada componente, importar y usar:

```tsx
import Image from 'next/image';

// Reemplazar los placeholders por:
<Image
  src="/images/hero-product.png"
  alt="Temporizador CUBO"
  width={800}
  height={800}
  priority
  className="w-full h-full object-contain"
/>
```

---

## 🎨 Personalizar Colores

**Archivo:** `tailwind.config.ts`

```typescript
colors: {
  'black-deep': '#080808',      // Fondo oscuro principal
  'gray-light': '#F3F3F3',      // Fondo claro
  'gray-dark': '#242424',       // Elementos oscuros
  'gray-secondary': '#6B6B6B',  // Textos secundarios
}
```

Puedes agregar colores de marca:

```typescript
colors: {
  // ... colores existentes
  'brand': '#FF5733',           // Color principal de tu marca
  'brand-dark': '#C43E1C',      // Variante oscura
}
```

---

## 📝 Personalizar Textos

### Hero Principal
**Archivo:** `components/Hero.tsx`

```tsx
// Líneas 36-37
<motion.h1>
  EL TIEMPO.
  <br />
  <span className="text-gray-light">A TU MANERA.</span>
</motion.h1>

// Líneas 46-50
<motion.p>
  Una forma más simple e inteligente de organizar tu tiempo.
</motion.p>
```

### Secciones

Cada componente tiene textos editables. Buscar los elementos `<h2>`, `<p>` y modificar según tu necesidad.

---

## 🌐 SEO y Metadata

**Archivo:** `app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: "CUBO - El Tiempo a Tu Manera",
  description: "Una forma más simple e inteligente de organizar tu tiempo.",
  keywords: ["temporizador", "timer", "productividad"],
  openGraph: {
    title: "CUBO - El Tiempo a Tu Manera",
    description: "Una forma más simple e inteligente de organizar tu tiempo.",
    type: "website",
  },
};
```

---

## 🔗 Enlaces de Políticas

**Archivo:** `components/Footer.tsx`

Crear las páginas de políticas y actualizar los enlaces:

```tsx
// Línea 86-98
<a href="/terminos-y-condiciones">Términos y Condiciones</a>
<a href="/politica-de-privacidad">Política de Privacidad</a>
<a href="/politica-de-devolucion">Política de Devolución</a>
<a href="/envios-y-entregas">Envíos y Entregas</a>
```

Crear archivos en `app/`:
- `app/terminos-y-condiciones/page.tsx`
- `app/politica-de-privacidad/page.tsx`
- etc.

---

## 📊 Google Analytics (Opcional)

### Paso 1: Obtener ID de Google Analytics

1. Ir a [analytics.google.com](https://analytics.google.com)
2. Crear propiedad
3. Obtener ID (formato: G-XXXXXXXXXX)

### Paso 2: Agregar script

Crear `app/analytics.tsx`:

```tsx
import Script from 'next/script';

export default function Analytics() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');
        `}
      </Script>
    </>
  );
}
```

Agregar en `app/layout.tsx`:

```tsx
import Analytics from './analytics';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🚀 Verificación Final

Antes de lanzar, verifica:

- [ ] ✅ Número de WhatsApp actualizado en 4 lugares
- [ ] ✅ Precio del producto configurado
- [ ] ✅ Email de contacto actualizado
- [ ] ✅ Enlaces de redes sociales actualizados
- [ ] ✅ FAQ con respuestas completas
- [ ] ✅ Imágenes del producto agregadas
- [ ] ✅ Metadata y SEO configurado
- [ ] ✅ Enlaces de políticas funcionando
- [ ] ✅ Probado en móvil y desktop
- [ ] ✅ Probado todos los botones y enlaces

---

## 💡 Tips Adicionales

### Optimizar Performance
```bash
# Analizar el bundle
npm run build
```

### Probar en móvil
```bash
npm run dev
# Luego abre http://[tu-ip]:3000 desde tu celular
```

### Verificar accesibilidad
Usar herramientas como:
- Lighthouse (Chrome DevTools)
- WAVE (Extensión de navegador)
- axe DevTools

---

¿Necesitas ayuda? Revisa el README.md o la documentación oficial de Next.js.
