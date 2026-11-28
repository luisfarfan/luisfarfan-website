---
lang: "es"
title: "Qué hace verificable a un cambio de código"
description: "Tres preguntas para revisar el trabajo que produce un agente antes de integrarlo."
date: "2026-11-28"
tags: [ai, engineering, developer-tools]
format: note
series: agentic-engineering
projects: [rein]
---

Cuando un agente propone un cambio, el diff es el comienzo de la revisión. Hace falta saber qué se comprobó, con qué evidencia y qué quedó abierto. Esa distinción es el punto de partida de [REIN](/projects/rein/).

## ¿Qué comportamiento cambió?

Conviene describirlo en términos del usuario o del sistema. En un editor de escenas, por ejemplo, «se bloquea una edición hecha sobre una revisión antigua» permite escribir una comprobación más precisa que «mejoras de concurrencia».

## ¿Qué prueba distingue el resultado?

Una salida verde dice poco si la prueba también habría pasado antes del cambio. El recorrido que reproduce la condición y observa la respuesta es más informativo que una lista extensa de comandos.

## ¿Quién revisó los supuestos?

En un cambio pequeño, leer el diff y ejecutar las comprobaciones pertinentes puede bastar. Cuando la decisión afecta varios componentes o se apoya en supuestos delicados, una revisión independiente ayuda a detectar lo que quien implementó ya da por hecho.
