---
lang: en
title: myDevDock
order: 50
status: released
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
---

myDevDock grew out of reopening the same set of repositories whenever I changed contexts. Groups save that selection and turn it into a repeatable action.
