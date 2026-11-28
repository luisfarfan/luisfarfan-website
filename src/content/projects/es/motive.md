---
lang: es
title: MOTIVE
order: 10
status: experimental
group: project
featured: false
category: Producción en directo
description: Un estudio de grabación y streaming local para Apple Silicon, con un mismo motor
  para la interfaz, la CLI y los agentes.
stack:
- Rust
- GPUI
- libobs
- MCP
architecture:
- name: Motor nativo
  text: Rust y libobs se encargan de la composición y las salidas.
- name: Interfaz
  text: GPUI presenta el editor de escenas, capas y controles de salida.
- name: Control
  text: La interfaz, la CLI y MCP operan sobre la misma producción.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/motive
cover: motive
---

MOTIVE explora cómo controlar un directo desde distintos puntos de entrada sin dividir el estado del estudio. Una escena abierta en el editor es la misma que lee la CLI o modifica un agente mediante MCP.

La vista previa de desarrollo permite grabar y probar streaming local. El repositorio documenta cómo compilarla y qué flujos están verificados.
