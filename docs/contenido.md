# Añadir o editar contenido

## Guías nuevas

Las guías son archivos Markdown en `src/content/guias/`. El nombre del archivo (sin `.md`) es la URL: `mi-guia.md` se publica en `/guias/mi-guia/`.

Frontmatter obligatorio (lo valida `src/content.config.ts`):

```md
---
title: "Título de la guía"
description: "Una frase que explique qué resuelve."
minutes: 5
level: "Principiante" # Principiante | Intermedio | Avanzado
order: 11
updated: "2026-12-15"
image: "/images/guias/mi-guia.svg"
imageAlt: "Descripción breve de la imagen de portada."
categoria: "optimizar" # optimizar | reinstalar | linux
catalogo: "distros" # opcional; muestra el catálogo de distribuciones Linux
---
```

- `image` es la portada (16:9, en `public/images/`). Se usa en la tarjeta de la guía, en la cabecera de la guía y en las miniaturas de la portada. `imageAlt` describe lo que se ve. Usa una portada distinta por guía: las SVG de `public/images/guias/` siguen el estilo navy con un acento y un símbolo propios.
- Cada guía debe llevar además al menos una figura interna con Markdown, por ejemplo `![Qué muestra el diagrama](/images/diagramas/diagrama-backup.svg)` (diagramas en `public/images/diagramas/`). Colócala antes del primer `## ` para que quede dentro de la introducción y escribe un `alt` que describa el contenido, no el archivo.
- `order` controla el orden del listado y la navegación anterior/siguiente. Las guías con `order` 1 a 3 aparecen en "Empieza aquí".
- El vídeo de la guía no va en el frontmatter: se añade en `src/data/videos.ts` (`videosGuias`) usando el slug como clave. Si no hay vídeo, la guía simplemente no muestra la tarjeta.
- El mini-índice "En esta guía" se genera solo con los `##`; los bloques "Si te perdiste" usan glosario y FAQ relacionados por palabras.
- Los encabezados `##` se convierten en secciones; los bloques de código se resaltan con Shiki y se estilan en `global.css` (`.prose-guide pre`).
- Para enlazar otra guía usa la ruta con barra final: `/guias/punto-de-restauracion/`.
- Para anclas dentro de una guía añade `<a id="mi-ancla"></a>` antes del encabezado (así están hechos los perfiles).

La portada muestra las seis primeras guías por `order`; el total se genera desde la colección. El índice agrupa por `categoria`. Mantén los valores en `optimizar`, `reinstalar` o `linux`.

La ruta individual `/guias/<slug>/` requiere una sesión de estudiante. El índice `/guias/` y el resto del sitio son públicos. Cada vista válida de una guía registra el estudiante, la guía y la fecha en SQLite.

## Perfiles de ajuste

Los datos estructurados están en `src/data/perfiles.ts` y el texto largo de cada perfil en `src/content/guias/perfiles-de-ajuste.md`. Mantén sincronizados los slugs de `perfiles.ts` y los `<a id="...">` del Markdown.

## Páginas que no son Markdown

- Inicio: `src/pages/index.astro` (el contador de guías es automático; algunas cifras editoriales se escriben en el texto). El buscador de problemas usa `BuscadorProblemas.astro` y los datos de `src/data/sintomas.ts`.
- Índice de guías: `src/pages/guias/index.astro` monta la isla `ListaGuias.tsx` (búsqueda y filtros).
- Herramientas: `src/pages/herramientas/index.astro` y `[slug].astro`; los datos están en `src/data/herramientas.ts`.
- ISOs: `src/pages/isos.astro` con datos en `src/data/isos.ts`.
- Seguridad: `src/pages/seguridad.astro` (las reglas están en el array `reglas` al inicio).
- FAQ y glosario: `src/pages/faq.astro` con datos en `src/data/faq.ts`.

## Componentes que puedes reutilizar

- `Aviso.astro`: caja de aviso con variantes `info`, `safe`, `warn` y `danger`. Acompaña al icono y al texto, nunca uses solo el color.
- `VideoCard.astro`: tarjeta de vídeo con miniatura, título, canal, duración, etiqueta de idioma y enlace a YouTube en pestaña nueva. Recibe `video`, `titulo` e `id` opcional.
- `IndiceGuia.astro`: mini-índice de pasos de una guía (desplegable en móvil, fijo en escritorio).
- `SemaforoRiesgo.astro`: etiqueta de riesgo con icono y palabra. `short` quita el prefijo "Riesgo".
- `CopiarComando.tsx`: bloque de comando con botón de copiar y aviso accesible (`aria-live`). Es una isla React: úsalo con `client:visible` o `client:load`.
- `BuscadorRapido.tsx`, `ListaGuias.tsx`: islas React que se cargan una sola vez en `Base.astro` y en el índice; no las dupliques en páginas.
- `ui/button.tsx`, `ui/card.tsx`, `ui/badge.tsx`, `ui/accordion.tsx`, `ui/checkbox.tsx`: componentes shadcn/ui.

## Estilo y accesibilidad

- Los colores y radios están en `src/styles/global.css` dentro de `@theme inline`. Usa los tokens (`bg-surface`, `text-muted`, `border-line`, `text-brand-strong`, `bg-night`...) en vez de colores sueltos.
- No uses el color como único indicador: añade icono y texto.
- Todo control interactivo debe medir al menos 44 px de alto (`min-h-11`) y tener nombre accesible.
- Respeta `prefers-reduced-motion`: las animaciones nuevas deben desactivarse o reducirse con `useReducedMotion` o la media query global.
- Anima solo `transform`, `opacity`, `background-color`, `border-color` y `color`; nunca `transition: all`.

## Verificar

```bash
npm run build
npm run preview
```

Comprueba en el navegador la página nueva a 1440, 1024, 768 y 390 px de ancho, con teclado (Tab) y con movimiento reducido activado en el sistema.

## Acceso administrativo

El usuario administrador se crea al iniciar el servidor con `ADMIN_USER` y `ADMIN_PASSWORD`. En desarrollo, los valores predeterminados son `admin` y `root`; configúralos antes de exponer el servidor. El archivo de datos se selecciona con `DB_PATH`.
