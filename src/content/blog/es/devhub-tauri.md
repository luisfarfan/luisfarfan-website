---
lang: "es"
title: "Agrupar repositorios en myDevDock"
description: "Cómo modelar un conjunto local de proyectos que puedes volver a abrir desde el escritorio o Raycast."
date: "2026-04-22"
tags: ["engineering", "developer-tools"]
archive: true
repositories: [{"name": "myDevDock", "url": "https://github.com/luisfarfan/my-dev-dock"}]
media: ["my-dev-dock"]
series: open-source
projects: [my-dev-dock]
---

Cuando un flujo de trabajo cruza varios repositorios, abrir uno por uno obliga a reconstruir el contexto cada vez. En [myDevDock](/projects/my-dev-dock/), un grupo guarda esa selección. Es un acceso a las carpetas que ya existen en tu máquina.

## Descubrir y abrir son dos tareas distintas

El escáner de repositorios identifica carpetas de proyecto y reconoce monorepos. El grupo conserva una selección explícita, así una nueva carpeta encontrada en el escaneo no altera lo que abres todos los días.

## El grupo como comando local

La aplicación está hecha con Tauri y React. El mismo grupo puede abrirse desde la aplicación o convertirse en un Script Command de Raycast. El README del proyecto muestra ambos recorridos con capturas.
