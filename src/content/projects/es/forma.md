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
---

La primera prueba de FORMA fue pedir a dos agentes que dibujaran un conjunto corto de glifos, corrigieran la geometría y exportaran un TTF. El espécimen de esta página viene de esa prueba.

El trabajo inicial se concentra en el núcleo y las interfaces sin GUI. El repositorio documenta el estado de cada hito.
