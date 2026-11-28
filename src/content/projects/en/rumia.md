---
lang: en
title: Rumia
order: 60
status: experimental
group: lab
featured: false
category: Personal knowledge
description: An experiment in turning links, audio, and images into material you can find again.
stack:
- Python
- Next.js
- PostgreSQL
architecture:
- name: Ingestion
  text: The pipeline receives links and extracts content according to the medium.
- name: Enrichment
  text: Transcription and visual analysis feed the indexed material.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rumia
---

Rumia explores what happens after saving a link. The repository documents multimodal ingestion, optional local services, and the prototype’s limits.
