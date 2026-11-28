---
lang: es
title: PROXIMA
order: 0
status: launch
group: project
featured: true
category: Infraestructura para comercios
description: Un mismo sistema para vender por WhatsApp, en la web y en el local, con inventario
  compartido y facturación electrónica para Perú.
stack:
- FastAPI
- PostgreSQL
- Astro
- TypeScript
architecture:
- name: Canales de venta
  text: La tienda web, el punto de venta y WhatsApp son entradas distintas a la misma operación.
- name: Operación
  text: Catálogo, pedidos y stock se administran desde un espacio común.
- name: Comprobantes
  text: La emisión de comprobantes electrónicos se conecta con el flujo del pedido.
media: []
links:
- name: proxima.pe
  url: https://proxima.pe/
cover: proxima
layout: feature
---

## Un inventario que cruza canales

En un comercio, una venta hecha por WhatsApp cambia lo que se puede vender en el local o mostrar en la tienda. PROXIMA conecta esos canales con una operación de catálogo, pedidos, stock y comprobantes electrónicos para Perú.

## Decisión de producto

El recorrido parte del catálogo que ya tiene el comercio. La tienda, el punto de venta y WhatsApp presentan recorridos distintos, con el mismo inventario de referencia. Eso permite pensar una venta como una operación completa, desde la selección de productos hasta su comprobante.

## Qué estoy preparando

El foco del prelanzamiento está en recorrer ese flujo completo. Una parte del trabajo es distinguir lo que el canal puede mostrar de lo que ya quedó confirmado en el pedido. Describí el problema de la última unidad en [Una sola unidad, varios canales](/writing/shared-inventory/).

[Ver 214store, tienda de demostración](https://214store.proxima.pe/)
