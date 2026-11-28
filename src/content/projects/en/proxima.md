---
lang: en
title: PROXIMA
order: 0
status: launch
group: project
featured: true
category: Commerce infrastructure
description: One system to sell on WhatsApp, online, and in person, with shared inventory and
  electronic invoicing for Peru.
stack:
- FastAPI
- PostgreSQL
- Astro
- TypeScript
architecture:
- name: Sales channels
  text: The storefront, point of sale, and WhatsApp are distinct entry points into the same operation.
- name: Operations
  text: Catalog, orders, and stock are managed from one workspace.
- name: Invoicing
  text: Electronic invoicing connects to the order workflow.
media: []
links:
- name: proxima.pe
  url: https://proxima.pe/
cover: proxima
layout: feature
---

## Inventory across sales channels

A sale made on WhatsApp changes what a merchant can sell in person or list on the storefront. PROXIMA connects these channels to one operation for catalog, orders, inventory, and electronic invoicing in Peru.

## A product decision

The workflow starts with the catalog the merchant already has. The storefront, point of sale, and WhatsApp have different journeys and use the same inventory reference. This makes it possible to treat a sale as one operation, from product selection to the invoice.

## What I’m working on

The pre-launch focus is to walk through that full journey. Part of the work is distinguishing what a channel can display from what has already been confirmed in an order. I described the last-unit problem in [One unit, several sales channels](/en/writing/shared-inventory/).

[Visit 214store, the demo storefront](https://214store.proxima.pe/)
