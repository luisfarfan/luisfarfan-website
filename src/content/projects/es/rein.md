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
layout: essay
---

## Una decisión de ingeniería que se puede revisar

REIN parte de una pregunta: ¿qué evidencia necesito antes de aceptar un cambio escrito con un agente? Empieza en la misma sesión de Claude Code o Codex. Orca entra cuando hay varias tareas que realmente necesitan coordinación.

## La escala del cambio dicta las comprobaciones

Un ajuste localizado puede comprobarse con el diff y una prueba. Un cambio que cruza componentes puede necesitar una segunda lectura de los supuestos. El repositorio incluye ejemplos de cómo aplicar diferentes controles. La nota [Qué hace verificable a un cambio de código](/writing/verifiable-code-changes/) explica el criterio detrás de esas decisiones.
