---
lang: "en"
title: "Grouping repositories in myDevDock"
description: "How to model a local set of projects you can reopen from the desktop or Raycast."
date: "2026-04-22"
tags: ["engineering", "developer-tools"]
archive: true
repositories: [{"name": "myDevDock", "url": "https://github.com/luisfarfan/my-dev-dock"}]
media: ["my-dev-dock"]
series: open-source
projects: [my-dev-dock]
---

When a workflow crosses several repositories, opening them one by one means rebuilding the context every time. In [myDevDock](/en/projects/my-dev-dock/), a group remembers that selection. It points to the folders that already exist on your machine.

## Discovery and opening are separate tasks

The repository scanner finds project folders and recognizes monorepos. A group holds an explicit selection, so discovering a new folder does not change what you open every day.

## The group as a local command

The app is built with Tauri and React. You can open the same group from the app or turn it into a Raycast Script Command. The project README shows both workflows with screenshots.
