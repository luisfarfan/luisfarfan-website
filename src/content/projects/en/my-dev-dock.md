---
lang: en
title: myDevDock
order: 50
status: archived
group: project
featured: false
category: Developer tools
description: A desktop dashboard to find repositories, see their state, and open groups of projects
  in your editor.
stack:
- Tauri
- Rust
- React
- Raycast
architecture:
- name: Scanning
  text: The scanner detects repositories and monorepos in local folders.
- name: Desktop
  text: Tauri and React present Git signals, technologies, and groups.
- name: Shortcuts
  text: Groups can be opened from the app or with Raycast commands.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/my-dev-dock
cover: my-dev-dock
layout: split
---

## Returning to the same context

myDevDock groups repositories you usually open together. A group saves a set of folders and reopens them in your editor. That helps when a task crosses an API, an interface, and its documentation.

## Local discovery and repeatable commands

The app detects repositories and monorepos in registered folders. It keeps discovery separate from the action of opening a group. The group works from the desktop or Raycast. [Grouping repositories in myDevDock](/en/writing/devhub-tauri/) goes into that decision.

The public repository is archived on GitHub. Published versions are still available in the project history.
