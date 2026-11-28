---
lang: es
title: Rumia
order: 60
status: experimental
group: lab
featured: false
category: Conocimiento personal
description: Un experimento para convertir enlaces, audio e imágenes en material que se pueda
  volver a encontrar.
stack:
- Python
- Next.js
- PostgreSQL
architecture:
- name: Ingesta
  text: El pipeline recibe enlaces y extrae el contenido según el medio.
- name: Enriquecimiento
  text: La transcripción y el análisis visual alimentan el material indexado.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rumia
---

Rumia explora qué pasa después de guardar un enlace. El repositorio documenta la ingesta multimodal, los servicios locales opcionales y los límites del prototipo.
