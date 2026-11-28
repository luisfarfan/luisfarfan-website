# luisfarfan.me

Web personal de Luis Farfán. Astro 6 genera HTML estático en español e inglés. Usa TypeScript, pnpm y Motion. Producción está preparada para Cloudflare Workers Static Assets.

## Desarrollo

Usar Node 24 y pnpm 10.28.0 (fijado en `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
pnpm exec wrangler dev --port 4391
node scripts/smoke.mjs
```

Wrangler valida la semántica real de Cloudflare para redirecciones, 404 y cabeceras. El sitio incluye feeds en `/rss.xml` y `/en/rss.xml` y sitemap en `/sitemap-index.xml`.

## Edición

| Qué publicar | Dónde |
| --- | --- |
| Caso de producto o laboratorio | `src/content/projects/{es,en}/<slug>.md` |
| Artículo | `src/content/blog/{es,en}/<slug>.md` |
| Versión pública o avance | `src/content/updates/{es,en}/<slug>.md` |
| Home, páginas editoriales, Ahora y Sobre mí | `src/content/views/{es,en}/` |
| Registro de capturas, pósteres y videos | `src/content/media.json`, archivos en `public/media/` |
| Contacto, perfiles y textos de interfaz | `src/config/identity.ts` |

El esquema vive en `src/content.config.ts`. Usa el mismo slug para traducciones, la ruta inglesa lleva prefijo `/en/`. Una entrada publicada en un solo idioma conserva su URL y el selector lleva al inicio del otro idioma. El HTML declara alternates solo si existe la traducción. En proyectos, usa `group: lab` para entradas exclusivas del laboratorio y `featured: true` en un único proyecto por idioma. Usa `cover` únicamente para una imagen, y `media` para la galería. El changelog asocia sus entradas con el slug de un proyecto. Las fechas representan publicación o avance documentado y se formatean en UTC. Conserva las notas históricas con `archive: true`. Las URLs antiguas `/blog/` y `/en/blog/` redirigen al nuevo archivo.

Para fuentes, decisiones de diseño e infraestructura, consulta [decisiones](docs/decisiones.md) y [despliegue](docs/despliegue.md).

### Edición editorial

- **Fotografía de portada.** Agrega un WebP o JPEG a `public/media/`. Regístralo como imagen en `src/content/media.json` con sus dimensiones y texto alternativo por idioma, y usa su ID en `portrait` en los dos `home.md`. La foto comparte el encuadre del placeholder y se recorta al centro.
- **Casos de proyecto.** El campo `layout` admite `feature` para una captura principal a todo ancho, `split` para una narrativa junto a su primer video o captura y `essay` para comenzar por el texto. Las capturas y el estado se gestionan desde las colecciones.
- **Escritura.** Los temas se definen en `src/config/topics.ts` y se referencian por ID en `tags`. Astro genera las páginas por tema. Marca el contenido histórico con `archive: true`. La fecha conserva el día de publicación original.
- **Contenido técnico.** Usa bloques de código Markdown con nombre de lenguaje para Shiki. Los bloques `mermaid` se muestran como diagramas en el navegador y conservan el código fuente. Usa `accTitle` y `accDescr` al escribir el diagrama. Markdown admite tablas e imágenes. El campo `media` admite IDs de imágenes y videos para contenido registrado.
