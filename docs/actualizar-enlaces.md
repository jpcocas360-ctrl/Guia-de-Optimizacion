# Actualizar enlaces y datos verificados

Todos los enlaces externos, comandos, licencias y fechas de comprobación viven en `src/data/`. No los escribas directamente en las páginas.

## Vídeos: `src/data/videos.ts`, `herramientas.ts`, `distros.ts`

- `videosGuias` mapea el id de cada guía (nombre del `.md`) a su vídeo. `videosSecciones` guarda los de ISOs y Seguridad (claves `isos` y `seguridad`). Las herramientas y distros llevan su `video` dentro de su propio objeto en `herramientas.ts` y `distros.ts`.
- Forma de un vídeo (`VideoInfo`): `url`, `title`, `channel`, `lang` (`es` o `en`), `duration` (texto visible, p. ej. `12:40`) y `note` opcional. Para crearlo usa el helper `v()` de `videos.ts`, que deriva la miniatura del id de YouTube.
- La miniatura se descarga de `https://i.ytimg.com/vi/<id>/maxresdefault.jpg` y se guarda como `public/images/videos/<id>.jpg`. Si el vídeo no tiene `maxresdefault`, usa `hqdefault.jpg` y actualiza `thumb`.
- Antes de publicar un vídeo, comprueba que sigue disponible con `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json` (debe responder 200 y devolver el título). Un vídeo caído se sustituye cambiando `url`, `title`, `channel`, `duration`, `lang`, `note` y la miniatura; el resto del sitio se actualiza solo.
- Prioriza vídeos en español; si solo hay en inglés, pon `lang: 'en'` (la tarjeta muestra la etiqueta "En inglés") y explica en `note` si hace falta.
- No uses iframes de YouTube: `VideoCard.astro` muestra la miniatura y abre YouTube en una pestaña nueva (`rel="noopener noreferrer"`).

## Distribuciones Linux: `src/data/distros.ts`

- `sitio` y `descarga` deben apuntar a páginas oficiales de cada proyecto. Mantén enlaces a páginas de descarga estables, no a mirrors ni a archivos versionados.
- No fijes números de versión salvo que también añadas una fecha de verificación. Las tarjetas indican al lector que confirme la versión y los requisitos en el sitio oficial.
- Las tarjetas del catálogo Linux usan logos y vistas de fuentes oficiales o de marcas asociadas, guardados en `public/images/distros/`. Los logos y marcas pertenecen a sus respectivos proyectos.
- `video` (opcional) es el vídeo de presentación de la distro; se muestra con un botón "Ver vídeo" en la tarjeta y en el catálogo. Las tarjetas tienen el ancla `#distro-<id>`.
- En la guía `/guias/elige-tu-distribucion-linux/`, el componente `CatalogoDistros.astro` presenta estos datos.

## Herramientas: `src/data/herramientas.ts`

Cada herramienta es un objeto de `herramientas[]`:

- `web`, `repo`, `releases`, `docs`: enlaces oficiales. `repo`, `releases` y `docs` son opcionales; `releases` apunta a GitHub Releases.
- `install`: métodos de instalación. Cada uno tiene `label`, `code` (el texto que se copia) y `note` opcional.
- `os`, `osLabel`, `ease`, `risk`, `license`, `freeText`: datos de la tabla comparativa y de la ficha.
- `undo`, `caution`, `bestFor`, `whatItDoes`: texto de la ficha.
- `image` y `imageAlt`: captura principal (se muestra en la tarjeta, la tabla y la cabecera de la ficha). `imageFit: 'contain'` sirve para capturas verticales como la de PC Manager; por defecto se recorta a 16:9 con `cover`.
- `gallery`: capturas opcionales de la ficha (`src`, `alt` y `caption` opcional).
- `video`: enlace de YouTube (`url`, `title`, `channel`, `lang` (`es` o `en`), `duration`, `thumb` y `note` opcional). La miniatura se guarda en `public/images/videos/<id-de-YouTube>.jpg` (se descarga de `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`).
- `verifiedOn`: fecha de última comprobación (formato `DD/MM/AAAA`). Actualízala cuando revises los enlaces.

Las imágenes viven en `public/images/`: `herramientas/` (capturas oficiales), `videos/` (miniaturas de YouTube), `guias/` (portadas SVG de las guías), `diagramas/` (figuras internas de las guías), `distros/` (logos y vistas del catálogo Linux) y `seguridad.svg`, `faq.svg`. Si cambias una captura, mantén el mismo nombre o actualiza la ruta en `herramientas.ts` y en el frontmatter de la guía que la use como portada.

Si añades una herramienta nueva, también se actualizan solas la tabla comparativa, el filtro y las rutas `/herramientas/<slug>/`. Revisa el bloque `rows` de `src/pages/herramientas/index.astro` para la columna "Ideal para".

## ISOs: `src/data/isos.ts`

- `enlacesIso`: archive.org del proyecto, lista de descargas, GitHub de Tiny11 Builder, ISO oficial de Microsoft, Rufus, Ventoy y VirtualBox.
- `isosNtdev` e `isosArm64`: nombre visible, archivo exacto, tamaño, fecha, riesgo y etiqueta. El enlace de descarga se construye como `archiveDownload + archivo`.
- `pasosIso`: los seis pasos de la guía visual de la página de ISOs.

Los enlaces a archivos concretos de archive.org cambian cuando el autor publica una versión nueva. Comprueba la lista en `https://archive.org/download/tiny11_25H2/` y actualiza nombres, tamaños y fechas.

No publiques hashes que no aparezcan en la web o el repositorio oficial del autor.

## Perfiles: `src/data/perfiles.ts`

Ajusta `ajustes`, `evitar`, `tools` y `risk`. Los enlaces de la portada hacia los perfiles usan el helper `anclaPerfil()` de `src/pages/index.astro`, que traduce el perfil a su ancla dentro de `src/content/guias/perfiles-de-ajuste.md` (`#pc-lento-o-con-disco-duro`, `#bateria-en-portatil`, `#equipo-para-estudiar`...). Si cambias un `<a id="...">` en el Markdown, actualiza `anclaPerfil()`.

## Buscador e índice: `src/lib/indice.ts`

- `src/pages/indice.json.ts` genera en el build `indice.json` con guías, herramientas, distros, perfiles, glosario, FAQ y secciones. El buscador (`BuscadorRapido.tsx`) lo carga al abrirse y usa las funciones de `src/lib/indice.ts`; no hay servicio externo.
- `src/data/sintomas.ts`: chips de la portada ("PC lento", "Wi-Fi", etc.). Cada síntoma lleva `href` con una ruta y ancla real del sitio; compruébala si mueves encabezados.
- `src/data/palabras-clave.ts`: sinónimos por slug de guía (p. ej. "memoria" → "RAM"). Añade términos cuando un problema real no aparezca en las pruebas del buscador.
- Las entradas con vídeo llevan el indicador `video` en el índice; se calcula automáticamente desde `videosGuias`, `videosSecciones` y los vídeos de herramientas y distros.
- Las guías publican su mini-índice de pasos a partir de los encabezados `##`; no requiere datos extra. Los bloques "Si te perdiste" relacionan glosario y FAQ por coincidencia de palabras.

## FAQ y glosario: `src/data/faq.ts`

Listas `faq` (pregunta y respuesta) y `glosario` (término y definición). Se renderizan en `/faq/`.

## Comprobación después de cambiar enlaces

1. `npm run build` debe terminar sin errores.
2. Revisa que las rutas internas sigan resolviendo (la barra final importa: `/guias/.../`).
3. Actualiza `verifiedOn` y la fecha de "Enlaces verificados" en `src/layouts/Base.astro` si hace falta.

## Login y servidor

Solo las rutas individuales `/guias/<slug>/` requieren iniciar sesión como estudiante; el índice y el resto del sitio son públicos. `/admin` requiere rol de administrador. Define `ADMIN_USER`, `ADMIN_PASSWORD` y, opcionalmente, `DB_PATH` antes de publicar. En desarrollo se usan `admin` y `root`; no publiques el servidor con credenciales predeterminadas. La app requiere servidor Node con SQLite y se inicia con `npm start` después de `npm run build`.

## Publicación

Antes de publicar, cambia `site` en `astro.config.mjs` por el dominio real. Las URLs canónicas y Open Graph se generan a partir de ese valor.
