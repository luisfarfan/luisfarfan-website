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
layout: essay
---

## From outlines to a font file

An early FORMA test asked two agents to draw a short set of glyphs, correct their geometry, and export a TTF. The specimen on this page comes from that test.

## Starting with the core

An editor and an agent need the same document operations. The Rust core owns those operations, while the CLI and MCP offer two ways to run them. Validating an outline and exporting the result are steps that can be checked without a GUI. The repository tracks each milestone.
