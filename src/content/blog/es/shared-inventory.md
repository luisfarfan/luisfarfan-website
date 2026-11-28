---
lang: "es"
title: "Una sola unidad, varios canales"
description: "Tres casos para comprobar cuándo se compromete el stock si un comercio vende por web, WhatsApp y en el local."
date: "2026-11-28"
tags: ["commerce", "engineering", "architecture"]
featured: true
series: building-proxima
projects: [proxima]
---

En [PROXIMA](/projects/proxima/), distintos canales comparten inventario. Eso plantea una pregunta de diseño que se puede hacer sin abrir el código: si queda una unidad y llegan dos pedidos casi al mismo tiempo, ¿cuál puede confirmar la venta?

El ejemplo SQL ilustra una única unidad disponible. En un pedido con varias líneas también importa el orden en que se toman los bloqueos. Las pruebas del backend de PROXIMA comprueban que las reservas se recorren por depósito y variante al liberarlas, y que el pedido comprueba la visibilidad del catálogo una vez para el lote completo.

## Una lectura y una reserva son operaciones distintas

Que un canal muestre una unidad disponible no convierte esa lectura en una reserva. Cuando se confirma el pedido, el sistema necesita una decisión que proteja el saldo aunque dos canales lean el mismo valor. Una manera de expresar esa condición, si la reserva se lleva en una base relacional, es hacer la comprobación dentro de la propia escritura:

```sql
UPDATE inventory
SET available = available - 1
WHERE store_id = :store_id
  AND sku = :sku
  AND available > 0
RETURNING available;
```

Una fila devuelta indica que este intento pudo reservar una unidad. Si no vuelve ninguna, hay que informar que la reserva no se pudo realizar. El pedido y la reserva deben confirmarse en una frontera coherente para evitar un descuento que quede sin dueño.

## El reintento debe recuperar la decisión

Un canal puede reenviar la misma operación si se interrumpe la respuesta. El segundo intento necesita la misma identidad de operación y debe recuperar la decisión anterior antes de intentar otro descuento. Esa identidad tiene que estar acotada al comercio y al origen del pedido.

## Tres pruebas para una sola unidad

| Escenario | Qué observar |
| --- | --- |
| Dos pedidos distintos compiten por la última unidad | Solo uno obtiene la reserva. |
| El canal pierde la respuesta y reenvía el mismo pedido | Recupera el resultado anterior y el saldo queda igual. |
| Un fallo aborta la transacción | El inventario conserva la unidad y el pedido no aparece como confirmado. |

Estas pruebas sirven para preguntar qué ve cada canal y qué registro queda disponible para explicar la decisión después.
