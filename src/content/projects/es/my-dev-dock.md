---
lang: es
title: myDevDock
order: 50
status: released
group: project
featured: false
category: Herramientas de desarrollo
description: Un panel de escritorio para encontrar repositorios, ver su estado y abrir grupos
  de proyectos en el editor.
stack:
- Tauri
- Rust
- React
- Raycast
architecture:
- name: Escaneo
  text: El escáner reconoce repositorios y monorepos en carpetas locales.
- name: Escritorio
  text: Tauri y React presentan señales de Git, tecnologías y grupos.
- name: Accesos
  text: Los grupos se pueden abrir desde la aplicación o con comandos de Raycast.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/my-dev-dock
cover: my-dev-dock
---

myDevDock surgió al tener que volver a abrir el mismo conjunto de repositorios cada vez que cambiaba de contexto. Los grupos guardan esa selección y la convierten en una acción que se puede repetir.
