---
lang: es
title: REIN
order: 20
status: open-source
group: project
featured: false
category: Ingeniería con agentes
description: Un flujo abierto para convertir una petición de código en un cambio que se pueda
  verificar.
stack:
- Python
- Claude Code
- Codex
- Orca
architecture:
- name: Inspección
  text: La sesión empieza por el código y los checks relevantes.
- name: Ejecución
  text: El trabajo corre en la sesión actual o se delega con Orca cuando hay tareas que coordinar.
- name: Verificación
  text: Los checks y la revisión independiente aportan evidencia al cierre.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rein-agentic-kit
---

REIN parte de una pregunta práctica: ¿qué evidencia necesito antes de aceptar un cambio escrito con un agente? El repositorio muestra distintos recorridos según el alcance y ejemplos para probar los controles por separado.

El flujo funciona con Claude Code y Codex. La documentación distingue la ejecución local de los casos donde conviene coordinar workers de Orca.
