---
lang: es
title: myDevDock
order: 50
status: archived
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
layout: split
---

## Volver al mismo contexto

myDevDock agrupa repositorios que sueles abrir juntos. Un grupo guarda una selección de carpetas y la vuelve a abrir en tu editor. Es útil cuando una tarea cruza una API, una interfaz y su documentación.

## Descubrimiento local y accesos repetibles

La aplicación detecta repositorios y monorepos en las carpetas registradas. Mantiene separadas la detección y la acción de abrir un grupo. El grupo funciona desde el escritorio o desde Raycast. La nota [Agrupar repositorios en myDevDock](/writing/devhub-tauri/) entra en esa decisión.

El repositorio público está archivado en GitHub. Las versiones publicadas siguen disponibles en el historial del proyecto.
