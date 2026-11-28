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
layout: split
---

## One production, three ways to control it

The scene open in the editor is the one the CLI reads or an agent edits through MCP. The core owns production state. The interface reflects it and turns operator actions into operations against the same engine.

## The challenge of editing during a stream

A command against an earlier scene revision can undo an operator’s latest change. MOTIVE tests controls that reject stale operations and separate editing from outputs. The capture shows the native editor with a test source.

The developer preview supports local recording and streaming tests. The repository explains how to build it and which workflows are verified.
