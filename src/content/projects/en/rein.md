---
lang: en
title: REIN
order: 20
status: open-source
group: project
featured: false
category: Agent-assisted engineering
description: An open workflow for turning a coding request into a change you can verify.
stack:
- Python
- Claude Code
- Codex
- Orca
architecture:
- name: Inspection
  text: The session starts with the relevant code and checks.
- name: Execution
  text: Changes run in the current session or through Orca when there is work to coordinate.
- name: Verification
  text: Checks and independent review provide evidence before handoff.
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rein-agentic-kit
---

REIN starts with a practical question: what evidence do I need before accepting a change written with an agent? The repository shows workflows for different scopes and examples for trying each check independently.

The workflow supports Claude Code and Codex. The documentation covers working in the current session and coordinating Orca workers.
