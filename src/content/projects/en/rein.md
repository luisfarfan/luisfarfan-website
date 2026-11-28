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
layout: essay
---

## An engineering decision you can review

REIN starts with a question: what evidence do I need before accepting a change written with an agent? Work begins in the current Claude Code or Codex session. Orca comes in when several tasks need coordination.

## The scope of the change determines the checks

A local adjustment can be checked with a diff and a test. A change that crosses components may need a second reading of the assumptions. The repository includes examples of applying different controls. [What makes a code change verifiable](/en/writing/verifiable-code-changes/) explains the judgment behind those decisions.
