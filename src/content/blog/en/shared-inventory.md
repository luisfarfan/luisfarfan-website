---
lang: "en"
title: "One unit, several sales channels"
description: "Three cases for testing when stock is committed across a storefront, WhatsApp, and in-person sales."
date: "2026-11-28"
tags: ["commerce", "engineering", "architecture"]
featured: true
series: building-proxima
projects: [proxima]
---

In [PROXIMA](/en/projects/proxima/), different sales channels share inventory. That raises a design question you can ask without opening the code: if there is one unit left and two orders arrive almost together, which sale can be confirmed?

The SQL example models a single available unit. With multiple order lines, lock order also matters. PROXIMA’s backend tests check that reservations are released in warehouse and variant order, and that an order checks storefront visibility once for the entire batch.

## A read and a reservation are different operations

Showing one unit in stock does not make that read a reservation. At confirmation time, the system needs a decision that protects the balance even if two channels read the same quantity. In a relational database, one way to express that condition is to make the check part of the write:

```sql
UPDATE inventory
SET available = available - 1
WHERE store_id = :store_id
  AND sku = :sku
  AND available > 0
RETURNING available;
```

A returned row indicates that this attempt reserved a unit. If no row comes back, the reservation could not be made. Confirming the order and the reservation within a coherent boundary avoids a decrement with no order to account for it.

## A retry needs the original decision

A channel may submit the same operation again after a lost response. The retry needs the same operation identity and must retrieve the earlier decision before trying to decrement stock again. That identity needs to be scoped to the merchant and the order source.

## Three tests with one unit left

| Scenario | What to observe |
| --- | --- |
| Two distinct orders compete for the last unit | Only one gets the reservation. |
| The channel loses the response and repeats an order | It retrieves the previous result and the balance stays the same. |
| An error aborts the transaction | The unit stays available and the order is not marked confirmed. |

These tests tell you what each channel sees and which record can explain the decision later.
