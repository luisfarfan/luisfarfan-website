# Investigación y decisiones

Los metadatos de 215 repositorios de GitHub orientaron la selección. Para los candidatos principales se contrastaron README, tags, releases, material visual y documentación de los checkouts disponibles. El CV privado se usó para comprobar empresas, roles y períodos. La trayectoria resume esos datos sin reproducir el documento. El correo profesional y LinkedIn proceden de la web anterior.

| Tema | Evidencia utilizada |
| --- | --- |
| PROXIMA | [Sitio público](https://proxima.pe/), [214store](https://214store.proxima.pe/), checkout de `proxima-website` y documentación de arquitectura |
| MOTIVE | [README](https://github.com/luisfarfan/motive), captura del editor nativo y checkpoint del 18 de noviembre |
| REIN | [README](https://github.com/luisfarfan/rein-agentic-kit), [tag v2.1.2](https://github.com/luisfarfan/rein-agentic-kit/tree/rein--v2.1.2) |
| FORMA | [README](https://github.com/luisfarfan/forma), espécimen renderizado en la verificación del núcleo |
| NIVUKI | README de NIVUKI WORLDS y Little Burger Club, fotograma y extracto mudo de la demo de NIVUKI WORLDS |
| myDevDock | [Repositorio y captura](https://github.com/luisfarfan/my-dev-dock), [releases](https://github.com/luisfarfan/my-dev-dock/releases) |
| Rumia | [README y límites del experimento](https://github.com/luisfarfan/rumia) |

Se conservan cinco entradas en dos idiomas como archivo histórico. PROXIMA se presenta en preparación para el lanzamiento. REIN figura como código abierto. MOTIVE, FORMA y NIVUKI tienen estados de madurez distintos. Se publican solo enlaces y capturas aptos para visitantes externos.

## Diseño

- [Guillermo Rauch](https://rauchg.com/) usa un índice cronológico que da peso al título de cada texto. El mismo principio organiza Escritura y Changelog.
- [Maggie Appleton](https://maggieappleton.com/) distingue los formatos por cómo evolucionan. Eso inspiró la relación entre Escritura, Lab y Ahora.
- [Rauno Freiberg](https://rauno.me/) establece una identidad con una introducción breve. La portada usa el nombre, dos familias en contraste y una firma geométrica.

El proyecto usa el registro de marca de Impeccable. El hero lleva un monograma propio porque el avatar público de GitHub es un identicon. Le sigue la evidencia visual del producto principal. El catálogo usa filas tipográficas para que sea fácil comparar descripción y estado.

## Arquitectura

`proxima-website` usa Astro 6, pnpm 10.28.0, Fontsource, Motion, RSS y sitemap. La web personal adopta esas convenciones en un sitio estático independiente. La portada carga Motion Mini si el usuario admite movimiento. El menú es HTML nativo con mejoras de teclado y puntero. Las fuentes son locales. Las rutas de detalle y los alternates se generan a partir de las colecciones. Los metadatos sociales y Schema.org se generan junto con el HTML.
