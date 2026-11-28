---
lang: "en"
title: "Inspecting a repository before calling a model"
description: "What a deterministic scanner can detect in a repository, and where a model can help."
date: "2026-04-20"
tags: ["engineering", "ai", "architecture"]
archive: true
repositories: [{"name": "CodeReborn Engine", "url": "https://github.com/luisfarfan/codereborn-engine"}]
---

The first documented phase of CodeReborn Engine is a stack detector. It looks at data already in the repository: manifests, configuration, and build files. The result can be reproduced against the same revision and checked against the files on disk.

## Separating detection from interpretation

```mermaid
flowchart TD
  accTitle: Repository inspection before model analysis
  accDescr: The revision goes through local inspection. The resulting evidence narrows the questions for the model.
  A[Repository revision] --> B[Local inspection]
  B --> C[File-level evidence]
  C --> D[Questions that need interpretation]
```

A declared dependency is configuration evidence. Deciding where it is used or why it exists requires reading other parts of the code. Keeping those questions distinct makes each answer easier to trace.

## Status

The repository demonstrates StackDetector. Broader orchestration was a direction in the original design. The engineering decision that can be reviewed today is to start with observable facts before spending model budget.
