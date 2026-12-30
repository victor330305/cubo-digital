# 🧪 GUÍA DE TESTING Y VERIFICACIÓN

Checklist completo para verificar que la landing page funciona correctamente antes del lanzamiento.

## 🖥️ Testing en Escritorio

### Chrome/Edge
- [ ] Hero se ve correctamente con animaciones suaves
- [ ] Scroll suave entre secciones funciona
- [ ] Hover effects en botones funcionan
- [ ] Imágenes se cargan correctamente
- [ ] Tipografía se ve correctamente (Inter)
- [ ] Colores coinciden con la paleta definida
- [ ] Animaciones de Framer Motion funcionan
- [ ] FAQ accordion abre y cierra correctamente
- [ ] Footer muestra todos los links

### Firefox
- [ ] Mismo checklist que Chrome
- [ ] Verificar animaciones (pueden variar)
- [ ] Verificar smooth scroll

### Safari (si tienes Mac)
- [ ] Mismo checklist
- [ ] Verificar webkit específico

## 📱 Testing Móvil

### Responsive (Chrome DevTools)
Probar estas resoluciones:

#### iPhone SE (375px)
- [ ] Hero ocupa toda la pantalla
- [ ] Texto es legible (no demasiado pequeño)
- [ ] Botones son tocables (min 44x44px)
- [ ] Imágenes no se deforman
- [ ] Navegación funciona

#### iPhone 12/13/14 (390px)
- [ ] Layout responsive correcto
- [ ] Espaciado apropiado
- [ ] Grid de casos de uso (2 columnas en mobile)

#### iPad (768px)
- [ ] Layout tablet apropiado
- [ ] Grid ajusta correctamente

#### iPad Pro (1024px)
- [ ] Transición a desktop es suave

### Dispositivo Real
- [ ] Abrir desde celular: `http://[IP-LOCAL]:3000`
- [ ] Probar scroll en dispositivo táctil
- [ ] Probar todos los botones táctiles
- [ ] Verificar velocidad de carga
- [ ] Probar orientación horizontal

## 🔗 Verificación de Enlaces

### Internos
- [ ] `#producto` - Scroll a Presentación del Producto
- [ ] `#comprar` - Scroll a CTA
- [ ] Hero "DESCUBRIR PRODUCTO" → #producto
- [ ] Hero "COMPRAR AHORA" → #comprar
- [ ] UseCases "EXPLORAR MÁS" → #comprar

### WhatsApp (4 ubicaciones)
- [ ] Botón flotante WhatsApp
- [ ] CTA "CONSULTAR POR WHATSAPP"
- [ ] FAQ "CONTACTAR POR WHATSAPP"
- [ ] Footer WhatsApp link

Verificar que todos abren WhatsApp con el número correcto.

### Email
- [ ] Footer email abre cliente de correo

### Redes Sociales
- [ ] Instagram link funciona (Footer)
- [ ] Se abre en nueva pestaña
- [ ] Tiene `rel="noopener noreferrer"`

### Políticas
- [ ] Términos y Condiciones
- [ ] Política de Privacidad
- [ ] Política de Devolución
- [ ] Envíos y Entregas

(Crear estas páginas o quitar los enlaces temporalmente)

## ✨ Verificación de Animaciones

### Scroll Animations
- [ ] Hero fade-in al cargar
- [ ] Presentación del Producto aparece al hacer scroll
- [ ] Cómo Funciona - pasos aparecen progresivamente
- [ ] Casos de Uso - tarjetas con delay
- [ ] Detalles de Diseño - elementos entran suavemente
- [ ] CTA - animación de entrada
- [ ] FAQ - accordion smooth

### Hover Effects
- [ ] Botones cambian de color
- [ ] Tarjetas de casos de uso tienen overlay
- [ ] Links del footer cambian de color
- [ ] Galería de producto tiene efecto sutil

### Botón Flotante WhatsApp
- [ ] Aparece después de 300px de scroll
- [ ] Animación de escala al aparecer
- [ ] Efecto pulse continuo
- [ ] Tooltip aparece al hacer hover

## ⚡ Performance

### Lighthouse (Chrome DevTools)

Ejecutar audit y verificar scores:

#### Performance
- [ ] Score > 90
- [ ] First Contentful Paint < 1.8s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Time to Interactive < 3.8s
- [ ] Cumulative Layout Shift < 0.1

#### Accessibility
- [ ] Score > 90
- [ ] Contraste de colores adecuado
- [ ] Alt text en imágenes
- [ ] Labels en formularios (si aplica)
- [ ] Landmarks HTML semánticos

#### Best Practices
- [ ] Score > 90
- [ ] HTTPS en producción
- [ ] No errores en consola
- [ ] Imágenes optimizadas

#### SEO
- [ ] Score > 90
- [ ] Meta description presente
- [ ] Título apropiado
- [ ] Viewport configurado

### PageSpeed Insights
Probar en: [pagespeed.web.dev](https://pagespeed.web.dev)

- [ ] Mobile score > 85
- [ ] Desktop score > 90

## 🎨 Verificación Visual

### Consistencia
- [ ] Espaciado consistente entre secciones
- [ ] Tipografía jerárquica correcta
- [ ] Paleta de colores consistente
- [ ] Elementos alineados correctamente

### Contenido
- [ ] No hay texto placeholder "[Información pendiente]" visible
- [ ] Ortografía y gramática correctas
- [ ] Número de WhatsApp actualizado
- [ ] Precio del producto actualizado
- [ ] Email de contacto actualizado

### Imágenes
- [ ] Todas las imágenes cargan
- [ ] No hay distorsión
- [ ] Calidad apropiada
- [ ] Alt text descriptivo

## 🐛 Testing de Bugs Comunes

### Scroll Behavior
- [ ] No hay scroll horizontal no deseado
- [ ] Smooth scroll funciona en todos los navegadores
- [ ] Anchors llevan a la posición correcta

### Z-index Issues
- [ ] Botón flotante WhatsApp siempre visible
- [ ] Ningún elemento se superpone incorrectamente
- [ ] Modals/accordions sobre otros elementos

### Layout Shifts
- [ ] Contenido no salta al cargar
- [ ] Imágenes tienen width/height
- [ ] Fonts cargan sin FOIT/FOUT

### Interactividad
- [ ] Botones responden inmediatamente
- [ ] No hay delay en animaciones
- [ ] Clicks/taps funcionan primera vez

## 🌐 Cross-Browser Testing

### Desktop
- [ ] Chrome (última versión)
- [ ] Firefox (última versión)
- [ ] Safari (última versión)
- [ ] Edge (última versión)

### Mobile
- [ ] Chrome Mobile (Android)
- [ ] Safari iOS
- [ ] Firefox Mobile
- [ ] Samsung Internet

## 📊 Analytics Testing (si está configurado)

- [ ] Google Analytics instalado correctamente
- [ ] Eventos de tracking funcionan
- [ ] No hay errores en consola

## 🔒 Security Checklist

- [ ] Todos los links externos tienen `rel="noopener noreferrer"`
- [ ] No hay información sensible en código
- [ ] HTTPS en producción
- [ ] Headers de seguridad configurados (en producción)

## 📝 Pre-Launch Final Checklist

- [ ] ✅ Todas las configuraciones actualizadas
- [ ] ✅ Imágenes del producto agregadas
- [ ] ✅ Testing en 3+ dispositivos diferentes
- [ ] ✅ Testing en 3+ navegadores diferentes
- [ ] ✅ Performance > 85 en mobile
- [ ] ✅ Accesibilidad > 90
- [ ] ✅ SEO básico configurado
- [ ] ✅ No hay console.errors
- [ ] ✅ No hay warnings importantes
- [ ] ✅ Backup del proyecto hecho
- [ ] ✅ Dominio configurado (si aplica)

## 🚀 Post-Launch Monitoring

Primeras 24 horas:

- [ ] Monitorear analytics
- [ ] Verificar que WhatsApp recibe mensajes
- [ ] Revisar feedback de usuarios
- [ ] Comprobar velocidad de carga real
- [ ] Verificar conversiones

---

## 🛠️ Comandos Útiles

```bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Preview de producción local
npm start

# Lint
npm run lint

# Verificar tipos TypeScript
npx tsc --noEmit
```

## 📱 Testing en Red Local

Para probar en tu celular:

1. Obtener tu IP local:
```bash
ipconfig
# Buscar IPv4 Address
```

2. Iniciar servidor:
```bash
npm run dev
```

3. En celular abrir:
```
http://[TU-IP]:3000
```

Ejemplo: `http://192.168.1.100:3000`

---

## 🆘 Problemas Comunes

### "Cannot find module"
```bash
npm install
```

### Animaciones no funcionan
Verificar que Framer Motion está instalado:
```bash
npm list framer-motion
```

### Estilos no se aplican
```bash
npm run build
# Eliminar .next y rebuilder
```

### Imágenes no cargan
Verificar ruta correcta: `/images/nombre.png`

---

¿Todo listo? ¡Es hora de lanzar! 🚀
