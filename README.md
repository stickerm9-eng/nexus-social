# Nexus Social 🌐

Tu red social construida con React + Vite.

## 🚀 Cómo desplegar en Vercel

### Opción 1 — GitHub + Vercel (recomendado)

1. Sube este proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/TU_USUARIO/nexus-social.git
   git push -u origin main
   ```

2. Ve a [vercel.com](https://vercel.com) → **Add New Project**
3. Importa tu repositorio de GitHub
4. Vercel detecta Vite automáticamente ✅
5. Click en **Deploy** → en 2 minutos tienes tu URL pública 🎉

### Opción 2 — Vercel CLI

```bash
npm install -g vercel
vercel
```

## 💻 Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## 🏗️ Build para producción

```bash
npm run build
```

Los archivos quedan en la carpeta `dist/`.
