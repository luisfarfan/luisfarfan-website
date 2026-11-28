---
lang: "es"
title: "FuZo y el registro de un partido amateur"
description: "Qué cambia al modelar la convocatoria, el marcador y la tabla como partes de un mismo partido."
date: "2026-04-18"
tags: ["product", "architecture"]
archive: true
format: experiment
---

FuZo exploraba un problema del fútbol amateur: la convocatoria puede quedar en un grupo de chat y el resultado en otro. Si el grupo quiere saber cómo le fue durante la temporada, tiene que reconstruir los partidos antes de poder sumar nada.

## Qué conviene guardar

Una convocatoria, un partido disputado y un resultado confirmado tienen significados distintos. El marcador alimenta la tabla cuando queda confirmado. La asistencia y el rendimiento histórico salen de esos registros con reglas que puedan explicarse al equipo.

## Qué probar primero

Un caso útil para un prototipo es corregir un marcador tras la confirmación. La corrección tiene que verse en el historial y en la tabla. Las ideas de gamificación y análisis que aparecían en la nota original dependían de tener primero ese registro.
