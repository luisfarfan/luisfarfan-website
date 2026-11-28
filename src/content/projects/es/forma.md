---
lang: es
title: FORMA
order: 30
status: pre-alpha
group: project
featured: false
category: Herramientas de tipografía
description: Un editor de fuentes open source, construido alrededor de un núcleo Rust que los
  agentes pueden operar mediante MCP.
stack:
- Rust
- MCP
- OpenType
architecture:
- name: Documento
  text: El núcleo administra glifos, contornos y métricas.
- name: Interfaces
  text: La CLI y el servidor MCP exponen operaciones del núcleo.
- name: Salida
  text: Las herramientas validan el documento y exportan fuentes.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/forma
cover: forma
layout: essay
---

## De los contornos al archivo de fuente

La primera prueba de FORMA pidió a dos agentes que dibujaran un conjunto corto de glifos, corrigieran la geometría y exportaran un TTF. El espécimen de esta página viene de esa prueba.

## Elegir el núcleo antes que la interfaz

Un editor y un agente necesitan las mismas operaciones de documento. El núcleo Rust concentra esas operaciones, mientras la CLI y MCP ofrecen dos formas de ejecutarlas. Validar un contorno y poder exportar el resultado son pasos verificables sin una interfaz gráfica. El repositorio detalla el estado de los hitos.
