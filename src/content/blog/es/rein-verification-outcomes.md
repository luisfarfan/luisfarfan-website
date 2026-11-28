---
lang: es
title: "Distinguir un test fallido de uno que nunca arrancó"
description: "Un recorrido reproducible por las comprobaciones de REIN para separar fallos del código, del entorno y de tiempo de ejecución."
date: "2026-11-28"
tags: [engineering, developer-tools, ai]
format: tutorial
series: agentic-engineering
projects: [rein]
repositories: [{name: "REIN en GitHub", url: "https://github.com/luisfarfan/rein-agentic-kit"}]
---

Cuando un test devuelve un código distinto de cero, el siguiente paso depende de qué llegó a ejecutarse. Una aserción fallida apunta al comportamiento del código. Un comando ausente apunta al entorno. En [REIN](/projects/rein/), esa distinción se conserva en el resultado que recibe quien revisa el cambio.

## Ejecutar las comprobaciones del repositorio

Desde una copia del repositorio público, ejecuta las pruebas del módulo de verificación. El comando usa `unittest` y coincide con la configuración de REIN para un módulo individual.

```sh
git clone https://github.com/luisfarfan/rein-agentic-kit.git
cd rein-agentic-kit
git checkout 1406c03bab627ff7a5ba8e07dc64c144048189ae
python3 -m unittest tests.test_verify_commands -v
```

En el [código de verificación](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/plugins/rein/lib/verify.py), los códigos 126 y 127 indican que el comando no se pudo invocar. Un timeout tiene su propio resultado. Si el proceso termina con otro código distinto de cero, la salida permite distinguir algunos fallos de configuración de errores reportados por el test.

## Leer las señales que deja el comando

```mermaid
flowchart LR
  accTitle: Señales recogidas al verificar un comando
  accDescr: El ejecutor informa si el comando arrancó, si terminó y qué evidencia de fallo dejó.
  A["Comando configurado"] --> B["Ejecutor"]
  B --> C["Código de salida"]
  B --> D["Primeras líneas de salida"]
  B --> E["Tiempo agotado"]
  C --> F["Resultado de verificación"]
  D --> F
  E --> F
```

Un wrapper como `npm run` puede arrancar correctamente y devolver un código ordinario de error porque el script solicitado no existe. Por eso REIN inspecciona también mensajes conocidos, como `missing script:`. La heurística depende de esos mensajes. Si un wrapper imprime un texto nuevo, el código de salida por sí solo puede quedar ambiguo.

## Qué acredita cada comando

`rein verify` comprueba si los comandos configurados pueden ejecutarse. Para decidir si las comprobaciones de un cambio pasaron, el [README de REIN](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/README.md) documenta los resultados de `rein gate`: 0 si pasan, 1 si fallan y 126 si el resultado no puede verificarse.
