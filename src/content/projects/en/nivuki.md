---
lang: en
title: NIVUKI
order: 40
status: prototype
group: project
featured: false
category: Simulation and 3D worlds
description: A prototype for vertical 3D livestream worlds where the audience can take part in
  the scene.
stack:
- Three.js
- TypeScript
- Godot
- GDScript
architecture:
- name: 3D world
  text: NIVUKI WORLDS simulates customers, orders, and celebrations in the scene.
- name: Events
  text: The demo uses local events. Platform adapters are future work.
- name: Native branch
  text: Little Burger Club explores an autonomous kitchen in Godot.
media:
- nivuki-demo
links: []
cover: nivuki
layout: split
---

## Designing a scene that stays alive

NIVUKI WORLDS takes place in La Brasita, a virtual anticucho stand. Vivi prepares orders, the queue moves, and the scene stays active between interactions. The vertical composition gives the stand and the action in the foreground room to breathe.

## Keeping world state separate from stream events

The simulation needs to keep working between orders and reactions. In the demo, those events are local. Platform adapters are future work. The video shows NIVUKI WORLDS. Little Burger Club is a separate line of work with its own native simulation in Godot.
