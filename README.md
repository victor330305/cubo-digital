# CUBO - Landing Page Premium

Landing page moderna y minimalista para el temporizador digital CUBO, inspirada en la estética de marcas tecnológicas premium como Nothing.tech.

## 🎨 Características

- **Diseño Premium**: Estética minimalista y moderna con animaciones suaves
- **Fully Responsive**: Optimizado para desktop, tablet y móvil
- **Performance**: Next.js 15 con optimizaciones de rendering y carga
- **Animaciones**: Framer Motion para transiciones elegantes
- **SEO Optimizado**: Metadata configurado y estructura semántica
- **Accesibilidad**: Cumple con estándares WCAG AA

## 🚀 Stack Tecnológico

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Inter (Google Fonts)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## 🎯 Estructura del Proyecto

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── Hero.tsx            # Sección hero principal
│   ├── ProductPresentation.tsx  # Presentación del producto
│   ├── HowItWorks.tsx      # Cómo funciona
│   ├── UseCases.tsx        # Casos de uso
│   ├── DesignDetails.tsx   # Detalles de diseño
│   ├── CTA.tsx             # Llamada a la acción
│   ├── FAQ.tsx             # Preguntas frecuentes
│   ├── Footer.tsx          # Footer
│   └── WhatsAppButton.tsx  # Botón flotante de WhatsApp
├── public/
│   └── images/             # Imágenes del producto (pendiente)
└── tailwind.config.ts      # Configuración de Tailwind
```

## ⚙️ Configuración Necesaria

### 1. Imágenes del Producto

Reemplazar los placeholders en cada componente con las imágenes reales del temporizador CUBO. Colocar las imágenes en `/public/images/` y actualizar las referencias.

### 2. Información de Contacto

Actualizar en los siguientes archivos:

**WhatsApp** (actualizar en 3 lugares):
- `components/WhatsAppButton.tsx`
- `components/CTA.tsx`
- `components/FAQ.tsx`

Reemplazar `XXXXXXXXXXX` con el número de WhatsApp real (formato internacional sin +).

**Email y Redes Sociales**:
- `components/Footer.tsx`
  - Email: `contacto@cubo.com`
  - Instagram: `@cubo`

### 3. Precio del Producto

Actualizar en `components/CTA.tsx`:
```tsx
<div className="text-3xl font-bold">$XX.XXX</div>
```

### 4. Preguntas Frecuentes

Completar las respuestas en `components/FAQ.tsx` con información real sobre:
- Funcionamiento del temporizador
- Configuración
- Modos de temporización
- Contenido de la caja
- Medios de pago
- Envíos
- Fuente de alimentación
- Garantía

### 5. Meta Tags y SEO

Actualizar en `app/layout.tsx` si es necesario:
- Title
- Description
- Keywords
- Open Graph metadata

## 🎨 Paleta de Colores

```css
Negro profundo: #080808
Blanco: #FFFFFF
Gris claro: #F3F3F3
Gris oscuro: #242424
Gris secundario: #6B6B6B
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Personalización

### Modificar Colores

Editar `tailwind.config.ts`:

```typescript
colors: {
  'black-deep': '#080808',
  'gray-light': '#F3F3F3',
  'gray-dark': '#242424',
  'gray-secondary': '#6B6B6B',
}
```

### Ajustar Animaciones

Los tiempos y efectos de animación están en cada componente usando Framer Motion. Buscar `motion.div` y ajustar los valores de `transition`.

### Cambiar Tipografía

En `app/layout.tsx`, reemplazar `Inter` con otra fuente de Google Fonts:

```typescript
import { TuFuente } from "next/font/google";
const tuFuente = TuFuente({ subsets: ["latin"] });
```

## 📋 Checklist Pre-Lanzamiento

- [ ] Agregar imágenes reales del producto
- [ ] Configurar número de WhatsApp
- [ ] Configurar email de contacto
- [ ] Configurar enlaces de redes sociales
- [ ] Completar respuestas de FAQ
- [ ] Establecer precio del producto
- [ ] Verificar enlaces de políticas (Términos, Privacidad, etc.)
- [ ] Optimizar imágenes para web
- [ ] Probar en diferentes dispositivos
- [ ] Verificar velocidad de carga
- [ ] Configurar Google Analytics (opcional)
- [ ] Configurar dominio personalizado

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Otras Opciones

- **Netlify**: Conectar repositorio de Git
- **AWS Amplify**: Deploy automático desde GitHub
- **Railway**: Deploy con un click
- **Render**: Deploy desde repositorio

## 📝 Notas de Desarrollo

- Los componentes usan `'use client'` para funcionalidad interactiva
- Las animaciones se activan con scroll usando `useInView` de Framer Motion
- El botón de WhatsApp aparece después de 300px de scroll
- Todos los enlaces externos usan `rel="noopener noreferrer"` por seguridad

## 🎯 Próximos Pasos Sugeridos

1. **Integración E-commerce**: Agregar carrito de compras y checkout
2. **Blog**: Sección de contenido sobre productividad y gestión del tiempo
3. **Testimonios**: Sistema de reseñas de clientes
4. **Galería**: Más imágenes del producto en contexto
5. **Video**: Demostración del producto en uso
6. **Multi-idioma**: Soporte para inglés y otros idiomas
7. **Dashboard de Usuario**: Portal para seguimiento de pedidos

## 📞 Soporte

Para dudas sobre el desarrollo o personalización de la landing page, consultar la documentación oficial:

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

---

**Desarrollado con atención al detalle** ⏱️
