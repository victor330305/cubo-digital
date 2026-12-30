# ⚡ INICIO RÁPIDO - CUBO Landing Page

Guía express para poner en marcha tu landing page en 5 minutos.

## 🚀 Setup Inicial

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Iniciar Servidor de Desarrollo
```bash
npm run dev
```

Abre: `http://localhost:3000`

---

## ✅ Configuraciones Esenciales (10 minutos)

### 📱 1. WhatsApp (OBLIGATORIO)

Reemplazar `XXXXXXXXXXX` en estos archivos:

```
components/WhatsAppButton.tsx   (línea 18)
components/CTA.tsx              (línea 68)
components/FAQ.tsx              (línea 95)
components/Footer.tsx           (línea 56)
```

**Formato:** Código país + área + número (sin espacios)
**Ejemplo:** `5491112345678`

### 💰 2. Precio

**Archivo:** `components/CTA.tsx` (línea 59)

Cambiar:
```tsx
<div className="text-3xl font-bold">$XX.XXX</div>
```

Por tu precio real:
```tsx
<div className="text-3xl font-bold">$49.900</div>
```

### 📧 3. Email

**Archivo:** `components/Footer.tsx` (línea 46)

Cambiar:
```tsx
href="mailto:contacto@cubo.com"
```

### 📱 4. Instagram

**Archivo:** `components/Footer.tsx` (línea 67)

Cambiar `cubo` por tu usuario:
```tsx
href="https://instagram.com/tu_usuario"
```

---

## 🖼️ Agregar Imágenes del Producto

### Paso 1: Colocar imágenes
```
public/images/hero-product.png
public/images/product-front.png
public/images/product-top.png
```

### Paso 2: Usar en componentes

**Ejemplo en Hero.tsx:**
```tsx
import Image from 'next/image';

<Image
  src="/images/hero-product.png"
  alt="Temporizador CUBO"
  width={1200}
  height={1200}
  priority
/>
```

---

## ❓ Completar FAQ

**Archivo:** `components/FAQ.tsx`

Reemplazar los `[Información pendiente: ...]` con texto real.

---

## 🧪 Verificar que Todo Funciona

```bash
# Build de producción
npm run build

# Si compila sin errores, ¡estás listo!
```

---

## 📂 Estructura del Proyecto

```
├── app/
│   ├── layout.tsx          # Layout y metadata
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── Hero.tsx            # Sección hero
│   ├── ProductPresentation.tsx
│   ├── HowItWorks.tsx
│   ├── UseCases.tsx
│   ├── DesignDetails.tsx
│   ├── CTA.tsx
│   ├── FAQ.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
└── public/images/          # Tus imágenes aquí
```

---

## 🎨 Personalizar Colores

**Archivo:** `tailwind.config.ts`

```typescript
colors: {
  'black-deep': '#080808',
  'gray-light': '#F3F3F3',
  'gray-dark': '#242424',
  'gray-secondary': '#6B6B6B',
}
```

---

## 🚀 Deploy en Vercel (3 minutos)

### 1. Push a GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tu-usuario/cubo.git
git push -u origin main
```

### 2. Deploy
1. Ir a [vercel.com](https://vercel.com)
2. Importar repositorio
3. Click "Deploy"

**¡Listo!** Tu sitio estará en:
```
https://cubo-digital.vercel.app
```

---

## 📱 Probar en tu Celular

### Opción 1: Local
```bash
npm run dev
```
Abre en celular: `http://[TU-IP]:3000`

Para obtener tu IP:
```bash
ipconfig
```

### Opción 2: Deploy
Una vez deployado, simplemente abre la URL en tu celular.

---

## 🐛 Problemas Comunes

### Error: "Cannot find module"
```bash
npm install
```

### Error: "Port 3000 already in use"
```bash
# Matar proceso en puerto 3000
npx kill-port 3000

# O usar otro puerto
npm run dev -- -p 3001
```

### Estilos no se ven
```bash
# Limpiar caché
rm -rf .next
npm run dev
```

---

## 📚 Documentación Completa

- **README.md** - Información general del proyecto
- **CONFIGURACION.md** - Guía detallada de configuración
- **TESTING.md** - Testing y verificación
- **DEPLOY.md** - Guía de deployment
- **ROADMAP.md** - Mejoras futuras

---

## ⚡ Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción local
npm start

# Verificar errores
npm run lint
```

---

## 🎯 Checklist Mínimo para Lanzar

- [ ] ✅ WhatsApp configurado
- [ ] ✅ Precio actualizado
- [ ] ✅ Email configurado
- [ ] ✅ Instagram configurado
- [ ] ✅ FAQ completado
- [ ] ✅ Al menos 1 imagen del producto
- [ ] ✅ Probado en móvil
- [ ] ✅ Build exitoso
- [ ] ✅ Deployado

---

## 🆘 ¿Necesitas Ayuda?

### Quick Fixes

**Problema:** No sé mi IP local
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

**Problema:** Necesito cambiar el puerto
```bash
npm run dev -- -p 3001
```

**Problema:** Error de TypeScript
```bash
npm run build
# Lee el error y corrige el archivo indicado
```

---

## 🎉 ¡Felicitaciones!

Ya tienes tu landing page corriendo. 

**Próximos pasos:**
1. Personaliza el contenido
2. Agrega tus imágenes
3. Prueba en diferentes dispositivos
4. Deploy a producción
5. ¡Empieza a vender!

---

## 📞 Contacto y Créditos

Landing page desarrollada con:
- Next.js 15
- React 18
- Tailwind CSS
- Framer Motion
- TypeScript

**Inspiración:** Nothing.tech

**Fecha:** Diciembre 2026

---

**Pro Tip:** Guarda este archivo para referencia rápida. Contiene los comandos más usados.

¡A vender temporizadores! ⏱️🚀
