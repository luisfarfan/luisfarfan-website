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

Se conservan las URLs y fechas originales de cinco notas históricas en cada idioma. Esta edición revisa su contenido para preservar las decisiones técnicas y retirar afirmaciones promocionales o desactualizadas. El historial del backend registra el cambio de nombre de Lucho Ecommerce a PROXIMA el 29 de abril de 2026. Ese registro confirma el cambio de nombre. El sitio público de PROXIMA y su ficha son las referencias para el alcance actual.

La portada adopta una composición personal y editorial. Las cinco referencias, el sistema tipográfico y el comportamiento de ambos temas están documentados en [DESIGN.md](../DESIGN.md).

## Arquitectura

`proxima-website` usa Astro 6, pnpm 10.28.0, Fontsource, Motion, RSS y sitemap. La web personal adopta esas convenciones en un sitio estático independiente. La preferencia de tema se aplica antes de pintar la página. Motion Mini carga al cambiar el tema si el usuario admite movimiento. Las transiciones entre documentos usan la API nativa del navegador. Las fuentes son locales. Shiki destaca el código en la compilación. Mermaid se carga en el cliente solo en artículos que incluyen diagramas, con el código como respaldo. Las rutas de detalle y los alternates se generan a partir de las colecciones. Los metadatos sociales y Schema.org se generan junto con el HTML.
