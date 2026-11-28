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
layout: essay
---

## Finding what you saved

Rumia explores what happens after you save a link. A video, a carousel, and a webpage need different ways of extracting information. The experiment puts the results together so they can be searched later.

## Keeping the connection to the source

A search result is easier to evaluate when you can get back to the content it came from. The repository documents multimodal ingestion, optional local services, and the prototype’s limits.
