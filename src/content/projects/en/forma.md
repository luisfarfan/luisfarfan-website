---
lang: en
title: FORMA
order: 30
status: pre-alpha
group: project
featured: false
category: Type design tools
description: An open-source font editor built around a Rust core that agents can operate through
  MCP.
stack:
- Rust
- MCP
- OpenType
architecture:
- name: Document
  text: The core manages glyphs, outlines, and metrics.
- name: Interfaces
  text: The CLI and MCP server expose core operations.
- name: Output
  text: The tools validate the document and export fonts.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/forma
cover: forma
---

An early FORMA test asked two agents to draw a small set of glyphs, fix the geometry, and export a TTF. The specimen on this page comes from that test.

The initial work focuses on the headless core and its interfaces. The repository documents the progress of each milestone.
