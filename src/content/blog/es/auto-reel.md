---
lang: "es"
title: "Separar generación y render en Auto-reel"
description: "Un repaso de las fronteras entre la interfaz, el trabajo en segundo plano y el render de video."
date: "2026-04-26"
tags: ["architecture", "ai"]
archive: true
repositories: [{"name": "Auto-reel", "url": "https://github.com/luisfarfan/auto-reel"}]
series: deep-dives
---

Auto-reel extiende [MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2) con una interfaz web y un flujo de video que incluye Remotion. El repositorio muestra una separación entre preparar el material y renderizarlo.

## Qué cruza cada frontera

| Parte | Responsabilidad |
| --- | --- |
| Dashboard | Configurar el trabajo y consultar el progreso. |
| API y workers | Preparar insumos como guion, voz y material visual. |
| Remotion | Componer esos insumos como video. |

Esas fronteras permiten razonar sobre fallos distintos. Si falla el render, los insumos ya preparados pueden seguir sirviendo. Si el problema está en el guion o el audio, repetir el render con los mismos archivos no lo corrige.

## Hasta dónde llega la evidencia

El repositorio documenta el flujo y sus componentes. El costo y el tiempo de una ejecución dependen de los modelos, proveedores y recursos usados en esa instalación.
