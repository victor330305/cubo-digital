# 🚀 GUÍA DE DEPLOYMENT

Guía completa para publicar tu landing page CUBO en producción.

## 📋 Pre-requisitos

Antes de deployar, asegúrate de:

- [x] Build local exitoso (`npm run build`)
- [x] Testing completo realizado
- [x] Todas las configuraciones actualizadas
- [x] Imágenes optimizadas
- [x] No hay console.errors
- [x] Repositorio Git creado

---

## 🌐 Opción 1: Vercel (Recomendado)

Vercel es la plataforma creada por el equipo de Next.js. Es la opción más simple y optimizada.

### Ventajas
- ✅ Deploy en segundos
- ✅ HTTPS automático
- ✅ CDN global
- ✅ Preview deployments
- ✅ Analytics incluido
- ✅ 100GB bandwidth gratis

### Paso a Paso

#### 1. Crear cuenta en Vercel
```
https://vercel.com/signup
```
Registrarse con GitHub/GitLab/Bitbucket

#### 2. Push a Git

```bash
# Inicializar git
git init

# Agregar archivos
git add .

# Commit
git commit -m "Initial commit - CUBO Landing Page"

# Crear repo en GitHub y conectar
git remote add origin https://github.com/tu-usuario/cubo-digital.git
git branch -M main
git push -u origin main
```

#### 3. Importar en Vercel

1. Ir a [vercel.com/new](https://vercel.com/new)
2. Importar tu repositorio de GitHub
3. Vercel detectará Next.js automáticamente
4. Click en "Deploy"

**¡Listo!** Tu sitio estará en:
```
https://cubo-digital.vercel.app
```

#### 4. Dominio Personalizado

1. En Vercel Dashboard → tu proyecto → Settings → Domains
2. Agregar tu dominio (ej: `cubo.com`)
3. Seguir instrucciones DNS

**Configuración DNS típica:**
```
A Record: @ → 76.76.21.21
CNAME: www → cname.vercel-dns.com
```

### Variables de Entorno (si las necesitas)

En Vercel Dashboard → Settings → Environment Variables:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_WHATSAPP=5491112345678
```

---

## 🔷 Opción 2: Netlify

Otra excelente opción con plan gratuito generoso.

### Paso a Paso

#### 1. Crear cuenta
```
https://netlify.com
```

#### 2. Deploy

**Opción A: Desde Git**
1. New site from Git
2. Conectar repositorio
3. Build command: `npm run build`
4. Publish directory: `.next`

**Opción B: Deploy manual**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

#### 3. Dominio Personalizado
Sites → Domain Settings → Add custom domain

---

## ☁️ Opción 3: AWS Amplify

Para quien ya usa AWS.

### Deploy
```bash
npm install -g @aws-amplify/cli
amplify init
amplify add hosting
amplify publish
```

---

## 🚂 Opción 4: Railway

Simple y con plan gratuito.

### Deploy
1. Ir a [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Seleccionar repo
4. Listo

---

## 🎨 Opción 5: Render

Alternativa sólida y gratuita.

### Deploy
1. Ir a [render.com](https://render.com)
2. New Static Site
3. Conectar repositorio
4. Build command: `npm run build`
5. Publish directory: `.next`

---

## 🐳 Opción 6: Docker + VPS

Para máximo control.

### Dockerfile

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

### Build y Deploy
```bash
# Build
docker build -t cubo-digital .

# Run
docker run -p 3000:3000 cubo-digital

# Deploy a VPS
# (usar docker-compose y nginx como reverse proxy)
```

---

## 🔧 Configuraciones Post-Deploy

### 1. Google Search Console
```
https://search.google.com/search-console
```
- Agregar propiedad
- Verificar dominio
- Enviar sitemap: `https://tudominio.com/sitemap.xml`

### 2. Google Analytics
Verificar que el tracking funciona:
- Chrome DevTools → Network → buscar "google-analytics"
- Real-time reports en GA

### 3. Performance Monitoring
```
https://pagespeed.web.dev
```
Analizar tu sitio y optimizar según recomendaciones.

### 4. SSL/HTTPS
La mayoría de plataformas lo configuran automáticamente.
Verificar: `https://www.ssllabs.com/ssltest/`

---

## 📱 Testing en Producción

### Checklist Post-Deploy

- [ ] Sitio carga correctamente
- [ ] HTTPS funciona
- [ ] Todas las páginas accesibles
- [ ] Imágenes se ven
- [ ] Enlaces funcionan
- [ ] WhatsApp abre correctamente
- [ ] Forms funcionan (si los hay)
- [ ] Analytics tracking funciona
- [ ] Mobile responsive
- [ ] Performance > 85

### Tools para Testing

**Desktop:**
```bash
# Lighthouse
npm install -g lighthouse
lighthouse https://tudominio.com --view
```

**Mobile:**
- Google Mobile-Friendly Test
- BrowserStack (testing multi-dispositivo)

---

## 🔄 CI/CD - Automatic Deployments

### Con Vercel/Netlify
Se actualiza automáticamente en cada push a `main`:

```bash
git add .
git commit -m "Update: nuevo contenido"
git push
# → Deploy automático en segundos
```

### Preview Deployments
Cada Pull Request genera un preview automático:
```
https://cubo-digital-pr-123.vercel.app
```

---

## 🌍 Dominio Personalizado

### Comprar Dominio

**Registrars Recomendados:**
- [Namecheap](https://namecheap.com)
- [Google Domains](https://domains.google)
- [Cloudflare Registrar](https://cloudflare.com)
- [GoDaddy](https://godaddy.com)

**Precio promedio:** $10-15 USD/año

### Configurar DNS

#### Para Vercel:
```
A     @    76.76.21.21
CNAME www  cname.vercel-dns.com
```

#### Para Netlify:
```
A     @    75.2.60.5
CNAME www  [tu-sitio].netlify.app
```

**Propagación DNS:** Puede tomar 24-48 horas

---

## 📧 Email Personalizado

Con tu dominio, puedes tener:
```
contacto@tudominio.com
```

**Opciones:**
1. **Google Workspace** ($6/mes) - Recomendado
2. **Zoho Mail** (Gratis plan básico)
3. **Cloudflare Email Routing** (Gratis)

---

## 🔒 Seguridad

### Headers de Seguridad

Crear `next.config.ts` con headers:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

### CORS (si tienes API)
```typescript
{
  key: 'Access-Control-Allow-Origin',
  value: 'https://tudominio.com',
}
```

---

## 📊 Monitoring

### Uptime Monitoring
- [UptimeRobot](https://uptimerobot.com) - Gratis
- [Pingdom](https://pingdom.com)
- Vercel Analytics (incluido)

### Error Tracking
```bash
npm install @sentry/nextjs
```

Configurar Sentry para capturar errores en producción.

---

## 🔄 Rollback

Si algo sale mal:

### Vercel
Deployments → Find previous deployment → Promote to Production

### Git
```bash
git revert HEAD
git push
```

---

## 💰 Costos Estimados

### Opción Gratuita (inicio)
- **Hosting:** $0 (Vercel/Netlify gratis)
- **Dominio:** $12/año
- **Total:** $12/año ($1/mes)

### Opción Growth
- **Hosting:** $20/mes (Vercel Pro)
- **Dominio:** $12/año
- **Email:** $6/mes (Google Workspace)
- **Total:** ~$27/mes

### Opción Enterprise
- **Hosting:** $150/mes
- **CDN:** Incluido
- **Email:** $6/mes por usuario
- **Monitoring:** $50/mes
- **Total:** ~$200+/mes

---

## 🎯 Checklist Final Pre-Launch

- [ ] ✅ Build exitoso sin warnings
- [ ] ✅ Testing completo
- [ ] ✅ Configuraciones actualizadas
- [ ] ✅ Dominio comprado y DNS configurado
- [ ] ✅ SSL/HTTPS activo
- [ ] ✅ Google Analytics configurado
- [ ] ✅ Search Console configurado
- [ ] ✅ Email profesional configurado
- [ ] ✅ Favicon agregado
- [ ] ✅ og:image configurado
- [ ] ✅ Performance > 85
- [ ] ✅ Sitemap.xml generado
- [ ] ✅ Robots.txt configurado
- [ ] ✅ 404 page personalizada
- [ ] ✅ Backup del código

---

## 🚀 Launch Day

1. **Deploy final:** Push a production
2. **Verificar:** Todo funciona
3. **Anunciar:** Redes sociales
4. **Monitor:** Analytics primeras 24h
5. **Responder:** Feedback de usuarios

---

## 📞 Soporte Post-Launch

### Si algo falla:

1. **Revisar logs:** Vercel Dashboard → Logs
2. **Consola del navegador:** F12 → Console
3. **Rollback:** Si es crítico
4. **Fix y redeploy:** Corregir y volver a deployar

### Monitorear:
- Analytics
- Error logs
- Performance metrics
- User feedback

---

## 🎉 ¡Felicitaciones!

Tu landing page está en producción. Ahora a vender! 🛒

**Next steps:**
1. Marketing (Instagram, Facebook Ads)
2. SEO (contenido, backlinks)
3. Iteración basada en datos
4. Expandir funcionalidades (ver ROADMAP.md)

---

**Recuerda:** El deploy es solo el comienzo. La optimización continua es clave.

¡Éxito! 🚀
