---
lang: en
title: MOTIVE
order: 10
status: experimental
group: project
featured: false
category: Live production
description: A local recording and streaming studio for Apple Silicon, with one core shared by
  the interface, CLI, and agents.
stack:
- Rust
- GPUI
- libobs
- MCP
architecture:
- name: Native core
  text: Rust and libobs handle composition and outputs.
- name: Interface
  text: GPUI presents the scene editor, layers, and output controls.
- name: Control
  text: The interface, CLI, and MCP operate on the same production.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/motive
cover: motive
---

MOTIVE explores how to control a live production from different entry points while keeping studio state together. The scene open in the editor is the one the CLI reads or an agent edits through MCP.

The developer preview supports recording and local streaming tests. The repository explains how to build it and which workflows have been verified.
