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
layout: split
---

## Una producción, tres formas de controlarla

La escena abierta en el editor es la misma que lee la CLI o modifica un agente mediante MCP. El núcleo contiene el estado de la producción. La interfaz lo presenta y traduce las acciones del operador en operaciones del mismo motor.

## El desafío de editar durante un directo

Si un comando actúa sobre una revisión anterior de la escena, puede deshacer el trabajo que el operador acaba de hacer. MOTIVE prueba controles para rechazar operaciones obsoletas y mantener separadas la edición y las salidas. La captura muestra el editor nativo con una fuente de prueba.

La vista previa de desarrollo permite grabar y probar streaming local. El repositorio explica cómo compilarla y qué recorridos se han verificado.
