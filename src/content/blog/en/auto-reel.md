---
lang: "en"
title: "Separating generation and rendering in Auto-reel"
description: "A look at the boundaries between the interface, background work, and video rendering."
date: "2026-04-26"
tags: ["architecture", "ai"]
archive: true
repositories: [{"name": "Auto-reel", "url": "https://github.com/luisfarfan/auto-reel"}]
series: deep-dives
---

Auto-reel extends [MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2) with a web interface and a video workflow that uses Remotion. The repository shows a separation between preparing material and rendering it.

## What crosses each boundary

| Part | Responsibility |
| --- | --- |
| Dashboard | Configure a job and check its progress. |
| API and workers | Prepare the script, voice, and visual inputs. |
| Remotion | Compose those inputs into a video. |

These boundaries help you reason about different failures. If rendering fails, the prepared inputs can still be useful. If the script or audio is the problem, retrying the render with the same files will not fix it.

## What the repository establishes

The repository documents the workflow and its parts. Running time and cost depend on the models, providers, and resources used in a particular installation.
