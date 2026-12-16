# Optimiza Windows

Sitio educativo en español con guías paso a paso para optimizar Windows 10 y 11, reinstalar Windows desde fuentes oficiales y empezar con Linux. Está pensado para personas con pocos conocimientos técnicos.

## Qué contiene

- **Inicio**: buscador instantáneo de problemas (atajo `Ctrl/Cmd+K` o `/`), síntomas frecuentes con miniatura, plan de optimización interactivo de 4 pasos (se guarda en `localStorage`), tres pasos iniciales, perfiles de ajuste, capturas de las herramientas, ISOs y guías con miniatura.
- **Herramientas**: tabla comparativa, filtro por Windows 10/11 (isla React) y una ficha por herramienta con capturas, vídeo de YouTube, comandos copiables, riesgos y cómo deshacer.
- **Guías**: 21 guías en Markdown, agrupadas en Optimizar Windows 10/11, Reinstalar Windows e Instalar Linux. El índice `/guias/` permite buscar y filtrar sin iniciar sesión; cada guía tiene portada propia, figura interna, mini-índice de pasos, vídeo enlazado y preguntas relacionadas. La guía de distribuciones compara ocho opciones y enlaza a las páginas oficiales de descarga.
- **ISOs**: riesgos, pasos con Tiny11 Builder desde la ISO oficial de Microsoft, enlaces a tiny11 de NTDEV en archive.org, verificación SHA-256 y vídeo de apoyo.
- **Seguridad y recuperación**, **Preguntas frecuentes y glosario**.

El buscador y el índice usan un `indice.json` generado en el build (`src/lib/indice.ts`), sin servicios externos ni cookies. Los vídeos se muestran como tarjetas con miniatura y se abren en YouTube en una pestaña nueva.

El sitio usa un servidor Node.js y SQLite para el inicio de sesión de estudiantes, el registro de accesos a guías y el panel administrativo. No se alojan ISOs ni enlaces a descargas de terceros. El inicio, las herramientas, las ISOs, seguridad, preguntas frecuentes y el índice de guías son públicos; el contenido de cada guía requiere sesión de estudiante.

## Tecnologías

- [Astro](https://astro.build) 5 (salida estática) con content collections y rutas SSR para login, admin y guías
- Tailwind CSS v4 (`@tailwindcss/vite`, tokens con `@theme inline`)
- Islas React 19 puntuales: Radix UI, shadcn/ui (button, card, badge, checkbox, accordion) y Motion
- Node.js standalone + SQLite para sesiones de estudiante y panel administrativo
- Fuentes autoalojadas con Fontsource: Space Grotesk Variable e IBM Plex Mono

## Cómo ejecutarlo en local

Requisitos: Node.js 22 o superior (probado con Node 26) y npm.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/ y el servidor Node
npm run preview    # sirve una vista previa
npm start          # inicia el servidor standalone de producción
```

El administrador de desarrollo se configura con `ADMIN_USER` y `ADMIN_PASSWORD` (por defecto `admin` / `root`). Configura credenciales propias antes de exponer el servidor y usa `DB_PATH` para elegir la ubicación persistente de SQLite. El acceso de estudiante valida que el CI y el correo tengan un formato institucional permitido, pero esa comprobación no sustituye una autenticación real de Unifranz.

## Estructura

```
src/
  components/        componentes Astro y islas React (.tsx)
  components/ui/     componentes shadcn/ui
  content/guias/     guías en Markdown
  data/              herramientas, perfiles, distros, isos, faq, glosario, vídeos, síntomas y palabras clave
  layouts/Base.astro cabecera, navegación, pie y metas (monta el buscador)
  lib/indice.ts      normalización, puntuación y búsqueda del índice
  lib/utils.ts       helper cn() de shadcn
  pages/             rutas públicas, indice.json, login, guías protegidas y panel admin
  styles/global.css  Tailwind v4, tokens y estilos de las guías
public/
  favicon.svg
  images/            capturas de herramientas, portadas (guias/), diagramas, miniaturas de vídeos y distros
docs/                guías de mantenimiento
```

## Mantenimiento

- [docs/actualizar-enlaces.md](docs/actualizar-enlaces.md): dónde cambiar enlaces oficiales, versiones y datos verificados.
- [docs/contenido.md](docs/contenido.md): cómo añadir o editar guías, perfiles, FAQ y términos del glosario.
- El catálogo Linux vive en `src/data/distros.ts`; las imágenes de las tarjetas (logos y vistas) están en `public/images/distros/` y proceden de fuentes oficiales o de marcas asociadas.

## Despliegue

Las páginas públicas se prerenderizan en `dist/`, pero el login, el panel de administración y las guías requieren el servidor Node standalone y SQLite. Por eso, publica el proyecto en un host que ejecute Node; GitHub Pages y otros hosts solo estáticos no pueden atender esas rutas. Después de `npm run build`, inicia con `npm start`. Antes de publicar, cambia `site` en `astro.config.mjs` por tu dominio real (ahora es `https://optimizawindows.example`) y configura credenciales propias.

## Aviso

Sitio independiente sin afiliación con Microsoft. Windows es una marca registrada de Microsoft Corporation. Las herramientas enlazadas son proyectos de terceros; consulta su licencia y su documentación oficial.
"# Guia-de-Optimizacion" 
